// tests/e2e/encryption.spec.mjs — The whole private-data journey in a real browser:
// register → confirm email → choose passphrase → save a note and progress → check that Firestore
// only holds ciphertext → sign out → unlock with the passphrase → unlock with the recovery code.
import { expect, test } from '@playwright/test';

const PROJECT = 'demo-webcourse';
const AUTH = 'http://127.0.0.1:9099';
const FIRESTORE = `http://127.0.0.1:8080/v1/projects/${PROJECT}/databases/(default)/documents`;
const OWNER = { Authorization: 'Bearer owner' }; // emulator admin access, bypasses the rules

const email = `sara.${Date.now()}@example.com`;
const password = 'login-password-1';
const passphrase = 'my private passphrase';
const newPassphrase = 'a brand new passphrase';
const SECRET_NOTE = 'Flexbox main axis secret 7b2';
const STUDENT_ID = '445100123';

async function firestore(path) {
  const res = await fetch(`${FIRESTORE}/${path}`, { headers: OWNER });
  return res.json();
}

async function confirmEmail(request, address = email) {
  const res = await request.get(`${AUTH}/emulator/v1/projects/${PROJECT}/oobCodes`);
  const { oobCodes } = await res.json();
  const code = oobCodes.reverse().find((c) => c.email === address && c.requestType === 'VERIFY_EMAIL');
  expect(code, 'a verification email was sent').toBeTruthy();
  await request.get(code.oobLink);
}

// Wait until the email / passphrase steps are finished and the site itself is showing
async function waitUntilOpen(page) {
  await expect(page.locator('#gate-heading')).toHaveCount(0, { timeout: 20000 });
}

async function signIn(page, address = email) {
  await page.goto('/login');
  await page.fill('#email', address);
  await page.fill('#password', password);
  await page.getByRole('button', { name: 'Sign In', exact: true }).click();
}

async function deleteAccount(page) {
  await page.goto('/account');
  await page.getByRole('button', { name: 'Delete my account…' }).click();
  await page.fill('#del-password', 'not my password');
  await page.fill('#del-confirm', 'DELETE');
  await page.getByRole('button', { name: 'Delete my account permanently' }).click();
  await expect(page.getByText('That password is not correct.')).toBeVisible();
  await page.fill('#del-password', password);
  await page.getByRole('button', { name: 'Delete my account permanently' }).click();
  await expect(page.getByText('Your account and all of its data were permanently deleted.')).toBeVisible({ timeout: 20000 });
  await expect(page).toHaveURL(/\/login/);
}

async function signOut(page) {
  await page.getByRole('button', { name: 'Log Out' }).click();
  await expect(page.getByRole('link', { name: 'Login' })).toBeVisible();
}

// On failure, print what the page showed and what it logged (CI artifacts may not be reachable)
const logs = [];
test.beforeEach(({ page }) => {
  logs.length = 0;
  page.on('console', (m) => logs.push(`${m.type()}: ${m.text()}`));
  page.on('pageerror', (e) => logs.push(`pageerror: ${e.message}`));
});
test.afterEach(async ({ page }, info) => {
  if (info.status === info.expectedStatus) return;
  const text = await page.evaluate(() => document.body.innerText).catch(() => '(no page)');
  console.log(`--- URL: ${page.url()}\n--- PAGE TEXT:\n${text.slice(0, 2500)}\n--- CONSOLE:\n${logs.slice(-40).join('\n')}`);
});

test('student data is end-to-end encrypted', async ({ page, request }) => {
  // 1. Register — nothing personal is stored in the clear
  await page.goto('/login');
  await page.locator('.card-footer').getByRole('button', { name: 'Create Account' }).click();
  await page.fill('#name', 'Sara Test');
  await page.fill('#studentId', STUDENT_ID);
  await page.fill('#email', email);
  await page.fill('#password', password);
  await page.getByRole('button', { name: 'Create Account', exact: true }).click();

  // The encryption window: it explains the choice and warns the key can't be recovered
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByText('Turn on end-to-end encryption?')).toBeVisible();
  await expect(dialog.getByText(/cannot be recovered/).first()).toBeVisible();
  await expect(dialog.getByText(/Store your passphrase and recovery code in a safe place/)).toBeVisible();
  await dialog.getByRole('button', { name: 'Yes, encrypt my data' }).click();

  // 2. Confirm the email
  await expect(page.getByRole('heading', { name: 'Confirm your email' })).toBeVisible();
  await page.getByRole('button', { name: /confirmed my email/ }).click();
  await expect(page.getByText(/not verified yet/)).toBeVisible();
  await confirmEmail(request);
  await page.getByRole('button', { name: /confirmed my email/ }).click();

  // 3. Choose a passphrase and save the recovery code
  await expect(page.getByRole('heading', { name: 'Protect your study data' })).toBeVisible();
  await expect(page.getByText(/cannot be recovered/).first()).toBeVisible();
  await expect(page.getByRole('button', { name: 'Encrypt my data' })).toBeDisabled(); // must accept the warning first
  await page.getByLabel(/I understand that if I lose both/).check();
  await page.fill('#vault-pass', 'short');
  await page.fill('#vault-confirm', 'short');
  await page.getByRole('button', { name: 'Encrypt my data' }).click();
  await expect(page.getByText(/at least 10 characters/i).first()).toBeVisible();
  await page.fill('#vault-pass', passphrase);
  await page.fill('#vault-confirm', passphrase);
  await page.getByRole('button', { name: 'Encrypt my data' }).click();
  const recoveryCode = (await page.locator('.recovery-code').textContent()).trim();
  expect(recoveryCode).toMatch(/^([A-Z2-9]{4}-){7}[A-Z2-9]{4}$/);
  const continueBtn = page.getByRole('button', { name: /saved my recovery code/ });
  await expect(continueBtn).toBeDisabled();
  await page.getByLabel(/I have stored my recovery code in a safe place/).check();
  await continueBtn.click();
  await waitUntilOpen(page);

  // 4. Save a note and mark a lecture as studied
  await page.goto('/notes');
  await expect(page.getByRole('heading', { name: /Sara Test.s Study Notes/ })).toBeVisible();
  await page.fill('#title', 'Flexbox');
  await page.fill('#content', SECRET_NOTE);
  await page.getByRole('button', { name: 'Save Note' }).click();
  await expect(page.getByText(SECRET_NOTE)).toBeVisible();
  await page.goto('/modules/css3');
  await page.getByRole('button', { name: 'Mark as Studied' }).first().click();
  await page.waitForTimeout(1500); // progress is saved shortly after a change

  // 5. Firestore holds only ciphertext
  const users = await firestore('users');
  const userDoc = users.documents.find((d) => d.fields.email?.stringValue === email);
  const uid = userDoc.name.split('/').pop();
  const raw = JSON.stringify(userDoc);
  expect(userDoc.fields.name).toBeUndefined();
  expect(userDoc.fields.studentId).toBeUndefined();
  expect(raw).not.toContain('Sara Test');
  expect(raw).not.toContain(STUDENT_ID);
  expect(raw).not.toContain(passphrase);
  expect(Object.keys(userDoc.fields.profile.mapValue.fields).sort()).toEqual(['ct', 'iv', 'v']);

  const notes = await firestore(`users/${uid}/notes`);
  expect(notes.documents).toHaveLength(1);
  expect(Object.keys(notes.documents[0].fields).sort()).toEqual(['ct', 'iv', 'v']);
  expect(JSON.stringify(notes)).not.toContain('Flexbox');

  const progress = await firestore(`users/${uid}/progress/main`);
  expect(Object.keys(progress.fields).sort()).toEqual(['ct', 'iv', 'v']);
  expect(JSON.stringify(progress)).not.toMatch(/css|lecture/i);

  // 6. Sign out: this browser forgets the key and the local copies
  await signOut(page);
  expect(await page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('swe381_studied')))).toEqual([]);

  // 7. Sign in again → passphrase needed; a wrong one is refused
  await signIn(page);
  await expect(page.getByRole('heading', { name: 'Unlock your study data' })).toBeVisible();
  await page.fill('#unlock-pass', 'wrong passphrase here');
  await page.getByRole('button', { name: 'Unlock', exact: true }).click();
  await expect(page.getByText('That passphrase is not correct.')).toBeVisible();
  await page.fill('#unlock-pass', passphrase);
  await page.getByRole('button', { name: 'Unlock', exact: true }).click();
  await waitUntilOpen(page);
  await page.goto('/notes');
  await expect(page.getByText(SECRET_NOTE)).toBeVisible();
  await page.goto('/progress');
  await expect(page.getByText(`Student ID: ${STUDENT_ID}`)).toBeVisible();
  await expect(page.getByText(/1 \/ \d+ Lectures Studied/)).toBeVisible();

  // 8. A reload keeps the device unlocked
  await page.reload();
  await expect(page.getByText(`Student ID: ${STUDENT_ID}`)).toBeVisible();

  // 9. Forgot the passphrase → the recovery code opens the same data
  await signOut(page);
  await signIn(page);
  await page.getByRole('button', { name: /Use recovery code/ }).click();
  await page.fill('#unlock-code', recoveryCode.toLowerCase());
  await page.fill('#unlock-new', newPassphrase);
  await page.fill('#unlock-confirm', newPassphrase);
  await page.getByRole('button', { name: /Unlock and set new passphrase/ }).click();
  await waitUntilOpen(page);
  await page.goto('/notes');
  await expect(page.getByText(SECRET_NOTE)).toBeVisible();

  // 10. …and the new passphrase works next time
  await signOut(page);
  await signIn(page);
  await page.fill('#unlock-pass', newPassphrase);
  await page.getByRole('button', { name: 'Unlock', exact: true }).click();
  await waitUntilOpen(page);
  await page.goto('/notes');
  await expect(page.getByText(SECRET_NOTE)).toBeVisible();

  // 11. Delete the account: everything is erased, and signing in no longer works
  await deleteAccount(page);
  expect((await firestore(`users/${uid}`)).error?.code).toBe(404);
  expect((await firestore(`users/${uid}/notes`)).documents).toBeUndefined();
  expect((await firestore(`users/${uid}/progress/main`)).error?.code).toBe(404);
  await signIn(page);
  await expect(page.getByText('Invalid email or password.')).toBeVisible();
});

test('encryption is optional and can be switched in Account settings', async ({ page, request }) => {
  const address = `omar.${Date.now()}@example.com`;
  const NOTE = 'Plain note about closures 41x';

  // Register and say "Not now" to encryption
  await page.goto('/login');
  await page.locator('.card-footer').getByRole('button', { name: 'Create Account' }).click();
  await page.fill('#name', 'Omar Plain');
  await page.fill('#email', address);
  await page.fill('#password', password);
  await page.getByRole('button', { name: 'Create Account', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Not now' }).click();
  await expect(page.getByRole('heading', { name: 'Confirm your email' })).toBeVisible();
  await confirmEmail(request, address);
  await page.getByRole('button', { name: /confirmed my email/ }).click();
  await waitUntilOpen(page); // no passphrase step

  await page.goto('/notes');
  await page.fill('#title', 'Closures');
  await page.fill('#content', NOTE);
  await page.getByRole('button', { name: 'Save Note' }).click();
  await expect(page.getByText(NOTE)).toBeVisible();

  const users = await firestore('users');
  const userDoc = users.documents.find((d) => d.fields.email?.stringValue === address);
  const uid = userDoc.name.split('/').pop();
  expect(userDoc.fields.encryption.stringValue).toBe('off');
  expect(userDoc.fields.name.stringValue).toBe('Omar Plain');
  expect(JSON.stringify(await firestore(`users/${uid}/notes`))).toContain(NOTE); // stored in normal form

  // Signing in again asks nothing
  await signOut(page);
  await signIn(page, address);
  await waitUntilOpen(page);

  // Turn encryption ON in Account settings
  await page.goto('/account');
  await expect(page.getByText('Off', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Turn on encryption' }).click();
  await expect(page.getByText(/cannot be recovered/).first()).toBeVisible();
  await page.fill('#vault-pass', passphrase);
  await page.fill('#vault-confirm', passphrase);
  await page.getByLabel(/I understand that if I lose both/).check();
  await page.getByRole('button', { name: 'Encrypt my data' }).click();
  await page.getByLabel(/I have stored my recovery code in a safe place/).check();
  await page.getByRole('button', { name: /saved my recovery code/ }).click();
  await expect(page.getByText('On ✓')).toBeVisible();
  let notes = await firestore(`users/${uid}/notes`);
  expect(Object.keys(notes.documents[0].fields).sort()).toEqual(['ct', 'iv', 'v']);
  expect(JSON.stringify(notes)).not.toContain(NOTE);
  const encryptedUser = await firestore(`users/${uid}`);
  expect(encryptedUser.fields.name).toBeUndefined();
  await page.goto('/notes');
  await expect(page.getByText(NOTE)).toBeVisible();

  // Turn encryption OFF again: data is decrypted back to normal form
  await page.goto('/account');
  await page.getByRole('button', { name: 'Turn off encryption' }).click();
  await page.fill('#set-current', 'wrong passphrase!!');
  await page.getByRole('button', { name: /Decrypt my data/ }).click();
  await expect(page.getByText('That passphrase is not correct.')).toBeVisible();
  await page.fill('#set-current', passphrase);
  await page.getByRole('button', { name: /Decrypt my data/ }).click();
  await expect(page.getByRole('button', { name: 'Turn on encryption' })).toBeVisible({ timeout: 20000 });
  notes = await firestore(`users/${uid}/notes`);
  expect(JSON.stringify(notes)).toContain(NOTE);
  const plainUser = await firestore(`users/${uid}`);
  expect(plainUser.fields.encryption.stringValue).toBe('off');
  expect(plainUser.fields.vault).toBeUndefined();
  expect(plainUser.fields.name.stringValue).toBe('Omar Plain');

  // Delete the (plain) account too
  await deleteAccount(page);
  expect((await firestore(`users/${uid}`)).error?.code).toBe(404);
  expect((await firestore(`users/${uid}/notes`)).documents).toBeUndefined();
});

test('a question can be reported without an account', async ({ page }) => {
  await page.goto('/modules/html5/quiz');
  const firstQuestion = page.locator('.quiz-question').first();
  await expect(firstQuestion).toBeVisible();
  // answer every question so the quiz can be submitted
  for (const q of await page.locator('.quiz-question').all()) await q.locator('input[type=radio]').first().check();
  await page.getByRole('button', { name: 'Submit Quiz' }).click();
  await firstQuestion.getByRole('button', { name: /Report this question/ }).click();
  await firstQuestion.getByLabel('What is wrong?').selectOption('typo');
  await firstQuestion.getByLabel('Details (optional)').fill('e2e check');
  await firstQuestion.getByRole('button', { name: 'Send report' }).click();
  await expect(firstQuestion.getByText(/report was sent/)).toBeVisible();
  const reports = await firestore('questionReports');
  expect(reports.documents.some((d) => d.fields.comment?.stringValue === 'e2e check')).toBe(true);
});

test('notes can be written beside slides, questions and labs', async ({ page, request }) => {
  const address = `lina.${Date.now()}@example.com`;

  // The footer of every page has an email to the site owner that says which page it is about
  await page.goto('/modules/css3/lectures/css-l1');
  const guestSection = page.locator('#sec-0');
  const mail = new URL(await page.locator('.site-footer').getByRole('link', { name: 'Report an issue' }).getAttribute('href'));
  expect(mail.protocol).toBe('mailto:');
  expect(mail.searchParams.get('body')).toContain('/modules/css3/lectures/css-l1');
  await expect(guestSection.getByRole('link', { name: /^Report an issue/ })).toHaveCount(0);

  // A guest who adds a note is asked to log in
  await guestSection.getByRole('button', { name: /^Add note/ }).click();
  await expect(guestSection.getByRole('link', { name: 'Log in' })).toBeVisible();

  await page.goto('/login');
  await page.locator('.card-footer').getByRole('button', { name: 'Create Account' }).click();
  await page.fill('#name', 'Lina Notes');
  await page.fill('#email', address);
  await page.fill('#password', password);
  await page.getByRole('button', { name: 'Create Account', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Not now' }).click();
  await expect(page.getByRole('heading', { name: 'Confirm your email' })).toBeVisible();
  await confirmEmail(request, address);
  await page.getByRole('button', { name: /confirmed my email/ }).click();
  await waitUntilOpen(page);

  const write = async (spot, text) => {
    await spot.getByRole('button', { name: /^Add note/ }).click();
    await spot.getByLabel('Your note', { exact: true }).fill(text);
    await spot.getByRole('button', { name: 'Save note' }).click();
    await expect(spot.getByText(text)).toBeVisible();
  };
  await page.goto('/modules/css3/lectures/css-l1');
  await write(page.locator('#sec-2'), 'Slide note 11a');
  await write(page.locator('.quiz-question').first(), 'Quiz note 22b');
  await page.locator('#sec-2').getByRole('button', { name: /Review before exam/ }).click();
  await expect(page.locator('#sec-2').getByRole('button', { name: '★ Review before exam' })).toBeVisible(); // saved
  await page.goto('/modules/css3/quiz');
  await write(page.locator('.quiz-question').first(), 'Module question note 33c');
  await page.goto('/modules/javascript/labs/lab-js-l5');
  await write(page.locator('#lab-notes'), 'Lab note 44d');
  const labMail = await page.locator('#lab-notes').getByRole('link', { name: /^Report an issue/ }).getAttribute('href');
  expect(new URL(labMail).searchParams.get('body')).toContain('/modules/javascript/labs/lab-js-l5#lab-notes');

  // My Notes shows all four with their place; search and the review filter narrow them down
  await page.goto('/notes');
  const cards = page.locator('.note-card');
  await expect(cards).toHaveCount(4);
  await page.fill('#search-notes', '44d');
  await expect(cards).toHaveCount(1);
  await expect(cards.first().locator('.note-source')).toContainText('Lab 5');
  await page.fill('#search-notes', '');
  await page.locator('.notes-tools').getByRole('button', { name: /Review before exam/ }).click();
  await expect(cards).toHaveCount(1);

  // Printing (Export PDF) shows only the study sheet
  await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.notes-print').getByText('Slide note 11a')).toBeVisible();
  await expect(cards.first()).toBeHidden();
  await page.emulateMedia({ media: 'screen' });
  await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  await expect(page.locator('.notes-print')).toHaveCount(0);

  // The link goes back to the exact section
  await cards.first().locator('.note-source').click();
  await expect(page).toHaveURL(/css-l1#sec-2$/);
  await expect(page.locator('#sec-2').getByText('Slide note 11a')).toBeInViewport();
});

test('every page has its own title', async ({ page }) => {
  // The Privacy Policy page is hidden for now (SHOW_PRIVACY_PAGE in src/config.js)
  await page.goto('/privacy');
  await expect(page).toHaveTitle('Page not found · WebCourse Companion');
  await expect(page.getByRole('link', { name: 'Privacy Policy' })).toHaveCount(0);
  // Every exam question can be reported by email before it is answered
  await page.goto('/revision/final');
  const examMail = page.getByRole('link', { name: /^Report an issue: .*Question 2$/ });
  expect(new URL(await examMail.getAttribute('href')).searchParams.get('body')).toContain('/revision/final');

  await page.goto('/revision');
  await expect(page).toHaveTitle('Exams · WebCourse Companion');
  await page.goto('/modules/react/labs');
  await expect(page).toHaveTitle(/Lab .* · WebCourse Companion|Labs · .* · WebCourse Companion/);
  await page.goto('/no-such-page');
  await expect(page).toHaveTitle('Page not found · WebCourse Companion');
});
