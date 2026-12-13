// src/lib/account.js — Who is signed in right now, and their unlocked data key
//
// While a student is signed in AND has unlocked their private data, `current` holds
// { db, uid, key }. The sync code (progress, labs, notes, exam results) reads it from here.
// The key is kept on this device in IndexedDB as a non-extractable CryptoKey, so the student
// only types the passphrase once per device; signing out deletes it.

let current = null;

export function setAccount(value) {
  current = value;
}

export function getAccount() {
  return current;
}

// ---------- remembered key (IndexedDB can store CryptoKey objects directly) ----------
const DB_NAME = 'wcc-vault';
const STORE = 'keys';

function openDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is not available'));
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function withStore(mode, fn) {
  const db = await openDb();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, mode);
      const req = fn(tx.objectStore(STORE));
      tx.oncomplete = () => resolve(req?.result);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

export async function rememberKey(uid, key) {
  try {
    await withStore('readwrite', (s) => s.put(key, uid));
  } catch {
    // Private browsing can block IndexedDB: the student just unlocks again next visit
  }
}

export async function recallKey(uid) {
  try {
    return (await withStore('readonly', (s) => s.get(uid))) || null;
  } catch {
    return null;
  }
}

export async function forgetKeys() {
  try {
    await withStore('readwrite', (s) => s.clear());
  } catch {
    // ignore
  }
}
