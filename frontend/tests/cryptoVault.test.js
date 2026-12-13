// tests/cryptoVault.test.js — Unit tests for the end-to-end encryption (run: npm test)
// Fewer PBKDF2 rounds are used here only to keep the tests fast; the site uses 600,000.
import { describe, expect, test } from 'vitest';
import {
  aad,
  changePassphrase,
  createVault,
  decryptJson,
  encryptJson,
  generateRecoveryCode,
  isEncrypted,
  normalizeRecoveryCode,
  recoverAndSetPassphrase,
  regenerateRecoveryCode,
  unlockWithPassphrase,
} from '../src/lib/cryptoVault';

const FAST = { iterations: 1000, recoveryIterations: 1000 };
const note = { title: 'Flexbox', content: 'justify-content works on the main axis', moduleSlug: 'css3' };

describe('encrypting documents', () => {
  test('round-trips JSON and produces the shape the rules expect', async () => {
    const { key } = await createVault('correct horse battery', FAST);
    const box = await encryptJson(key, aad.note('u1', 'n1'), note);
    expect(isEncrypted(box)).toBe(true);
    expect(Object.keys(box).sort()).toEqual(['ct', 'iv', 'v']);
    expect(box.iv).toHaveLength(16);
    expect(box.ct).not.toContain('Flexbox');
    expect(await decryptJson(key, aad.note('u1', 'n1'), box)).toEqual(note);
  });

  test('the same data encrypts differently every time (random IV)', async () => {
    const { key } = await createVault('correct horse battery', FAST);
    const a = await encryptJson(key, 'x', note);
    const b = await encryptJson(key, 'x', note);
    expect(a.ct).not.toEqual(b.ct);
  });

  test('a ciphertext moved to another document does not decrypt', async () => {
    const { key } = await createVault('correct horse battery', FAST);
    const box = await encryptJson(key, aad.note('u1', 'n1'), note);
    await expect(decryptJson(key, aad.note('u1', 'n2'), box)).rejects.toThrow();
    await expect(decryptJson(key, aad.note('u2', 'n1'), box)).rejects.toThrow();
  });

  test('tampered ciphertext is rejected', async () => {
    const { key } = await createVault('correct horse battery', FAST);
    const box = await encryptJson(key, 'x', note);
    const flipped = box.ct[0] === 'A' ? 'B' + box.ct.slice(1) : 'A' + box.ct.slice(1);
    await expect(decryptJson(key, 'x', { ...box, ct: flipped })).rejects.toThrow();
  });

  test('another student’s key cannot read it', async () => {
    const mine = await createVault('my passphrase 123', FAST);
    const theirs = await createVault('my passphrase 123', FAST); // same passphrase, different key
    const box = await encryptJson(mine.key, 'x', note);
    await expect(decryptJson(theirs.key, 'x', box)).rejects.toThrow();
  });
});

describe('vault: passphrase and recovery code', () => {
  test('the passphrase unlocks the key; a wrong one does not', async () => {
    const { vault, key } = await createVault('correct horse battery', FAST);
    const box = await encryptJson(key, 'x', note);
    const again = await unlockWithPassphrase(vault, 'correct horse battery');
    expect(await decryptJson(again, 'x', box)).toEqual(note);
    await expect(unlockWithPassphrase(vault, 'wrong passphrase!!')).rejects.toThrow('WRONG_SECRET');
  });

  test('the stored vault contains no secrets in the clear', async () => {
    const { vault, recoveryCode } = await createVault('correct horse battery', FAST);
    const text = JSON.stringify(vault);
    expect(text).not.toContain('correct horse');
    expect(text).not.toContain(normalizeRecoveryCode(recoveryCode));
    expect(Object.keys(vault).sort()).toEqual(['iter', 'iv', 'rIter', 'rIv', 'rSalt', 'rWrapped', 'salt', 'v', 'wrapped']);
  });

  test('the unlocked key cannot be exported from the browser', async () => {
    const { key } = await createVault('correct horse battery', FAST);
    expect(key.extractable).toBe(false);
    await expect(globalThis.crypto.subtle.exportKey('raw', key)).rejects.toThrow();
  });

  test('the recovery code resets the passphrase and keeps the same data', async () => {
    const { vault, key, recoveryCode } = await createVault('first passphrase', FAST);
    const box = await encryptJson(key, 'x', note);
    const typed = recoveryCode.toLowerCase().replace(/-/g, ' ');
    const recovered = await recoverAndSetPassphrase(vault, typed, 'second passphrase', FAST);
    expect(await decryptJson(recovered.key, 'x', box)).toEqual(note);
    await expect(unlockWithPassphrase(recovered.vault, 'first passphrase')).rejects.toThrow();
    const unlocked = await unlockWithPassphrase(recovered.vault, 'second passphrase');
    expect(await decryptJson(unlocked, 'x', box)).toEqual(note);
    await expect(recoverAndSetPassphrase(vault, generateRecoveryCode(), 'x'.repeat(12), FAST)).rejects.toThrow();
  });

  test('changing the passphrase keeps the data and the recovery code working', async () => {
    const { vault, key, recoveryCode } = await createVault('old passphrase', FAST);
    const box = await encryptJson(key, 'x', note);
    await expect(changePassphrase(vault, 'not the old one', 'new passphrase', FAST)).rejects.toThrow();
    const changed = await changePassphrase(vault, 'old passphrase', 'new passphrase', FAST);
    expect(await decryptJson(await unlockWithPassphrase(changed.vault, 'new passphrase'), 'x', box)).toEqual(note);
    const viaCode = await recoverAndSetPassphrase(changed.vault, recoveryCode, 'third passphrase', FAST);
    expect(await decryptJson(viaCode.key, 'x', box)).toEqual(note);
  });

  test('a new recovery code replaces the old one', async () => {
    const { vault, recoveryCode: oldCode } = await createVault('my passphrase', FAST);
    const { vault: v2, recoveryCode: newCode } = await regenerateRecoveryCode(vault, 'my passphrase', FAST);
    expect(newCode).not.toEqual(oldCode);
    await expect(recoverAndSetPassphrase(v2, oldCode, 'whatever 123', FAST)).rejects.toThrow();
    await expect(recoverAndSetPassphrase(v2, newCode, 'whatever 123', FAST)).resolves.toBeTruthy();
  });

  test('recovery codes look like XXXX-XXXX-… with 32 unambiguous characters', () => {
    const code = generateRecoveryCode();
    expect(code).toMatch(/^([A-HJ-NP-Z2-9]{4}-){7}[A-HJ-NP-Z2-9]{4}$/);
    expect(new Set(Array.from({ length: 20 }, generateRecoveryCode)).size).toBe(20);
  });
});
