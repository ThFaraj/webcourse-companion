// src/utils/labStorage.js — Saves each lab's code in this browser AND (when signed in) to the
// student's account at users/{uid}/labs/{labId} — encrypted if they turned encryption on. So code written on a laptop is
// there on a phone too. Whichever copy was changed most recently wins.

import { collection, deleteDoc, doc, getDocs, setDoc } from 'firebase/firestore/lite';
import { getAccount } from '../lib/account';
import { aad, decryptJson, encryptJson, isEncrypted } from '../lib/cryptoVault';

export const CODE_PREFIX = 'swe381_lab_code_v2_';
const TIME_PREFIX = 'swe381_lab_code_time_';

const codeKey = (id) => `${CODE_PREFIX}${id}`;
const timeKey = (id) => `${TIME_PREFIX}${id}`;

function read(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function write(key, value) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or blocked — the code still lives in memory (and in the account if signed in)
  }
}

export function readSavedCode(labId) {
  return read(codeKey(labId));
}

// ---------- pushing one lab to the account (debounced per lab) ----------
const timers = new Map();

function schedulePush(labId) {
  const account = getAccount();
  if (!account) return;
  clearTimeout(timers.get(labId));
  timers.set(
    labId,
    setTimeout(() => {
      timers.delete(labId);
      pushLab(account, labId).catch((err) => console.warn('[labs] Could not save your code to your account:', err.message));
    }, 1500)
  );
}

async function pushLab({ db, uid, key }, labId) {
  const files = readSavedCode(labId);
  const updatedAt = read(timeKey(labId)) || new Date().toISOString();
  const ref = doc(db, 'users', uid, 'labs', labId);
  if (!files) {
    await deleteDoc(ref);
    return;
  }
  const value = { files, updatedAt };
  await setDoc(ref, key ? await encryptJson(key, aad.lab(uid, labId), value) : value);
}

// ---------- used by the lab workspace ----------
export function saveCode(labId, files) {
  const before = localStorage.getItem(codeKey(labId));
  const next = JSON.stringify(files);
  if (before === next) return; // nothing changed (e.g. the editor just opened)
  write(codeKey(labId), files);
  write(timeKey(labId), new Date().toISOString());
  schedulePush(labId);
}

export function clearCode(labId) {
  write(codeKey(labId), null);
  write(timeKey(labId), new Date().toISOString());
  schedulePush(labId);
}

// ---------- sign-in / sign-out ----------

function localLabIds() {
  const ids = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(CODE_PREFIX)) ids.push(k.slice(CODE_PREFIX.length));
    }
  } catch {
    // ignore
  }
  return ids;
}

/** After unlocking: bring down newer code from the account and send up newer code from this browser. */
export async function syncLabsWithAccount(account) {
  const { db, uid, key } = account;
  const remote = new Map();
  try {
    const snap = await getDocs(collection(db, 'users', uid, 'labs'));
    for (const d of snap.docs) {
      const data = d.data();
      try {
        if (isEncrypted(data)) {
          if (key) remote.set(d.id, await decryptJson(key, aad.lab(uid, d.id), data));
        } else if (data.files) {
          remote.set(d.id, { ...data, plain: true });
        }
      } catch (err) {
        console.warn(`[labs] Could not decrypt saved code for ${d.id}:`, err.message);
      }
    }
  } catch (err) {
    console.warn('[labs] Could not load your saved lab code:', err.message);
    return;
  }

  const toPush = [];
  const ids = new Set([...remote.keys(), ...localLabIds()]);
  for (const id of ids) {
    const r = remote.get(id);
    const localFiles = readSavedCode(id);
    const localTime = read(timeKey(id));
    if (r && (!localFiles || !localTime || r.updatedAt > localTime)) {
      write(codeKey(id), r.files);
      write(timeKey(id), r.updatedAt);
    } else if (localFiles && (!r || (localTime && localTime > r.updatedAt))) {
      toPush.push(id);
    }
    // Encryption was just turned on: re-save plain copies in encrypted form
    if (r?.plain && key && !toPush.includes(id)) toPush.push(id);
  }
  await Promise.all(
    toPush.map((id) => pushLab(account, id).catch((err) => console.warn('[labs] Could not save code:', err.message)))
  );
}

/** On sign-out: send any waiting changes, then wipe code from this browser for the next person. */
export function clearLocalLabs() {
  timers.forEach((t) => clearTimeout(t));
  timers.clear();
  try {
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && (k.startsWith(CODE_PREFIX) || k.startsWith(TIME_PREFIX))) keys.push(k);
    }
    keys.forEach((k) => localStorage.removeItem(k));
  } catch {
    // ignore
  }
}

/** Send any pending lab saves right away (used just before signing out). */
export async function flushLabs() {
  const account = getAccount();
  const pending = [...timers.keys()];
  timers.forEach((t) => clearTimeout(t));
  timers.clear();
  if (!account) return;
  await Promise.all(pending.map((id) => pushLab(account, id).catch(() => {})));
}
