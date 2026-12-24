// tests/firestore.rules.test.mjs — Checks that firestore.rules protect each student's data.
// Run with: npm run test:rules   (needs Java 11+ for the official Firestore emulator)
import { readFileSync } from 'node:fs';
import { after, before, beforeEach, test } from 'node:test';
import { assertFails, assertSucceeds, initializeTestEnvironment } from '@firebase/rules-unit-testing';
import {
  addDoc,
  collection,
  deleteDoc,
  deleteField,
  doc,
  getDoc,
  increment,
  setDoc,
  updateDoc,
} from 'firebase/firestore';

let env;
const now = new Date().toISOString();

// What the browser saves: only ciphertext (the rules never see the plain data)
const box = (size = 64) => ({ v: 1, iv: 'AAAAAAAAAAAAAAAA', ct: 'x'.repeat(size) });
const vault = {
  v: 1,
  iter: 600000,
  salt: 'c2FsdHNhbHRzYWx0c2FsdA==',
  iv: 'AAAAAAAAAAAAAAAA',
  wrapped: 'w'.repeat(64),
  rIter: 100000,
  rSalt: 'c2FsdHNhbHRzYWx0c2FsdA==',
  rIv: 'BBBBBBBBBBBBBBBB',
  rWrapped: 'r'.repeat(64),
};
const account = (email) => ({ email, role: 'student', createdAt: now });
// The plain formats saved before encryption existed
const legacyProfile = (email) => ({ name: 'Sara', email, studentId: '445100123', role: 'student', createdAt: now });
const legacyNote = { title: 'Flexbox', content: 'Main axis', moduleSlug: 'css3', mastered: false, createdAt: now, updatedAt: now };
const legacyResult = { score: 20, total: 30, percentage: 67, breakdown: {}, examType: 'final', createdAt: now };

before(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-webcourse',
    firestore: { rules: readFileSync('firestore.rules', 'utf8') },
  });
});
after(() => env.cleanup());
beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    await setDoc(doc(db, 'users/sara'), { ...account('sara@x.com'), encryption: 'on', vault, profile: box() });
    await setDoc(doc(db, 'users/plain'), { ...account('plain@x.com'), encryption: 'off', name: 'Omar', studentId: '' });
    await setDoc(doc(db, 'users/old'), legacyProfile('old@x.com'));
    await setDoc(doc(db, 'users/old/notes/n1'), legacyNote);
    await setDoc(doc(db, 'users/old/examResults/r1'), legacyResult);
    await setDoc(doc(db, 'users/boss'), { ...account('boss@x.com'), role: 'admin' });
    await setDoc(doc(db, 'users/sara/notes/n1'), box());
    await setDoc(doc(db, 'questionReports/q1'), { questionId: 'html-q1', location: '/', reason: 'typo', comment: '', createdAt: now });
    await setDoc(doc(db, 'stats/2026-12-10'), { home: 5 });
  });
});

// Signed in with a confirmed email (Google accounts always are)
const as = (uid, email, emailVerified = true) =>
  env.authenticatedContext(uid, { email, email_verified: emailVerified }).firestore();
const guest = () => env.unauthenticatedContext().firestore();

test('students sign up as students only, with or without encryption', async () => {
  const db = as('new', 'new@x.com', false);
  await assertFails(setDoc(doc(db, 'users/new'), { ...account('new@x.com'), role: 'admin' }));
  await assertFails(setDoc(doc(db, 'users/new'), account('someone-else@x.com')));
  // Chose encryption: nothing personal in the clear
  await assertFails(setDoc(doc(db, 'users/new'), { ...account('new@x.com'), encryption: 'pending', name: 'Leak' }));
  await assertFails(setDoc(doc(db, 'users/new'), { ...account('new@x.com'), encryption: 'on' }));
  await assertSucceeds(setDoc(doc(db, 'users/new'), { ...account('new@x.com'), encryption: 'pending' }));
});

test('students who skip encryption keep a plain name and student ID', async () => {
  const db = as('new2', 'new2@x.com', false);
  await assertFails(setDoc(doc(db, 'users/new2'), { ...account('new2@x.com'), encryption: 'off', name: '' }));
  await assertSucceeds(
    setDoc(doc(db, 'users/new2'), { ...account('new2@x.com'), encryption: 'off', name: 'Nora', studentId: '445100123' })
  );
  const plain = as('plain', 'plain@x.com');
  await assertSucceeds(updateDoc(doc(plain, 'users/plain'), { name: 'Omar A.' }));
  await assertFails(updateDoc(doc(plain, 'users/plain'), { profile: box() })); // a profile needs a vault
  await assertFails(updateDoc(doc(plain, 'users/plain'), { encryption: 'on' })); // "on" needs a vault
});

test('students without encryption save normal, validated documents', async () => {
  const db = as('plain', 'plain@x.com');
  await assertSucceeds(setDoc(doc(db, 'users/plain/notes/n1'), legacyNote));
  await assertFails(setDoc(doc(db, 'users/plain/notes/n2'), { ...legacyNote, moduleSlug: 'python' }));
  await assertFails(setDoc(doc(db, 'users/plain/notes/n3'), { ...legacyNote, extra: true }));
  // A note may remember where it was written, but only as a page of this site
  const source = { path: '/modules/css3/lectures/css-l1', anchor: 'sec-2', kind: 'slide', label: 'Lecture 1 · Slide 7' };
  await assertSucceeds(setDoc(doc(db, 'users/plain/notes/n4'), { ...legacyNote, source }));
  await assertSucceeds(setDoc(doc(db, 'users/plain/notes/n4'), { ...legacyNote, source, review: true }));
  await assertFails(setDoc(doc(db, 'users/plain/notes/n8'), { ...legacyNote, review: 'yes' }));
  await assertFails(setDoc(doc(db, 'users/plain/notes/n5'), { ...legacyNote, source: { ...source, path: 'https://evil.example' } }));
  await assertFails(setDoc(doc(db, 'users/plain/notes/n6'), { ...legacyNote, source: { ...source, kind: 'other' } }));
  await assertFails(setDoc(doc(db, 'users/plain/notes/n7'), { ...legacyNote, source: { ...source, extra: 1 } }));
  await assertSucceeds(addDoc(collection(db, 'users/plain/examResults'), legacyResult));
  await assertFails(addDoc(collection(db, 'users/plain/examResults'), { ...legacyResult, score: 31 }));
  const progress = { studiedLectures: ['html-1'], completedLabs: [], passedQuizzes: [], bestExams: {}, labSteps: {}, pastExams: {}, updatedAt: now };
  await assertSucceeds(setDoc(doc(db, 'users/plain/progress/main'), progress));
  await assertSucceeds(setDoc(doc(db, 'users/plain/labs/lab-html-l1'), { files: { 'index.html': '<p>hi</p>' }, updatedAt: now }));
  await assertFails(setDoc(doc(db, 'users/plain/labs/lab-html-l2'), { files: {}, updatedAt: now, owner: 'x' }));
  // Other students still can't read or write them
  await assertFails(getDoc(doc(as('sara', 'sara@x.com'), 'users/plain/notes/n1')));
  await assertFails(setDoc(doc(as('sara', 'sara@x.com'), 'users/plain/notes/n9'), legacyNote));
});

test('turning encryption off: decrypt first, then remove the vault', async () => {
  const db = as('sara', 'sara@x.com');
  // While encryption is on, plain documents are refused and the vault can't simply be dropped
  await assertFails(setDoc(doc(db, 'users/sara/notes/n1'), legacyNote));
  await assertFails(
    updateDoc(doc(db, 'users/sara'), { vault: deleteField(), profile: deleteField(), name: 'Sara', encryption: 'on' })
  );
  await assertSucceeds(updateDoc(doc(db, 'users/sara'), { encryption: 'decrypting' }));
  await assertSucceeds(setDoc(doc(db, 'users/sara/notes/n1'), legacyNote));
  await assertSucceeds(
    updateDoc(doc(db, 'users/sara'), { vault: deleteField(), profile: deleteField(), name: 'Sara', studentId: '', encryption: 'off' })
  );
});

test('students cannot make themselves admin or change their email', async () => {
  const db = as('sara', 'sara@x.com');
  await assertFails(updateDoc(doc(db, 'users/sara'), { role: 'admin' }));
  await assertFails(updateDoc(doc(db, 'users/sara'), { email: 'x@x.com' }));
  await assertSucceeds(updateDoc(doc(db, 'users/sara'), { profile: box(80) }));
});

test('profile and vault must be in encrypted form; plain names are refused', async () => {
  const db = as('sara', 'sara@x.com');
  await assertFails(updateDoc(doc(db, 'users/sara'), { name: 'Sara' }));
  await assertFails(updateDoc(doc(db, 'users/sara'), { profile: { name: 'Sara' } }));
  await assertFails(updateDoc(doc(db, 'users/sara'), { vault: { ...vault, iter: 1000 } }));
  await assertFails(updateDoc(doc(db, 'users/sara'), { vault: { ...vault, extra: 'x' } }));
  await assertSucceeds(updateDoc(doc(db, 'users/sara'), { vault: { ...vault, wrapped: 'z'.repeat(64) } }));
});

test('old plain accounts move to encrypted, removing the plain name and student ID', async () => {
  const db = as('old', 'old@x.com');
  // Adding a vault while leaving the plain name behind is refused
  await assertFails(updateDoc(doc(db, 'users/old'), { vault, profile: box() }));
  await assertSucceeds(
    updateDoc(doc(db, 'users/old'), { vault, profile: box(), encryption: 'on', name: deleteField(), studentId: deleteField() })
  );
  // Old notes and exam attempts can be replaced by their encrypted versions
  await assertSucceeds(setDoc(doc(db, 'users/old/notes/n1'), box()));
  await assertSucceeds(setDoc(doc(db, 'users/old/examResults/r1'), box()));
});

test('saving study data needs a confirmed email', async () => {
  const unverified = as('sara', 'sara@x.com', false);
  await assertFails(setDoc(doc(unverified, 'users/sara/notes/n2'), box()));
  await assertFails(setDoc(doc(unverified, 'users/sara/progress/main'), box()));
  await assertFails(updateDoc(doc(unverified, 'users/sara'), { profile: box() }));
  await assertSucceeds(getDoc(doc(unverified, 'users/sara/notes/n1'))); // reading is fine
});

test('profiles, notes, progress and lab code are private to their owner', async () => {
  const other = as('omar', 'omar@x.com');
  await assertFails(getDoc(doc(other, 'users/sara')));
  await assertFails(getDoc(doc(other, 'users/sara/notes/n1')));
  await assertFails(setDoc(doc(other, 'users/sara/notes/n2'), box()));
  await assertFails(deleteDoc(doc(other, 'users/sara/notes/n1')));
  await assertFails(setDoc(doc(other, 'users/sara/progress/main'), box()));
  await assertFails(setDoc(doc(other, 'users/sara/labs/lab-html-l1'), box()));
  await assertFails(getDoc(doc(guest(), 'users/sara/notes/n1')));
  // Admins can't read students' data either
  await assertFails(getDoc(doc(as('boss', 'boss@x.com'), 'users/sara/notes/n1')));
  await assertFails(getDoc(doc(as('boss', 'boss@x.com'), 'users/sara')));
  await assertSucceeds(getDoc(doc(as('sara', 'sara@x.com'), 'users/sara/notes/n1')));
});

test('with encryption on, only encrypted documents can be saved', async () => {
  const db = as('sara', 'sara@x.com');
  await assertSucceeds(setDoc(doc(db, 'users/sara/notes/n2'), box()));
  await assertFails(setDoc(doc(db, 'users/sara/notes/n3'), legacyNote));
  await assertFails(setDoc(doc(db, 'users/sara/notes/n4'), { ...box(), title: 'leak' }));
  await assertFails(setDoc(doc(db, 'users/sara/notes/n5'), { ...box(), iv: 'short' }));
  await assertFails(setDoc(doc(db, 'users/sara/notes/n6'), box(70000)));
  await assertSucceeds(setDoc(doc(db, 'users/sara/progress/main'), box()));
  await assertFails(setDoc(doc(db, 'users/sara/progress/other'), box()));
  await assertFails(setDoc(doc(db, 'users/sara/progress/main'), { studiedLectures: [], updatedAt: now }));
  await assertSucceeds(setDoc(doc(db, 'users/sara/labs/lab-react-l7'), box(5000)));
  await assertFails(setDoc(doc(db, 'users/sara/labs/bad id!'), box()));
});

test('encrypted exam attempts can be added but never edited', async () => {
  const db = as('sara', 'sara@x.com');
  const ref = await assertSucceeds(addDoc(collection(db, 'users/sara/examResults'), box()));
  await assertFails(setDoc(ref, box(100))); // encrypted → encrypted is an edit, refused
  await assertFails(addDoc(collection(db, 'users/sara/examResults'), legacyResult));
  await assertFails(addDoc(collection(as('omar', 'omar@x.com'), 'users/sara/examResults'), box()));
  await assertSucceeds(deleteDoc(ref)); // the owner may delete (used by "start over")
});

test('everyone reads question edits; only admins change them', async () => {
  const edits = { added: [], removed: ['html-q1'] };
  await assertSucceeds(getDoc(doc(guest(), 'site/questionEdits')));
  await assertFails(setDoc(doc(guest(), 'site/questionEdits'), edits));
  await assertFails(setDoc(doc(as('sara', 'sara@x.com'), 'site/questionEdits'), edits));
  await assertSucceeds(setDoc(doc(as('boss', 'boss@x.com'), 'site/questionEdits'), edits));
});

test('anyone can report a question; only admins read reports', async () => {
  const report = { questionId: 'css-q4', location: '/modules/css3/quiz', reason: 'wrong-answer', comment: 'Slide 6 says B', createdAt: now };
  await assertSucceeds(addDoc(collection(guest(), 'questionReports'), report));
  await assertFails(addDoc(collection(guest(), 'questionReports'), { ...report, reason: 'spam' }));
  await assertFails(addDoc(collection(guest(), 'questionReports'), { ...report, comment: 'x'.repeat(1001) }));
  await assertFails(addDoc(collection(guest(), 'questionReports'), { ...report, uid: 'sara' }));
  await assertFails(getDoc(doc(as('sara', 'sara@x.com'), 'questionReports/q1')));
  await assertSucceeds(getDoc(doc(as('boss', 'boss@x.com'), 'questionReports/q1')));
  await assertSucceeds(deleteDoc(doc(as('boss', 'boss@x.com'), 'questionReports/q1')));
});

test('crash reports: anyone can send, only admins read', async () => {
  const report = { message: 'TypeError: x is undefined', stack: 'at Foo', path: '/notes', kind: 'react-render', userAgent: 'Chrome 140 · Windows', createdAt: now };
  const ref = await assertSucceeds(addDoc(collection(guest(), 'errorReports'), report));
  await assertFails(addDoc(collection(guest(), 'errorReports'), { ...report, email: 'sara@x.com' }));
  await assertFails(getDoc(doc(guest(), ref.path)));
  await assertFails(getDoc(doc(as('sara', 'sara@x.com'), ref.path)));
  await assertSucceeds(getDoc(doc(as('boss', 'boss@x.com'), ref.path)));
});

test('visit counters only go up by one', async () => {
  const db = guest();
  await assertSucceeds(setDoc(doc(db, 'stats/2026-12-10'), { lab: increment(1) }, { merge: true }));
  await assertSucceeds(setDoc(doc(db, 'stats/2026-12-11'), { home: increment(1) }, { merge: true }));
  await assertFails(setDoc(doc(db, 'stats/2026-12-10'), { home: increment(5) }, { merge: true }));
  await assertFails(setDoc(doc(db, 'stats/2026-12-10'), { home: 0 }, { merge: true }));
  await assertFails(setDoc(doc(db, 'stats/2026-12-10'), { secret: increment(1) }, { merge: true }));
  await assertFails(setDoc(doc(db, 'stats/not-a-day'), { home: increment(1) }, { merge: true }));
  await assertFails(getDoc(doc(db, 'stats/2026-12-10')));
  await assertSucceeds(getDoc(doc(as('boss', 'boss@x.com'), 'stats/2026-12-10')));
});

test('students can delete their own account data, and only their own', async () => {
  const other = as('omar', 'omar@x.com');
  await assertFails(deleteDoc(doc(other, 'users/sara')));
  await assertFails(deleteDoc(doc(other, 'users/sara/notes/n1')));
  await assertFails(deleteDoc(doc(guest(), 'users/sara')));
  const sara = as('sara', 'sara@x.com', false); // works even before the email is confirmed
  await assertSucceeds(deleteDoc(doc(sara, 'users/sara/notes/n1')));
  await assertSucceeds(deleteDoc(doc(sara, 'users/sara')));
});

test('anything else is closed', async () => {
  await assertFails(getDoc(doc(as('sara', 'sara@x.com'), 'secrets/x')));
  await assertFails(setDoc(doc(as('boss', 'boss@x.com'), 'site/other'), { a: 1 }));
});
