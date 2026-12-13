// src/lib/examVault.js — The Easter-egg "exam vault" that hides the past exam papers
//
// The past papers are ENCRYPTED at build time (scripts/export-course.cjs) with a key made from the
// answer to a small JavaScript puzzle. This file turns a typed answer back into that key with the
// Web Crypto API and tries to open the papers:
//   - right answer  -> the papers decrypt, the answer is remembered in this browser, the card shows up
//   - wrong answer  -> AES-GCM refuses to decrypt (the authentication tag doesn't match), nothing opens
// No answer is ever stored in the site's code — only the scrambled papers are.

import { fromBase64 } from './cryptoVault';

const STORE_KEY = 'wcc_exam_vault'; // this browser remembers the answer once the puzzle is solved
const subtle = globalThis.crypto.subtle;
const enc = new TextEncoder();
const dec = new TextDecoder();

let coursePromise = null;
function loadCourse() {
  if (!coursePromise) {
    coursePromise = import('../data/course.json').then((m) => m.default);
    coursePromise.catch(() => {
      coursePromise = null;
    });
  }
  return coursePromise;
}

// Be forgiving about how the answer is typed: quotes, backticks, spaces and capital letters are ignored
export function normalizeAnswer(text) {
  return String(text || '')
    .trim()
    .replace(/^['"`]+|['"`;]+$/g, '')
    .replace(/\s+/g, '')
    .toLowerCase();
}

function readStored() {
  try {
    return localStorage.getItem(STORE_KEY) || '';
  } catch {
    return ''; // private window / blocked storage: the puzzle simply has to be solved again
  }
}

function writeStored(value) {
  try {
    if (value) localStorage.setItem(STORE_KEY, value);
    else localStorage.removeItem(STORE_KEY);
  } catch {
    /* storage unavailable — the unlock still works until the page is closed */
  }
}

let sessionAnswer = ''; // used when localStorage is blocked
const openedPapers = new Map(); // id -> decrypted paper (decrypting is slow, so do it once)

async function decryptPaper(locked, answer) {
  const baseKey = await subtle.importKey('raw', enc.encode(answer), 'PBKDF2', false, ['deriveKey']);
  const key = await subtle.deriveKey(
    { name: 'PBKDF2', hash: 'SHA-256', salt: fromBase64(locked.salt), iterations: locked.iterations },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt']
  );
  const plain = await subtle.decrypt({ name: 'AES-GCM', iv: fromBase64(locked.iv) }, key, fromBase64(locked.data));
  return JSON.parse(dec.decode(plain));
}

// Is the vault open in this browser? (A quick check; the real proof is decrypting a paper.)
export function isVaultOpen() {
  return Boolean(sessionAnswer || readStored());
}

// Try an answer. Returns true and remembers it when it opens the papers, false otherwise.
export async function tryOpenVault(typed) {
  const answer = normalizeAnswer(typed);
  if (!answer) return false;
  const course = await loadCourse();
  const entries = Object.entries(course.lockedPastExams || {});
  if (entries.length === 0) return false;
  try {
    for (const [id, locked] of entries) openedPapers.set(id, await decryptPaper(locked, answer));
  } catch {
    return false; // wrong answer: AES-GCM rejects it
  }
  sessionAnswer = answer;
  writeStored(answer);
  return true;
}

// Forget the answer (used if a stored answer stops working, e.g. after the puzzle changes)
export function closeVault() {
  sessionAnswer = '';
  openedPapers.clear();
  writeStored('');
}

// Get one past paper, or null if the vault is still locked
export async function getPastPaper(id) {
  if (openedPapers.has(id)) return openedPapers.get(id);
  const answer = sessionAnswer || readStored();
  if (!answer) return null;
  const course = await loadCourse();
  const locked = course.lockedPastExams?.[id];
  if (!locked) return undefined; // no such paper
  try {
    const paper = await decryptPaper(locked, answer);
    openedPapers.set(id, paper);
    return paper;
  } catch {
    closeVault();
    return null;
  }
}
