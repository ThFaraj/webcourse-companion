// src/firebase.js — Connects the website to Firebase (Authentication + Cloud Firestore)
//
// Where the project settings come from, in order:
//   1. Local emulators (VITE_USE_EMULATORS=true) — a fake "demo-" project, nothing touches the cloud.
//   2. VITE_FIREBASE_* variables in frontend/.env.local — only needed if the site is hosted elsewhere.
//   3. /__/firebase/init.json — Firebase Hosting serves this automatically for the project the site
//      is deployed to, so on Firebase no keys need to be copied into the code.
// The web "apiKey" is not a secret: it only identifies the project. Access to data is controlled
// by the rules in firestore.rules.

import { initializeApp } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore/lite';

const env = import.meta.env;
const USE_EMULATORS = env.VITE_USE_EMULATORS === 'true';

async function loadConfig() {
  if (USE_EMULATORS) {
    return { apiKey: 'demo-key', authDomain: 'localhost', projectId: env.VITE_FIREBASE_PROJECT_ID || 'demo-webcourse' };
  }
  if (env.VITE_FIREBASE_API_KEY && env.VITE_FIREBASE_PROJECT_ID) {
    return {
      apiKey: env.VITE_FIREBASE_API_KEY,
      authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || `${env.VITE_FIREBASE_PROJECT_ID}.firebaseapp.com`,
      projectId: env.VITE_FIREBASE_PROJECT_ID,
      appId: env.VITE_FIREBASE_APP_ID,
    };
  }
  const response = await fetch('/__/firebase/init.json').catch(() => null);
  if (!response || !response.ok) {
    throw new Error(
      'Firebase is not configured. Deploy with "firebase deploy", run "npm run emulators", or set VITE_FIREBASE_* in frontend/.env.local.'
    );
  }
  return response.json();
}

let firebasePromise = null;

// Firebase App Check: proves requests come from this website (via an invisible reCAPTCHA check),
// so bots can't use the project's public settings to spam sign-ups or the database.
// It turns on when VITE_APPCHECK_SITE_KEY is set at build time.
// VITE_APPCHECK_PROVIDER = "enterprise" (default, reCAPTCHA Enterprise) or "v3" (reCAPTCHA v3).
async function startAppCheck(app) {
  const siteKey = env.VITE_APPCHECK_SITE_KEY;
  if (USE_EMULATORS || !siteKey) return;
  try {
    const { initializeAppCheck, ReCaptchaEnterpriseProvider, ReCaptchaV3Provider } = await import('firebase/app-check');
    const Provider = env.VITE_APPCHECK_PROVIDER === 'v3' ? ReCaptchaV3Provider : ReCaptchaEnterpriseProvider;
    initializeAppCheck(app, { provider: new Provider(siteKey), isTokenAutoRefreshEnabled: true });
  } catch (err) {
    console.warn('[app-check] Could not start App Check:', err.message);
  }
}

// Returns { app, auth, db } — created once and shared by the whole site
export function getFirebase() {
  if (!firebasePromise) {
    firebasePromise = loadConfig().then(async (config) => {
      const app = initializeApp(config);
      await startAppCheck(app);
      const auth = getAuth(app);
      const db = getFirestore(app);
      if (USE_EMULATORS) {
        const host = window.location.hostname;
        connectAuthEmulator(auth, `http://${host}:9099`, { disableWarnings: true });
        connectFirestoreEmulator(db, host, 8080);
      }
      return { app, auth, db };
    });
    // Allow a retry after a failed start (e.g. a dropped connection)
    firebasePromise.catch(() => {
      firebasePromise = null;
    });
  }
  return firebasePromise;
}
