// src/lib/monitoring.js — Crash reports and anonymous visit counts, kept privacy-friendly
//
// Error reports (errorReports/{id}) hold the error message, the first lines of the stack trace,
// the page path and the browser name — never the user's id, email or any of their content.
// Visit counts (stats/{yyyy-mm-dd}) are just numbers per kind of page per day: no cookies,
// no ids, nothing that follows a person around. Admins read both on the Admin page.

import { addDoc, collection, doc, increment, setDoc } from 'firebase/firestore/lite';
import { getFirebase } from '../firebase';

const MAX_REPORTS_PER_VISIT = 5;
let sent = 0;
const seen = new Set();

// Errors we can't do anything about (browser extensions, harmless browser warnings)
const IGNORE = [/ResizeObserver loop/i, /chrome-extension:|moz-extension:|safari-extension:/i, /^Script error\.?$/];

function browserName() {
  const ua = navigator.userAgent || '';
  const match =
    /(Edg|OPR|SamsungBrowser|Firefox|Chrome|CriOS|FxiOS|Version)\/(\d+)/.exec(ua) || [];
  const name = { Edg: 'Edge', OPR: 'Opera', Version: 'Safari', CriOS: 'Chrome iOS', FxiOS: 'Firefox iOS' }[match[1]] || match[1] || 'Other';
  const os = /Android/.test(ua) ? 'Android' : /iPhone|iPad/.test(ua) ? 'iOS' : /Windows/.test(ua) ? 'Windows' : /Mac OS/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'Other';
  return `${name} ${match[2] || ''} · ${os}`.trim().slice(0, 300);
}

export function reportError(error, kind = 'error') {
  try {
    const message = String(error?.message || error || 'Unknown error').slice(0, 500);
    const stack = String(error?.stack || '').split('\n').slice(0, 12).join('\n').slice(0, 4000);
    const text = `${message}\n${stack}`;
    if (IGNORE.some((re) => re.test(text))) return;
    if (seen.has(message) || sent >= MAX_REPORTS_PER_VISIT) return;
    seen.add(message);
    sent += 1;
    if (import.meta.env.DEV) console.info('[monitoring] would report:', message);
    getFirebase()
      .then(({ db }) =>
        addDoc(collection(db, 'errorReports'), {
          message,
          stack,
          path: window.location.pathname.slice(0, 200),
          kind: String(kind).slice(0, 40),
          userAgent: browserName(),
          createdAt: new Date().toISOString(),
        })
      )
      .catch(() => {
        /* reporting must never cause another error */
      });
  } catch {
    // ignore
  }
}

export function installGlobalErrorHandlers() {
  window.addEventListener('error', (event) => {
    // Errors from the lab preview iframe stay inside the iframe; these are the site's own
    if (event.error) reportError(event.error, 'window.error');
  });
  window.addEventListener('unhandledrejection', (event) => {
    const reason = event.reason;
    // Expected, already-shown problems (offline, permission) are not crashes
    if (reason && (reason.status || reason.code === 'unavailable')) return;
    reportError(reason, 'unhandledrejection');
  });
}

// ---------- anonymous visit counts ----------
export const PAGE_KINDS = [
  'home',
  'lecture',
  'lab',
  'helpsheet',
  'modulequiz',
  'revision',
  'exam',
  'pastexam',
  'notes',
  'progress',
  'login',
  'privacy',
  'other',
];

export function pageKind(pathname) {
  if (pathname === '/') return 'home';
  if (/^\/modules\/[^/]+\/labs/.test(pathname)) return 'lab';
  if (/^\/modules\/[^/]+\/cheatsheet/.test(pathname)) return 'helpsheet';
  if (/^\/modules\/[^/]+\/quiz/.test(pathname)) return 'modulequiz';
  if (/^\/modules\//.test(pathname)) return 'lecture';
  if (pathname === '/revision') return 'revision';
  if (/^\/revision\/past\//.test(pathname)) return 'pastexam';
  if (/^\/revision\//.test(pathname)) return 'exam';
  if (pathname === '/notes') return 'notes';
  if (pathname === '/progress') return 'progress';
  if (pathname === '/login') return 'login';
  if (pathname === '/privacy') return 'privacy';
  return 'other';
}

export function countVisit(pathname) {
  const kind = pageKind(pathname);
  const day = new Date().toISOString().slice(0, 10); // UTC day
  getFirebase()
    .then(({ db }) => setDoc(doc(db, 'stats', day), { [kind]: increment(1) }, { merge: true }))
    .catch(() => {
      /* counting is best-effort */
    });
}
