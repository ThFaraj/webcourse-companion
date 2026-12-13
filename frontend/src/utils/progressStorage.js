// src/utils/progressStorage.js — Progress Helpers (Lectures, Labs, Quizzes, Exams, Lab checklists, Past papers)
//
// Progress is kept in localStorage so pages can read it instantly. When a student is signed in,
// every change is also saved to their account in Firestore (users/{uid}/progress/main) — and if
// they turned on end-to-end encryption, it is ENCRYPTED in the browser first (lib/cryptoVault.js). Guests keep progress in this browser only; when they sign in, what
// they did as a guest is merged into their account.

import { doc, getDoc, setDoc } from 'firebase/firestore/lite';
import { getAccount } from '../lib/account';
import { aad, decryptJson, encryptJson, isEncrypted } from '../lib/cryptoVault';
import { clearLocalLabs, flushLabs, syncLabsWithAccount } from './labStorage';

const KEYS = {
  studied: 'swe381_studied_lectures',
  labs: 'swe381_completed_labs',
  quizzes: 'swe381_passed_quizzes_v2',
  labSteps: 'swe381_lab_steps_all', // { labId: { stepIndex: true } }
};

// Older versions kept each lab's checklist and each past paper's best score under its own key
const LEGACY_STEP_PREFIX = 'swe381_lab_steps_';
const PAST_PREFIX = 'wcc-past-exam-best-';

// Best scores are stored separately for the Revision Exam and the Final Exam
// (the midterm key only holds scores from before the Midterm joined the Revision Exam)
const EXAM_KEYS = {
  revision: 'swe381_best_revision_exam',
  midterm: 'swe381_best_midterm_exam',
  final: 'swe381_best_final_exam',
};

function safeRead(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    if (value === null || value === undefined) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or blocked (private mode) — the account copy still works when logged in
  }
}

// ---------- Account sync ----------
let pushTimer = null;

function listKeys(prefix) {
  const out = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(prefix)) out.push(k);
    }
  } catch {
    // ignore
  }
  return out;
}

function getAllPastBest() {
  const all = {};
  listKeys(PAST_PREFIX).forEach((k) => {
    const v = safeRead(k, null);
    if (v) all[k.slice(PAST_PREFIX.length)] = v;
  });
  return all;
}

function snapshot() {
  return {
    studiedLectures: getStudiedLectures(),
    completedLabs: getCompletedLabs(),
    passedQuizzes: getPassedQuizzes(),
    bestExams: {
      revision: getBestLocalExam('revision'),
      midterm: getBestLocalExam('midterm'),
      final: getBestLocalExam('final'),
    },
    labSteps: getAllLabSteps(),
    pastExams: getAllPastBest(),
  };
}

async function pushNow(account) {
  const value = { ...snapshot(), updatedAt: new Date().toISOString() };
  const data = account.key ? await encryptJson(account.key, aad.progress(account.uid), value) : value;
  await setDoc(doc(account.db, 'users', account.uid, 'progress', 'main'), data);
}

// Save to Firestore shortly after a change (several quick clicks become one write)
function schedulePush() {
  const account = getAccount();
  if (!account) return;
  clearTimeout(pushTimer);
  pushTimer = setTimeout(() => {
    pushTimer = null;
    pushNow(account).catch((err) => console.warn('[progress] Could not save progress to your account:', err.message));
  }, 400);
}

const union = (a = [], b = []) => [...new Set([...(a || []), ...(b || [])])];
const better = (a, b) => (!a ? b || null : !b ? a : b.percentage > a.percentage ? b : a);

function mergeSteps(a = {}, b = {}) {
  const out = { ...(a || {}) };
  Object.entries(b || {}).forEach(([labId, checks]) => {
    out[labId] = { ...(out[labId] || {}) };
    Object.entries(checks || {}).forEach(([i, on]) => {
      if (on) out[labId][i] = true;
    });
  });
  return out;
}

// Called by AuthContext after the student unlocks: merge this browser's progress with the account's
export async function attachProgressToAccount(account) {
  let remote = {};
  try {
    const snap = await getDoc(doc(account.db, 'users', account.uid, 'progress', 'main'));
    if (snap.exists()) {
      const data = snap.data();
      // Plain progress (encryption off, or saved before it was turned on) is re-encrypted on the next save
      remote = isEncrypted(data) ? await decryptJson(account.key, aad.progress(account.uid), data) : data;
    }
  } catch (err) {
    console.warn('[progress] Could not load progress from your account:', err.message);
  }
  const local = snapshot();
  safeWrite(KEYS.studied, union(remote.studiedLectures, local.studiedLectures));
  safeWrite(KEYS.labs, union(remote.completedLabs, local.completedLabs));
  safeWrite(KEYS.quizzes, union(remote.passedQuizzes, local.passedQuizzes));
  for (const type of Object.keys(EXAM_KEYS)) {
    safeWrite(EXAM_KEYS[type], better(remote.bestExams?.[type], local.bestExams[type]));
  }
  safeWrite(KEYS.labSteps, mergeSteps(remote.labSteps, local.labSteps));
  const pastIds = new Set([...Object.keys(remote.pastExams || {}), ...Object.keys(local.pastExams)]);
  pastIds.forEach((id) => safeWrite(PAST_PREFIX + id, better(remote.pastExams?.[id], local.pastExams[id])));

  await syncLabsWithAccount(account);
  await pushNow(account).catch((err) => console.warn('[progress] Could not save progress:', err.message));
}

// Send any waiting progress and lab saves right away (used before encryption is switched)
export async function flushProgress() {
  const account = getAccount();
  if (pushTimer && account) {
    clearTimeout(pushTimer);
    pushTimer = null;
    await pushNow(account).catch(() => {});
  }
  await flushLabs();
}

// Account deleted: drop anything still waiting (it must NOT be saved again) and clear this browser
export function discardProgress() {
  clearTimeout(pushTimer);
  pushTimer = null;
  [...Object.values(KEYS), ...Object.values(EXAM_KEYS), ...listKeys(LEGACY_STEP_PREFIX), ...listKeys(PAST_PREFIX)].forEach(
    (key) => safeWrite(key, null)
  );
  clearLocalLabs(); // also cancels waiting lab saves
}

// Called on sign-out: send anything still waiting, then clear this browser so the next person starts fresh
export async function detachProgress() {
  const account = getAccount();
  if (pushTimer && account) {
    clearTimeout(pushTimer);
    pushTimer = null;
    await pushNow(account).catch(() => {});
  }
  await flushLabs();
  clearTimeout(pushTimer);
  [...Object.values(KEYS), ...Object.values(EXAM_KEYS), ...listKeys(LEGACY_STEP_PREFIX), ...listKeys(PAST_PREFIX)].forEach(
    (key) => safeWrite(key, null)
  );
  clearLocalLabs();
}

// ---------- Readers & writers used by the pages ----------
export function getStudiedLectures() {
  return safeRead(KEYS.studied, []);
}

export function toggleStudiedLecture(lectureId) {
  const current = getStudiedLectures();
  const updated = current.includes(lectureId) ? current.filter((id) => id !== lectureId) : [...current, lectureId];
  safeWrite(KEYS.studied, updated);
  schedulePush();
  return updated;
}

export function getCompletedLabs() {
  return safeRead(KEYS.labs, []);
}

export function toggleCompletedLab(labId) {
  const current = getCompletedLabs();
  const updated = current.includes(labId) ? current.filter((id) => id !== labId) : [...current, labId];
  safeWrite(KEYS.labs, updated);
  schedulePush();
  return updated;
}

export function getPassedQuizzes() {
  return safeRead(KEYS.quizzes, []);
}

export function markQuizPassed(quizKey) {
  const current = getPassedQuizzes();
  if (current.includes(quizKey)) return current;
  const updated = [...current, quizKey];
  safeWrite(KEYS.quizzes, updated);
  schedulePush();
  return updated;
}

export function getBestLocalExam(examType = 'final') {
  return safeRead(EXAM_KEYS[examType] || EXAM_KEYS.final, null);
}

export function saveLocalExam(result, examType = 'final') {
  const prev = getBestLocalExam(examType);
  if (!prev || result.percentage >= prev.percentage) {
    safeWrite(EXAM_KEYS[examType] || EXAM_KEYS.final, result);
    schedulePush();
  }
}

// ---------- Lab checklists ("Your steps") ----------
function getAllLabSteps() {
  const all = safeRead(KEYS.labSteps, {});
  // Pick up checklists saved by older versions (one key per lab)
  listKeys(LEGACY_STEP_PREFIX).forEach((k) => {
    if (k === KEYS.labSteps) return;
    const id = k.slice(LEGACY_STEP_PREFIX.length);
    if (!all[id]) all[id] = safeRead(k, {});
  });
  return all;
}

export function getLabSteps(labId) {
  return getAllLabSteps()[labId] || {};
}

export function setLabSteps(labId, checked) {
  const all = getAllLabSteps();
  all[labId] = checked;
  safeWrite(KEYS.labSteps, all);
  safeWrite(LEGACY_STEP_PREFIX + labId, null);
  schedulePush();
}

// ---------- Past exam papers (best score per paper) ----------
export function getPastExamBest(id) {
  return safeRead(PAST_PREFIX + id, null);
}

export function savePastExamBest(id, result) {
  const prev = getPastExamBest(id);
  if (!prev || result.percentage >= prev.percentage) {
    safeWrite(PAST_PREFIX + id, result);
    schedulePush();
  }
}
