// src/api.js — The site's data layer on Firebase (no Express server needed)
//
// Pages still call apiRequest('/notes', { method: 'POST', body, token }) exactly like before,
// but instead of sending an HTTP request to Express, each path is answered here in the browser:
//   - Course content (modules, lectures, labs, exams) comes from src/data/course.json,
//     which is generated from backend/data/curriculum at build time.
//   - Notes, exam results and admin question edits are read from and written to Cloud Firestore.
//   - Students who turned on end-to-end encryption (optional) have their notes and exam results
//     ENCRYPTED in the browser before they are saved (lib/cryptoVault.js); for everyone else they
//     are saved as normal, still readable only by their owner (firestore.rules).
//   - Who may read or change what is enforced by firestore.rules on Google's servers, not here.
//
// Firestore layout:
//   users/{uid}                      email, role ('student' | 'admin'), vault (locked data key),
//                                    profile (encrypted: name, student ID)
//   users/{uid}/notes/{noteId}       study notes — encrypted (owner only)
//   users/{uid}/examResults/{id}     saved exam attempts — encrypted (owner only)
//   users/{uid}/progress/main        lectures, labs, quizzes, best scores, checklists — encrypted
//   users/{uid}/labs/{labId}         the student's lab code — encrypted
//   site/questionEdits               questions added / removed by admins (everyone can read)
//   questionReports/{id}             "Report this question" messages (anyone adds, admins read)
//   errorReports/{id}                crash reports without any account details (admins read)
//   stats/{yyyy-mm-dd}               anonymous page-view counters (admins read)

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  documentId,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  runTransaction,
  setDoc,
  where,
} from 'firebase/firestore/lite';
import { getFirebase } from './firebase';
import { getAccount } from './lib/account';
import { aad, decryptJson, encryptJson, isEncrypted } from './lib/cryptoVault';
import * as store from './lib/questionStore';
import { getPastPaper } from './lib/examVault';

const VALID_MODULES = ['html5', 'css3', 'javascript', 'react', 'nodejs'];

class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// ---------- Course content (loaded once, split into its own cached file by Vite) ----------
let coursePromise = null;
function loadCourse() {
  if (!coursePromise) {
    coursePromise = import('./data/course.json').then((m) => m.default);
    coursePromise.catch(() => {
      coursePromise = null;
    });
  }
  return coursePromise;
}

// ---------- Admin question edits (one Firestore document, cached for a minute) ----------
const EDITS_TTL_MS = 60 * 1000;
let editsCache = { value: null, at: 0 };

async function loadEdits() {
  if (editsCache.value && Date.now() - editsCache.at < EDITS_TTL_MS) return editsCache.value;
  try {
    const { db } = await getFirebase();
    const snap = await getDoc(doc(db, 'site', 'questionEdits'));
    editsCache = { value: store.normalizeEdits(snap.exists() ? snap.data() : null), at: Date.now() };
  } catch (err) {
    // The course must still open if Firestore is briefly unreachable: fall back to the last
    // known edits (or none) and try again on the next request.
    console.warn('[api] Could not load question edits:', err.message);
    return editsCache.value || store.normalizeEdits(null);
  }
  return editsCache.value;
}

// Apply an admin change inside a transaction so two admins never overwrite each other
async function changeEdits(change) {
  const { db } = await getFirebase();
  const course = await loadCourse();
  const ref = doc(db, 'site', 'questionEdits');
  const { edits, out } = await runTransaction(db, async (tx) => {
    const snap = await tx.get(ref);
    const current = store.normalizeEdits(snap.exists() ? snap.data() : null);
    const change_ = change(course, current);
    tx.set(ref, change_.edits);
    return { edits: change_.edits, out: change_.result };
  });
  editsCache = { value: edits, at: Date.now() };
  return out;
}

// ---------- Helpers ----------
async function currentUser() {
  const { auth } = await getFirebase();
  if (!auth.currentUser) throw new ApiError(401, 'Your session has ended. Please log in again.');
  return auth.currentUser;
}

const ownerCollection = (db, uid, name) => collection(db, 'users', uid, name);

// The signed-in student's unlocked key; private data can't be read or saved without it
function unlockedAccount(uid) {
  const account = getAccount();
  if (!account || account.uid !== uid) {
    // Students always unlock before pages open (see AccountGate); only admin accounts get here
    throw new ApiError(403, 'Admin accounts have no private study data. Use a student account for notes and exam history.');
  }
  return account;
}

// Read an owner document: decrypt it if it is encrypted, otherwise use it as it is
async function openDoc(key, label, data) {
  if (!isEncrypted(data)) return data;
  if (!key) throw new Error('This item is encrypted.');
  return decryptJson(key, label, data);
}

// Save an owner document: encrypted when the student turned encryption on, plain otherwise
async function sealDoc(key, label, value) {
  return key ? encryptJson(key, label, value) : value;
}

const newestFirst = (a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || ''));

function summarizeModule(mod) {
  const labs = mod.labs || [];
  return {
    slug: mod.slug,
    title: mod.title,
    shortLabel: mod.shortLabel,
    accent: mod.accent,
    lecturesLabel: mod.lecturesLabel,
    summary: mod.summary,
    highlights: mod.highlights || [],
    lectureCount: mod.lectures.length,
    labCount: labs.length,
    moduleQuizCount: mod.moduleQuiz.length,
    lectures: mod.lectures.map((lec) => ({
      id: lec.id,
      labId: lec.labId,
      number: lec.number,
      title: lec.title,
      subtitle: lec.subtitle,
      sectionCount: lec.sections.length,
    })),
    labs: labs.map((lab) => ({
      id: lab.id,
      lectureId: lab.lectureId,
      number: lab.number,
      title: lab.title,
      concepts: lab.concepts || [],
    })),
  };
}

function cleanText(value, label, max) {
  if (typeof value !== 'string' || !value.trim()) throw new ApiError(400, `${label} cannot be empty.`);
  const text = value.trim();
  if (text.length > max) throw new ApiError(400, `${label} is too long (maximum ${max} characters).`);
  return text;
}

// Where a note was written (optional): a page of a module, the part of it, and a readable label
const NOTE_KINDS = ['slide', 'question', 'lab'];
function cleanSource(source, moduleSlug) {
  const { path, anchor, kind, label } = source;
  if (
    typeof path !== 'string' || !path.startsWith(`/modules/${moduleSlug}/`) || path.length > 200 ||
    typeof anchor !== 'string' || !/^[A-Za-z0-9_:.-]{1,150}$/.test(anchor) || !NOTE_KINDS.includes(kind)
  ) {
    throw new ApiError(400, 'This note is not linked to a valid page.');
  }
  return { path, anchor, kind, label: cleanText(label, 'Note location', 300) };
}

// ---------- Route handlers ----------
async function modulesRoute(parts, search) {
  const course = await loadCourse();
  const modules = store.getModules(course, await loadEdits());

  if (parts.length === 0) {
    const term = (search.get('search') || '').trim().toLowerCase();
    const filtered = !term
      ? modules
      : modules.filter(
          (mod) =>
            mod.title.toLowerCase().includes(term) ||
            mod.summary.toLowerCase().includes(term) ||
            mod.lectures.some(
              (lec) =>
                lec.title.toLowerCase().includes(term) ||
                lec.subtitle.toLowerCase().includes(term) ||
                lec.sections.some((s) => s.heading.toLowerCase().includes(term))
            ) ||
            (mod.labs || []).some((lab) => lab.title.toLowerCase().includes(term))
        );
    return filtered.map(summarizeModule);
  }

  const [slug, kind, itemId] = parts;
  const mod = modules.find((m) => m.slug === slug);
  if (!mod) throw new ApiError(404, `Module '${slug}' not found.`);
  if (!kind) return mod;

  if (kind === 'lectures' && itemId) {
    const index = mod.lectures.findIndex((lec) => lec.id === itemId);
    if (index === -1) throw new ApiError(404, `Lecture '${itemId}' not found.`);
    return {
      moduleSlug: mod.slug,
      moduleTitle: mod.title,
      lecture: mod.lectures[index],
      prevLectureId: index > 0 ? mod.lectures[index - 1].id : null,
      nextLectureId: index < mod.lectures.length - 1 ? mod.lectures[index + 1].id : null,
    };
  }
  if (kind === 'labs' && itemId) {
    const labs = mod.labs || [];
    const index = labs.findIndex((lab) => lab.id === itemId);
    if (index === -1) throw new ApiError(404, `Lab '${itemId}' not found.`);
    return {
      moduleSlug: mod.slug,
      moduleTitle: mod.title,
      lab: labs[index],
      prevLabId: index > 0 ? labs[index - 1].id : null,
      nextLabId: index < labs.length - 1 ? labs[index + 1].id : null,
    };
  }
  throw new ApiError(404, 'Page not found.');
}

async function examRoute(parts, method, body) {
  const course = await loadCourse();

  if (parts[0] === 'results') {
    const user = await currentUser();
    const { db } = await getFirebase();
    const results = ownerCollection(db, user.uid, 'examResults');

    if (method === 'GET' && !getAccount()) return []; // admin account: nothing to show
    const { key } = unlockedAccount(user.uid);

    if (method === 'GET') {
      const snap = await getDocs(results);
      const list = [];
      for (const d of snap.docs) {
        try {
          list.push({ id: d.id, userId: user.uid, ...(await openDoc(key, aad.exam(user.uid, d.id), d.data())) });
        } catch (err) {
          console.warn('[api] Could not decrypt an exam result:', err.message);
        }
      }
      return list.sort(newestFirst);
    }
    if (method === 'POST') {
      const { score, total, breakdown = {}, examType = 'final' } = body || {};
      if (typeof score !== 'number' || typeof total !== 'number' || total <= 0 || score < 0 || score > total) {
        throw new ApiError(400, 'Valid numeric score and total are required.');
      }
      if (!store.EXAM_TYPES.includes(examType)) {
        throw new ApiError(400, 'examType must be "revision" or "final".');
      }
      const entry = {
        score,
        total,
        percentage: Math.round((score / total) * 100),
        breakdown: breakdown && typeof breakdown === 'object' ? breakdown : {},
        examType,
        createdAt: new Date().toISOString(),
      };
      const ref = doc(results); // pick the id first: an encrypted copy is tied to it
      await setDoc(ref, await sealDoc(key, aad.exam(user.uid, ref.id), entry));
      return { id: ref.id, userId: user.uid, ...entry };
    }
  }

  // Past exam papers: /exam/past/<id> — returned exactly as written (paper order, no shuffling).
  // They are locked behind the Easter-egg puzzle (lib/examVault.js) until it is solved.
  if (parts[0] === 'past') {
    const paper = await getPastPaper(parts[1]);
    if (paper === undefined) throw new ApiError(404, `Past exam '${parts[1]}' not found.`);
    if (!paper) throw new ApiError(403, 'This exam paper is locked.');
    return paper;
  }

  const type = parts[0] || 'final';
  const exam = store.getExam(course, await loadEdits(), type);
  if (!exam) throw new ApiError(404, `Exam '${type}' not found.`);
  const extra = type === 'revision' ? { modules: store.revisionModules(course) } : {};
  return { type, ...exam, ...extra };
}

async function notesRoute(parts, method, body, search) {
  const user = await currentUser();
  const { db } = await getFirebase();
  const notes = ownerCollection(db, user.uid, 'notes');
  if (parts.length === 0 && method === 'GET' && !getAccount()) return []; // admin account: nothing to show
  const { key } = unlockedAccount(user.uid);
  const toNote = (id, data) => ({ id, userId: user.uid, ...data });
  const seal = (id, note) => sealDoc(key, aad.note(user.uid, id), note);

  if (parts.length === 0 && method === 'GET') {
    const moduleFilter = search.get('module') || 'all';
    const snap = await getDocs(notes);
    const list = [];
    for (const d of snap.docs) {
      try {
        list.push(toNote(d.id, await openDoc(key, aad.note(user.uid, d.id), d.data())));
      } catch (err) {
        console.warn('[api] Could not decrypt a note:', err.message);
      }
    }
    return list.sort(newestFirst).filter((n) => moduleFilter === 'all' || n.moduleSlug === moduleFilter);
  }

  if (parts.length === 0 && method === 'POST') {
    const { title, content, moduleSlug = 'html5', mastered = false, source } = body || {};
    if (!title || !String(title).trim() || !content || !String(content).trim()) {
      throw new ApiError(400, 'Both title and content are required.');
    }
    if (!VALID_MODULES.includes(moduleSlug)) throw new ApiError(400, 'Invalid module selected.');
    const now = new Date().toISOString();
    const note = {
      title: cleanText(title, 'Note title', 200),
      content: cleanText(content, 'Note content', 10000),
      moduleSlug,
      mastered: Boolean(mastered),
      createdAt: now,
      updatedAt: now,
      ...(source ? { source: cleanSource(source, moduleSlug) } : {}),
    };
    const ref = doc(notes);
    await setDoc(ref, await seal(ref.id, note));
    return toNote(ref.id, note);
  }

  const id = parts[0];
  const ref = doc(notes, id);
  const snap = await getDoc(ref);
  if (!snap.exists()) throw new ApiError(404, 'Note not found.');

  if (method === 'PUT') {
    const current = await openDoc(key, aad.note(user.uid, id), snap.data());
    const updates = {};
    if (body.title !== undefined) updates.title = cleanText(body.title, 'Note title', 200);
    if (body.content !== undefined) updates.content = cleanText(body.content, 'Note content', 10000);
    if (body.moduleSlug !== undefined) {
      if (!VALID_MODULES.includes(body.moduleSlug)) throw new ApiError(400, 'Invalid module selected.');
      updates.moduleSlug = body.moduleSlug;
    }
    if (typeof body.mastered === 'boolean') updates.mastered = body.mastered;
    if (typeof body.review === 'boolean') updates.review = body.review; // "Review before exam"
    updates.updatedAt = new Date().toISOString();
    const next = { ...current, ...updates };
    await setDoc(ref, await seal(id, next));
    return toNote(id, next);
  }

  if (method === 'DELETE') {
    await deleteDoc(ref);
    return { message: 'Note deleted successfully.', id };
  }
  throw new ApiError(404, 'Page not found.');
}

async function adminRoute(parts, method, body, search) {
  const user = await currentUser();
  const course = await loadCourse();
  if (parts[0] === 'reports' || parts[0] === 'errors') {
    const { db } = await getFirebase();
    const name = parts[0] === 'reports' ? 'questionReports' : 'errorReports';
    if (method === 'GET') {
      const snap = await getDocs(query(collection(db, name), orderBy('createdAt', 'desc'), limit(100)));
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    }
    if (method === 'DELETE' && parts[1]) {
      await deleteDoc(doc(db, name, parts[1]));
      return { id: parts[1] };
    }
  }
  if (parts[0] === 'stats' && method === 'GET') {
    const { db } = await getFirebase();
    const days = Math.min(Number(search?.get('days')) || 14, 90);
    const from = new Date(Date.now() - (days - 1) * 86400000).toISOString().slice(0, 10);
    const snap = await getDocs(query(collection(db, 'stats'), where(documentId(), '>=', from)));
    return snap.docs.map((d) => ({ day: d.id, ...d.data() })).sort((a, b) => b.day.localeCompare(a.day));
  }
  if (parts[0] !== 'questions') throw new ApiError(404, 'Page not found.');
  const id = parts[1] ? decodeURIComponent(parts[1]) : null;

  if (!id && method === 'GET') {
    editsCache.at = 0; // admins always see the latest edits
    return store.listForAdmin(course, await loadEdits());
  }
  if (!id && method === 'POST') {
    return changeEdits((c, edits) => store.addQuestion(c, edits, body || {}, user.email));
  }
  if (id && method === 'DELETE') {
    return changeEdits((c, edits) => store.removeQuestion(c, edits, id));
  }
  if (id && parts[2] === 'restore' && method === 'POST') {
    return changeEdits((c, edits) => store.restoreQuestion(c, edits, id));
  }
  throw new ApiError(404, 'Page not found.');
}

// "Report this question" — anyone can send one; only admins can read them (firestore.rules)
export const REPORT_REASONS = {
  'wrong-answer': 'The marked answer is wrong',
  unclear: 'The question or options are unclear',
  typo: 'Typo or formatting problem',
  other: 'Something else',
};

async function reportRoute(method, body) {
  if (method !== 'POST') throw new ApiError(404, 'Page not found.');
  const { questionId, location = '', reason, comment = '' } = body || {};
  if (typeof questionId !== 'string' || !questionId || questionId.length > 120) {
    throw new ApiError(400, 'Missing question.');
  }
  if (!REPORT_REASONS[reason]) throw new ApiError(400, 'Choose what is wrong with the question.');
  if (typeof comment !== 'string' || comment.length > 1000) {
    throw new ApiError(400, 'The comment is too long (maximum 1000 characters).');
  }
  const { db } = await getFirebase();
  await addDoc(collection(db, 'questionReports'), {
    questionId,
    location: String(location).slice(0, 200),
    reason,
    comment: comment.trim(),
    createdAt: new Date().toISOString(),
  });
  return { ok: true };
}

// Turn Firebase error codes into the same friendly messages the old API sent
function friendlyError(err) {
  if (err instanceof ApiError || err instanceof store.QuestionError) return err;
  const code = err?.code || '';
  if (code === 'permission-denied') {
    return new ApiError(403, 'You do not have permission to do that. Try logging out and in again.');
  }
  if (code === 'unavailable' || code === 'deadline-exceeded' || /network/i.test(err?.message || '')) {
    return new ApiError(503, 'Cannot reach the server. Check your internet connection and try again.');
  }
  return new ApiError(500, err?.message || 'Something went wrong with the request.');
}

// ---------- Public entry point (same signature the pages already use) ----------
// `token` is accepted for compatibility; Firebase keeps the session itself.
export async function apiRequest(path, { method = 'GET', body } = {}) {
  const url = new URL(path, 'http://site.local');
  const [area, ...parts] = url.pathname.split('/').filter(Boolean);
  const search = url.searchParams;
  const verb = method.toUpperCase();

  try {
    switch (area) {
      case 'health':
        return { status: 'ok', storage: 'Cloud Firestore' };
      case 'modules':
        return await modulesRoute(parts, search);
      case 'exam':
        return await examRoute(parts, verb, body);
      case 'notes':
        return await notesRoute(parts, verb, body, search);
      case 'reports':
        return await reportRoute(verb, body);
      case 'admin':
        return await adminRoute(parts, verb, body, search);
      default:
        throw new ApiError(404, `Route /api${url.pathname} not found.`);
    }
  } catch (err) {
    throw friendlyError(err);
  }
}
