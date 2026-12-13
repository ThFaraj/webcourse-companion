// src/context/AuthContext.jsx — Global Authentication Context on Firebase Authentication
// Stores the logged-in user so any page can check auth without prop drilling (React Lecture 8).
// Firebase keeps the session (no JWT to store by hand) and restores it when the page reloads.
//
// After a student signs in there can be extra steps, shown by <AccountGate>:
//   1. "verify" — email/password accounts must confirm their email address first.
//   2. "choose" — end-to-end encryption is OPTIONAL. A window asks once (at registration, or at the
//      first sign-in for Google and older accounts) whether the student wants it.
//   3. "setup" / "unlock" — only for students who turned encryption on (lib/cryptoVault.js): choose a
//      passphrase and save a recovery code; on a new device type the passphrase once.
// users/{uid} holds: email, role, createdAt, encryption ('off' | 'pending' | 'on'), and either
// name + studentId in the clear (encryption off) or vault + profile (encrypted).

import { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  EmailAuthProvider,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  deleteUser,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
  getRedirectResult,
  onAuthStateChanged,
  reload,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  signOut,
} from 'firebase/auth';
import { collection, deleteDoc, deleteField, doc, getDoc, getDocs, setDoc, updateDoc } from 'firebase/firestore/lite';
import { getFirebase } from '../firebase';
import { attachProgressToAccount, detachProgress, discardProgress, flushProgress } from '../utils/progressStorage';
import { forgetKeys, recallKey, rememberKey, setAccount } from '../lib/account';
import {
  aad,
  changePassphrase as rewrapPassphrase,
  createVault,
  decryptJson,
  encryptJson,
  isEncrypted,
  recoverAndSetPassphrase,
  regenerateRecoveryCode,
  unlockWithPassphrase,
} from '../lib/cryptoVault';

const AuthContext = createContext();

function authMessage(err, isAdmin = false) {
  switch (err?.code) {
    case 'auth/invalid-credential':
    case 'auth/invalid-login-credentials':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return isAdmin ? 'Invalid admin email or password.' : 'Invalid email or password.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters long.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a few minutes and try again.';
    case 'auth/network-request-failed':
      return 'Cannot reach the server. Check your internet connection and try again.';
    case 'auth/operation-not-allowed':
      return 'This sign-in method is not enabled for this site yet (Firebase console → Authentication → Sign-in method).';
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Google sign-in was cancelled.';
    case 'auth/account-exists-with-different-credential':
      return 'An account with this email already exists. Sign in with your email and password instead.';
    case 'auth/unauthorized-domain':
      return 'Google sign-in is not allowed on this address yet (Firebase console → Authentication → Settings → Authorized domains).';
    default:
      return err?.message || 'Something went wrong. Please try again.';
  }
}

// Read users/{uid}, creating it if an earlier sign-up was interrupted.
// Only the email (already known to Firebase Authentication) and the role are stored in the clear.
async function loadUserDoc(db, fbUser) {
  const ref = doc(db, 'users', fbUser.uid);
  const snap = await getDoc(ref);
  if (snap.exists()) return snap.data();
  const data = { email: fbUser.email, role: 'student', createdAt: new Date().toISOString() };
  await setDoc(ref, data);
  return data;
}

// Name and student ID typed on the sign-up form wait here (this tab only) until they can be encrypted
const PENDING_KEY = (uid) => `wcc_pending_profile_${uid}`;
function readPending(uid) {
  try {
    return JSON.parse(sessionStorage.getItem(PENDING_KEY(uid)) || 'null');
  } catch {
    return null;
  }
}
function writePending(uid, value) {
  try {
    if (value) sessionStorage.setItem(PENDING_KEY(uid), JSON.stringify(value));
    else sessionStorage.removeItem(PENDING_KEY(uid));
  } catch {
    // ignore
  }
}

const fallbackName = (fbUser) => (fbUser.displayName || (fbUser.email || '').split('@')[0] || 'Student').trim().slice(0, 100);

const plainProfile = (data) => (data.name ? { name: data.name, studentId: data.studentId || '' } : {});

// Email/password accounts must confirm their address; Google already has
const needsVerification = (fbUser) =>
  !fbUser.emailVerified && fbUser.providerData.some((p) => p.providerId === 'password');

function publicUser(fbUser, data, profile) {
  return {
    id: fbUser.uid,
    name: profile?.name || fallbackName(fbUser),
    email: fbUser.email,
    studentId: profile?.studentId || '',
    role: data?.role === 'admin' ? 'admin' : 'student',
  };
}

// Encrypt any documents saved before encryption existed (notes, exam results). Progress and labs
// are re-encrypted by their own sync code on the first save.
async function encryptLegacyDocs(db, uid, key) {
  for (const [name, label] of [
    ['notes', aad.note],
    ['examResults', aad.exam],
  ]) {
    const snap = await getDocs(collection(db, 'users', uid, name));
    for (const d of snap.docs) {
      if (isEncrypted(d.data())) continue;
      await setDoc(d.ref, await encryptJson(key, label(uid, d.id), d.data()));
    }
  }
}

// Turning encryption off: every encrypted document is saved back in plain form
async function decryptAllDocs(db, uid, key) {
  const labels = { notes: aad.note, examResults: aad.exam, labs: aad.lab, progress: () => aad.progress(uid) };
  for (const [name, label] of Object.entries(labels)) {
    const snap = await getDocs(collection(db, 'users', uid, name));
    for (const d of snap.docs) {
      const data = d.data();
      if (!isEncrypted(data)) continue;
      const plain = await decryptJson(key, name === 'progress' ? aad.progress(uid) : label(uid, d.id), data);
      await setDoc(d.ref, plain);
    }
  }
}

// "I lost my passphrase AND my recovery code": delete the encrypted data that can never be opened again
// Every study document of a student (used by "start over" and "delete my account")
async function deleteEncryptedData(db, uid) {
  for (const name of ['notes', 'examResults', 'labs', 'progress']) {
    const snap = await getDocs(collection(db, 'users', uid, name));
    await Promise.all(snap.docs.map((d) => deleteDoc(d.ref)));
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  // null when everything is open; otherwise 'verify' | 'setup' | 'unlock' (see <AccountGate>)
  const [gate, setGate] = useState(null);
  const [encrypted, setEncrypted] = useState(false); // true when this student's data is end-to-end encrypted
  const busy = useRef(false); // true while login/register handle the session themselves
  const session = useRef(null); // { db, auth, fbUser, data } for the signed-in user

  // Decide what a freshly signed-in user sees: the site, or one of the gate steps
  async function enterAccount(fb, fbUser) {
    const { db } = fb;
    const data = await loadUserDoc(db, fbUser);
    session.current = { ...fb, fbUser, data };
    setAccount(null);

    if (data.role === 'admin') {
      // Admins manage questions only; they have no private study data to unlock
      setUser(publicUser(fbUser, data, null));
      setGate(null);
      return publicUser(fbUser, data, null);
    }
    const basic = publicUser(fbUser, data, data.vault ? readPending(fbUser.uid) : { ...readPending(fbUser.uid), ...plainProfile(data) });
    setUser(basic);
    if (needsVerification(fbUser)) {
      setGate('verify');
      return basic;
    }
    if (!data.vault) {
      if (data.encryption === 'off') return openPlainAccount();
      // 'pending' = they asked for encryption at registration; no value yet = first sign-in: ask them
      setGate(data.encryption === 'pending' ? 'setup' : 'choose');
      return basic;
    }
    const remembered = await recallKey(fbUser.uid);
    if (remembered) {
      try {
        return await openAccount(remembered);
      } catch (err) {
        console.warn('[vault] The key saved on this device did not work:', err.message);
      }
    }
    setGate('unlock');
    return basic;
  }

  // Encryption off: data is stored as normal (still private to the owner by firestore.rules)
  async function openPlainAccount() {
    const { db, fbUser, data } = session.current;
    const uid = fbUser.uid;
    const pending = readPending(uid);
    const profile = {
      name: (data.name || pending?.name || fallbackName(fbUser)).slice(0, 100),
      studentId: (data.studentId ?? pending?.studentId ?? '').slice(0, 20),
    };
    if (data.encryption !== 'off' || (pending && !data.name)) {
      await updateDoc(doc(db, 'users', uid), { encryption: 'off', ...profile });
      session.current.data = { ...data, encryption: 'off', ...profile };
    }
    writePending(uid, null);
    const account = { db, uid, key: null };
    setAccount(account);
    await attachProgressToAccount(account);
    const u = publicUser(fbUser, session.current.data, profile);
    setUser(u);
    setEncrypted(false);
    setGate(null);
    return u;
  }

  // "Not now" in the encryption window
  async function declineEncryption() {
    return openPlainAccount();
  }

  // "Yes, encrypt" in the encryption window → the passphrase step
  function acceptEncryption() {
    setGate('setup');
  }

  // The key is unlocked: read the profile, encrypt old plain data, sync progress, open the site
  async function openAccount(key) {
    const { db, fbUser, data } = session.current;
    const uid = fbUser.uid;
    let profile;
    if (isEncrypted(data.profile)) {
      profile = await decryptJson(key, aad.profile(uid), data.profile); // fails if the key is wrong
      await rememberKey(uid, key); // the key works: this device stays unlocked from now on
    } else {
      const pending = readPending(uid) || {};
      profile = {
        name: (data.name || pending.name || fallbackName(fbUser)).slice(0, 100),
        studentId: (data.studentId || pending.studentId || '').slice(0, 20),
      };
    }
    if (!isEncrypted(data.profile) || 'name' in data || 'studentId' in data || !data.encryption) {
      const sealed = await encryptJson(key, aad.profile(uid), profile);
      const encryption = data.encryption === 'decrypting' ? 'decrypting' : 'on';
      await updateDoc(doc(db, 'users', uid), {
        profile: sealed,
        encryption,
        name: deleteField(),
        studentId: deleteField(),
      });
      session.current.data = { ...data, profile: sealed, encryption };
      delete session.current.data.name;
      delete session.current.data.studentId;
    }
    writePending(uid, null);
    // Turning encryption off was interrupted last time: finish it now that the key is unlocked
    if (session.current.data.encryption === 'decrypting') return finishTurningOff(key, profile);
    await encryptLegacyDocs(db, uid, key).catch((err) => console.warn('[vault] Could not encrypt older data yet:', err.message));

    const account = { db, uid, key };
    setAccount(account);
    await rememberKey(uid, key);
    await attachProgressToAccount(account);
    const u = publicUser(fbUser, session.current.data, profile);
    setUser(u);
    setEncrypted(true);
    setGate(null);
    return u;
  }

  // ----- gate actions -----
  async function createPrivateVault(passphrase, { startOver = false } = {}) {
    const { db, fbUser, data } = session.current;
    const uid = fbUser.uid;
    await flushProgress(); // turning it on from Account settings: save waiting changes first
    if (startOver) await deleteEncryptedData(db, uid);
    const { vault, key, recoveryCode } = await createVault(passphrase);
    const pending = readPending(uid) || {};
    const profile = startOver
      ? { name: fallbackName(fbUser), studentId: '' }
      : {
          name: (data.name || pending.name || fallbackName(fbUser)).slice(0, 100),
          studentId: (data.studentId || pending.studentId || '').slice(0, 20),
        };
    const sealed = await encryptJson(key, aad.profile(uid), profile);
    await updateDoc(doc(db, 'users', uid), {
      vault,
      profile: sealed,
      encryption: 'on',
      name: deleteField(),
      studentId: deleteField(),
    });
    session.current.data = { email: data.email, role: data.role, createdAt: data.createdAt, encryption: 'on', vault, profile: sealed };
    // The site opens after the student confirms they saved the recovery code
    return { recoveryCode, finish: () => openAccount(key) };
  }

  async function unlock(passphrase) {
    let key;
    try {
      key = await unlockWithPassphrase(session.current.data.vault, passphrase);
    } catch {
      throw new Error('That passphrase is not correct.');
    }
    return openAccount(key);
  }

  async function recoverWithCode(recoveryCode, newPassphrase) {
    const { db, fbUser, data } = session.current;
    let result;
    try {
      result = await recoverAndSetPassphrase(data.vault, recoveryCode, newPassphrase);
    } catch {
      throw new Error('That recovery code is not correct.');
    }
    await updateDoc(doc(db, 'users', fbUser.uid), { vault: result.vault });
    session.current.data = { ...data, vault: result.vault };
    return openAccount(result.key);
  }

  // ----- turning encryption OFF (Account settings) -----
  // 1. mark the account 'decrypting' (the vault stays, so nothing is lost if this stops halfway)
  // 2. decrypt every document and save it back in plain form
  // 3. remove the vault and store the name / student ID in plain form
  async function turnOffEncryption(passphrase) {
    const { db, fbUser } = session.current;
    let key;
    try {
      key = await unlockWithPassphrase(await freshVault(), passphrase);
    } catch {
      throw new Error('That passphrase is not correct.');
    }
    await flushProgress();
    await updateDoc(doc(db, 'users', fbUser.uid), { encryption: 'decrypting' });
    session.current.data = { ...session.current.data, encryption: 'decrypting' };
    const profile = await decryptJson(key, aad.profile(fbUser.uid), session.current.data.profile);
    return finishTurningOff(key, profile);
  }

  async function finishTurningOff(key, profile) {
    const { db, fbUser } = session.current;
    const uid = fbUser.uid;
    await decryptAllDocs(db, uid, key);
    const plain = { name: profile.name || fallbackName(fbUser), studentId: profile.studentId || '' };
    await updateDoc(doc(db, 'users', uid), {
      vault: deleteField(),
      profile: deleteField(),
      encryption: 'off',
      ...plain,
    });
    const { vault: _v, profile: _p, ...rest } = session.current.data;
    session.current.data = { ...rest, encryption: 'off', ...plain };
    await forgetKeys();
    return openPlainAccount();
  }

  async function freshVault() {
    const { db, fbUser } = session.current;
    const snap = await getDoc(doc(db, 'users', fbUser.uid));
    return snap.data().vault;
  }

  async function changePassphrase(current, next) {
    const { db, fbUser } = session.current;
    let result;
    try {
      result = await rewrapPassphrase(await freshVault(), current, next);
    } catch {
      throw new Error('Your current passphrase is not correct.');
    }
    await updateDoc(doc(db, 'users', fbUser.uid), { vault: result.vault });
    session.current.data = { ...session.current.data, vault: result.vault };
  }

  async function newRecoveryCode(passphrase) {
    const { db, fbUser } = session.current;
    let result;
    try {
      result = await regenerateRecoveryCode(await freshVault(), passphrase);
    } catch {
      throw new Error('That passphrase is not correct.');
    }
    await updateDoc(doc(db, 'users', fbUser.uid), { vault: result.vault });
    session.current.data = { ...session.current.data, vault: result.vault };
    return result.recoveryCode;
  }

  async function resendVerification() {
    const { fbUser } = session.current;
    try {
      await sendEmailVerification(fbUser, { url: `${window.location.origin}/progress` });
    } catch (err) {
      throw new Error(authMessage(err));
    }
  }

  // After clicking the link in the email: refresh the user and the sign-in token, then continue
  async function checkVerified() {
    const fb = session.current;
    await reload(fb.fbUser);
    if (!fb.auth.currentUser?.emailVerified) {
      throw new Error('Your email is not verified yet. Open the link in the email, then try again.');
    }
    await fb.auth.currentUser.getIdToken(true); // the security rules read email_verified from this token
    return enterAccount(fb, fb.auth.currentUser);
  }

  // Restore the session when the site opens, and react to sign-outs from other tabs
  useEffect(() => {
    let unsubscribe = () => {};
    let cancelled = false;
    // Old Express-version sessions are no longer used
    try {
      localStorage.removeItem('swe381_token');
      localStorage.removeItem('swe381_user');
    } catch {
      /* ignore */
    }

    getFirebase()
      .then(({ auth, db }) => {
        if (cancelled) return;
        // Completes a Google sign-in that used a full-page redirect; errors are shown on the next try
        getRedirectResult(auth).catch((err) => console.warn('[auth] Google redirect:', err.code || err.message));
        unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
          if (busy.current) return;
          if (!fbUser) {
            if (session.current) {
              // Signed out in another tab
              session.current = null;
              await detachProgress();
              setAccount(null);
            }
            setUser(null);
            setGate(null);
            setReady(true);
            return;
          }
          try {
            await enterAccount({ auth, db }, fbUser);
          } catch (err) {
            console.warn('[auth] Could not restore your session:', err.message);
            setUser(null);
            setGate(null);
          } finally {
            setReady(true);
          }
        });
      })
      .catch((err) => {
        console.error('[auth]', err.message);
        setReady(true);
      });

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, []);

  async function withSession(action) {
    busy.current = true;
    try {
      return await action(await getFirebase());
    } finally {
      busy.current = false;
    }
  }

  async function login(email, password) {
    return withSession(async ({ auth, db }) => {
      let cred;
      try {
        cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      } catch (err) {
        throw new Error(authMessage(err));
      }
      const data = await loadUserDoc(db, cred.user);
      // Admin accounts must use the separate admin login
      if (data.role === 'admin') {
        await signOut(auth);
        throw new Error('This is an admin account. Please use the Admin login.');
      }
      return enterAccount({ auth, db }, cred.user);
    });
  }

  // Separate admin login — only accepts accounts whose Firestore profile has role "admin"
  async function adminLogin(email, password) {
    return withSession(async ({ auth, db }) => {
      let cred;
      try {
        cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      } catch (err) {
        throw new Error(authMessage(err, true));
      }
      const data = await loadUserDoc(db, cred.user);
      if (data.role !== 'admin') {
        await signOut(auth);
        // Same message for wrong password and non-admin accounts, so admin emails can't be probed
        throw new Error('Invalid admin email or password.');
      }
      return enterAccount({ auth, db }, cred.user);
    });
  }

  // Self-registration always creates a student; only the Firebase console can grant admin
  async function register({ name, email, studentId = '', password }, { encrypt = false } = {}) {
    return withSession(async ({ auth, db }) => {
      let cred;
      try {
        cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      } catch (err) {
        throw new Error(authMessage(err));
      }
      const profile = { name: name.trim().slice(0, 100), studentId: studentId.trim().slice(0, 20) };
      const base = { email: cred.user.email, role: 'student', createdAt: new Date().toISOString() };
      if (encrypt) {
        // Chose encryption: name and student ID wait in this tab and are saved encrypted once the
        // passphrase is set (after the email is confirmed)
        writePending(cred.user.uid, profile);
        await setDoc(doc(db, 'users', cred.user.uid), { ...base, encryption: 'pending' });
      } else {
        await setDoc(doc(db, 'users', cred.user.uid), { ...base, encryption: 'off', ...profile });
      }
      await sendEmailVerification(cred.user, { url: `${window.location.origin}/progress` }).catch((err) =>
        console.warn('[auth] Could not send the verification email:', err.code || err.message)
      );
      return enterAccount({ auth, db }, cred.user);
    });
  }

  // "Continue with Google" — creates the student account on first use, just like Create Account.
  // asAdmin: used on the Admin tab, where only accounts with role "admin" are let in.
  async function googleLogin({ asAdmin = false } = {}) {
    return withSession(async ({ auth, db }) => {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      let cred;
      try {
        cred = await signInWithPopup(auth, provider);
      } catch (err) {
        if (err?.code === 'auth/popup-blocked' || err?.code === 'auth/operation-not-supported-in-this-environment') {
          // Some phones and in-app browsers block popups: go to Google in this tab instead
          busy.current = false;
          await signInWithRedirect(auth, provider);
          return null;
        }
        throw new Error(authMessage(err, asAdmin));
      }
      const data = await loadUserDoc(db, cred.user);
      if (asAdmin && data.role !== 'admin') {
        await signOut(auth);
        throw new Error('This Google account is not an admin.');
      }
      if (!asAdmin && data.role === 'admin') {
        await signOut(auth);
        throw new Error('This is an admin account. Please use the Admin login.');
      }
      return enterAccount({ auth, db }, cred.user);
    });
  }

  async function resetPassword(email) {
    const { auth } = await getFirebase();
    try {
      await sendPasswordResetEmail(auth, email.trim());
    } catch (err) {
      // Don't reveal whether an account exists for this email
      if (err?.code === 'auth/user-not-found') return;
      throw new Error(authMessage(err));
    }
  }

  // "Delete my account" (Account settings). Firebase only lets an account be deleted right after
  // signing in, so the student first proves it's them again (password, or Google). Then:
  //   1. stop syncing and throw away unsaved changes (so nothing is written back afterwards)
  //   2. delete every study document, then the profile users/{uid}
  //   3. delete the sign-in account itself (Firebase Authentication)
  //   4. clear this browser: local copies and the remembered encryption key
  async function deleteAccount({ password = '' } = {}) {
    const { auth, db } = await getFirebase();
    const current = auth.currentUser;
    if (!current) throw new Error('Your session has ended. Please sign in again.');
    const uid = current.uid;

    try {
      if (current.providerData.some((p) => p.providerId === 'password')) {
        await reauthenticateWithCredential(current, EmailAuthProvider.credential(current.email, password));
      } else {
        await reauthenticateWithPopup(current, new GoogleAuthProvider());
      }
    } catch (err) {
      if (['auth/invalid-credential', 'auth/wrong-password', 'auth/invalid-login-credentials'].includes(err?.code)) {
        throw new Error('That password is not correct.');
      }
      throw new Error(authMessage(err));
    }

    busy.current = true; // the sign-out that follows is ours; the auth listener should ignore it
    try {
      discardProgress();
      setAccount(null);
      await deleteEncryptedData(db, uid);
      await deleteDoc(doc(db, 'users', uid));
      await deleteUser(current);
    } catch (err) {
      busy.current = false;
      throw new Error(`Your account could not be fully deleted: ${err.message}. Please try again.`);
    }
    await forgetKeys();
    writePending(uid, null);
    session.current = null;
    setUser(null);
    setGate(null);
    setEncrypted(false);
    busy.current = false;
  }

  async function logout() {
    await detachProgress(); // saves anything still waiting, then clears this browser
    setAccount(null);
    await forgetKeys(); // this device forgets the unlocked key
    if (session.current) writePending(session.current.fbUser.uid, null);
    session.current = null;
    setUser(null);
    setGate(null);
    setEncrypted(false);
    const { auth } = await getFirebase();
    await signOut(auth);
  }

  const isAuthenticated = Boolean(user);
  const isAdmin = isAuthenticated && user.role === 'admin';
  // Pages check `token` before saving to the account; the uid stands in for the old JWT
  const token = user ? user.id : '';

  if (!ready) {
    return (
      <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <p className="muted">Loading WebCourse Companion…</p>
      </div>
    );
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        isAdmin,
        gate,
        encrypted,
        login,
        adminLogin,
        register,
        googleLogin,
        resetPassword,
        logout,
        createPrivateVault,
        turnOffEncryption,
        deleteAccount,
        usesPassword: Boolean(session.current?.fbUser.providerData.some((p) => p.providerId === 'password')),
        acceptEncryption,
        declineEncryption,
        unlock,
        recoverWithCode,
        changePassphrase,
        newRecoveryCode,
        resendVerification,
        checkVerified,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
