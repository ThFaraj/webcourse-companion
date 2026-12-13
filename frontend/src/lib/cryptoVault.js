// src/lib/cryptoVault.js — End-to-end encryption for each student's data (Web Crypto API)
//
// The idea in one paragraph:
//   Every student has one random "data key" (AES-GCM, 256-bit). Everything private — notes, exam
//   attempts, progress, lab code, name and student ID — is encrypted with that key IN THE BROWSER
//   before it is sent to Firestore. Firestore only ever stores scrambled bytes.
//   The data key itself is stored in Firestore too, but locked ("wrapped") twice:
//     1. with a key made from the student's private passphrase (PBKDF2, 600,000 rounds), and
//     2. with a key made from a one-time recovery code shown to the student once.
//   Neither the passphrase nor the recovery code ever leaves the browser, so nobody else — not the
//   site owner, not Google — can unlock the data key. The price: if a student loses BOTH, the data
//   cannot be recovered by anyone.
//
// Encrypted documents look like { v: 1, iv: '<16 chars>', ct: '<base64>' }.
// "aad" (additional authenticated data) ties each ciphertext to its place, e.g. "uid:note:abc123",
// so an encrypted note can't be swapped into another document without decryption failing.

const subtle = globalThis.crypto.subtle;
const enc = new TextEncoder();
const dec = new TextDecoder();

export const PASSPHRASE_ITERATIONS = 600000; // OWASP 2023 recommendation for PBKDF2-SHA256
export const RECOVERY_ITERATIONS = 100000; // the recovery code is already high-entropy random
export const MIN_PASSPHRASE_LENGTH = 10;

// ---------- small helpers ----------
export function toBase64(bytes) {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let bin = '';
  for (let i = 0; i < arr.length; i += 0x8000) bin += String.fromCharCode(...arr.subarray(i, i + 0x8000));
  return btoa(bin);
}

export function fromBase64(text) {
  const bin = atob(text);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

const randomBytes = (n) => globalThis.crypto.getRandomValues(new Uint8Array(n));

// Recovery code: 20 random bytes written as 32 letters/digits in groups of 4 (no 0/O/1/I to avoid mix-ups)
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export function generateRecoveryCode() {
  const bytes = randomBytes(32);
  const chars = Array.from(bytes, (b) => ALPHABET[b % 32]); // 256 % 32 === 0, so no bias
  return chars.join('').match(/.{4}/g).join('-');
}

export function normalizeRecoveryCode(code) {
  // Dashes, spaces and lower case don't matter when the code is typed back in
  return String(code || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
}

// A key derived from a secret (passphrase or recovery code) that can lock/unlock the data key
async function deriveWrappingKey(secret, salt, iterations) {
  const base = await subtle.importKey('raw', enc.encode(secret), 'PBKDF2', false, ['deriveKey']);
  return subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
    base,
    { name: 'AES-GCM', length: 256 },
    false,
    ['wrapKey', 'unwrapKey']
  );
}

async function wrapWith(dataKey, secret, iterations) {
  const salt = randomBytes(16);
  const iv = randomBytes(12);
  const kek = await deriveWrappingKey(secret, salt, iterations);
  const wrapped = await subtle.wrapKey('raw', dataKey, kek, { name: 'AES-GCM', iv });
  return { salt: toBase64(salt), iv: toBase64(iv), wrapped: toBase64(wrapped), iter: iterations };
}

async function unwrapWith(part, secret, extractable) {
  const kek = await deriveWrappingKey(secret, fromBase64(part.salt), part.iter);
  try {
    return await subtle.unwrapKey(
      'raw',
      fromBase64(part.wrapped),
      kek,
      { name: 'AES-GCM', iv: fromBase64(part.iv) },
      { name: 'AES-GCM', length: 256 },
      extractable,
      ['encrypt', 'decrypt']
    );
  } catch {
    // AES-GCM refuses to unwrap with the wrong key — that is how a wrong passphrase is detected
    throw new Error('WRONG_SECRET');
  }
}

function vaultDoc(main, recovery) {
  return {
    v: 1,
    iter: main.iter,
    salt: main.salt,
    iv: main.iv,
    wrapped: main.wrapped,
    rIter: recovery.iter,
    rSalt: recovery.salt,
    rIv: recovery.iv,
    rWrapped: recovery.wrapped,
  };
}

const passPart = (vault) => ({ iter: vault.iter, salt: vault.salt, iv: vault.iv, wrapped: vault.wrapped });
const recoveryPart = (vault) => ({ iter: vault.rIter, salt: vault.rSalt, iv: vault.rIv, wrapped: vault.rWrapped });

// Re-import an extractable key as non-extractable, so the copy kept in the browser can't be read out
async function lockDown(extractableKey) {
  const raw = await subtle.exportKey('raw', extractableKey);
  return subtle.importKey('raw', raw, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}

// ---------- vault lifecycle ----------

/** First-time setup: returns the Firestore vault document, the usable key and the recovery code to show once. */
export async function createVault(passphrase, opts = {}) {
  const iterations = opts.iterations || PASSPHRASE_ITERATIONS;
  const dataKey = await subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
  const recoveryCode = generateRecoveryCode();
  const main = await wrapWith(dataKey, passphrase, iterations);
  const recovery = await wrapWith(dataKey, normalizeRecoveryCode(recoveryCode), opts.recoveryIterations || RECOVERY_ITERATIONS);
  return { vault: vaultDoc(main, recovery), key: await lockDown(dataKey), recoveryCode };
}

/** Unlock with the passphrase. Throws Error('WRONG_SECRET') if it is wrong. */
export async function unlockWithPassphrase(vault, passphrase) {
  return unwrapWith(passPart(vault), passphrase, false);
}

/** Unlock with the recovery code and choose a new passphrase. Returns the updated vault and key. */
export async function recoverAndSetPassphrase(vault, recoveryCode, newPassphrase, opts = {}) {
  const dataKey = await unwrapWith(recoveryPart(vault), normalizeRecoveryCode(recoveryCode), true);
  const main = await wrapWith(dataKey, newPassphrase, opts.iterations || PASSPHRASE_ITERATIONS);
  return { vault: vaultDoc(main, recoveryPart(vault)), key: await lockDown(dataKey) };
}

/** Change the passphrase (needs the current one). The recovery code keeps working. */
export async function changePassphrase(vault, currentPassphrase, newPassphrase, opts = {}) {
  const dataKey = await unwrapWith(passPart(vault), currentPassphrase, true);
  const main = await wrapWith(dataKey, newPassphrase, opts.iterations || PASSPHRASE_ITERATIONS);
  return { vault: vaultDoc(main, recoveryPart(vault)), key: await lockDown(dataKey) };
}

/** Make a new recovery code (the old one stops working). Needs the passphrase. */
export async function regenerateRecoveryCode(vault, passphrase, opts = {}) {
  const dataKey = await unwrapWith(passPart(vault), passphrase, true);
  const recoveryCode = generateRecoveryCode();
  const recovery = await wrapWith(dataKey, normalizeRecoveryCode(recoveryCode), opts.recoveryIterations || RECOVERY_ITERATIONS);
  return { vault: vaultDoc(passPart(vault), recovery), recoveryCode };
}

// ---------- encrypting documents ----------

export function isEncrypted(data) {
  return Boolean(data && data.v === 1 && typeof data.iv === 'string' && typeof data.ct === 'string');
}

export async function encryptJson(key, aad, value) {
  const iv = randomBytes(12);
  const ct = await subtle.encrypt(
    { name: 'AES-GCM', iv, additionalData: enc.encode(aad) },
    key,
    enc.encode(JSON.stringify(value))
  );
  return { v: 1, iv: toBase64(iv), ct: toBase64(ct) };
}

export async function decryptJson(key, aad, box) {
  const plain = await subtle.decrypt(
    { name: 'AES-GCM', iv: fromBase64(box.iv), additionalData: enc.encode(aad) },
    key,
    fromBase64(box.ct)
  );
  return JSON.parse(dec.decode(plain));
}

// Where each kind of document lives; used as the "aad" label
export const aad = {
  profile: (uid) => `${uid}:profile`,
  progress: (uid) => `${uid}:progress`,
  note: (uid, id) => `${uid}:note:${id}`,
  exam: (uid, id) => `${uid}:exam:${id}`,
  lab: (uid, labId) => `${uid}:lab:${labId}`,
};
