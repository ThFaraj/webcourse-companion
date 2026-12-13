# Public repository (13 Dec 2026)

- **Past exam papers are now private.** The papers and the exam-vault answer live in
  `backend/data/curriculum/pastExams/`, which Git ignores, so they are not part of the public code.
  `export-course.cjs` encrypts whatever papers that folder holds; without it the site simply has no past papers.

# Documentation brought up to date (13 Dec 2026)

- **README** rewritten to match the current site: link to the live site, the lab workspace, home search,
  Show all solutions, the hidden past paper, optional encryption, Account settings and Delete account, the hidden
  Privacy Policy switch, design details and an up-to-date project structure. Removed links to files that no longer
  exist (`CODE_EXPLANATION.md` and the two PDF guides).

# Delete my account; Privacy Policy hidden for now (10 Dec 2026)

- **The Privacy Policy page is hidden for now:** no `/privacy` route and no links to it (footer, sign-up form, encryption window, Account settings). Turn it back on with `SHOW_PRIVACY_PAGE = true` in `frontend/src/config.js`. The page's text is kept up to date and already describes self-service deletion.

- **Account settings → Delete account.** A student confirms with their login password (or their Google account) and by typing DELETE. The site then erases their notes, exam history, progress, lab checklists, past-paper scores, lab code and profile, and deletes the sign-in account itself. Unsaved changes are thrown away first so nothing is written back, and the browser's local copies and remembered encryption key are cleared. It works with or without encryption and needs no passphrase.
- Admin accounts can't delete themselves from the site (use the Firebase console), so the site can't lose its last admin by accident.
- Firestore rules: the owner may delete their own `users/{uid}` profile. The Privacy Policy now points to this instead of "email us" (email stays as the fallback when someone can't sign in).
- Tests: rules test for deleting, and both end-to-end tests now finish by deleting the account and checking that the data is gone and sign-in fails.

# Encryption is now optional, with Account settings (10 Dec 2026)

- **End-to-end encryption is optional.** A pop-up window asks when a student registers (and at the first sign-in for Google and older accounts). "Not now" keeps their data in normal form, still private to their account by the Firestore rules.
- **New Account settings page** (`/account`, from "Hi, name · Account" in the navbar): see your details, and turn encryption **on** or **off**, change the passphrase, or make a new recovery code. Turning it off decrypts every document back to normal form. It is done in steps, so an interrupted switch finishes at the next unlock.
- **Clear warning everywhere encryption is offered:** the encryption key cannot be recovered if both the passphrase and the recovery code are lost, so store them in a safe place (a password manager or a paper copy). Students must tick "I understand" before encryption turns on.
- Firestore rules: while `encryption == 'on'` only encrypted documents are accepted; otherwise normal documents are validated as before. Rules tests and the end-to-end test cover both modes and switching.

# Privacy, end-to-end encryption & site health (10 Dec 2026)

- **End-to-end encryption.** Each student's name, student ID, notes, exam attempts, progress, lab checklists, past-paper scores and lab code are encrypted in the browser (AES-GCM 256) before they reach Firestore. The key is locked by the student's own **passphrase** (PBKDF2-SHA256, 600,000 rounds) and a one-time **recovery code**; neither ever leaves the device. Nobody else — including the site owner and admins — can read the data. New screens: set up a passphrase, unlock on a new device, recover with the code, or start over. My Progress has *Change passphrase* and *Make a new recovery code*.
  - Existing accounts are migrated automatically at their next sign-in: old plain notes, attempts, progress, name and student ID are encrypted and the plain copies removed.
  - The Firestore rules now refuse any student document that isn't in encrypted form.
- **Email verification** for email/password accounts: a link is sent at sign-up, and saving study data needs a confirmed email (checked by the rules).
- **Privacy Policy** page (`/privacy`), linked in the footer and on the sign-up form.
- **Lab code, lab checklists and past-paper best scores now sync to the account** (encrypted), so they follow the student to any device. Signing out clears them from that browser.
- **No more blank screens:** a site-wide error boundary shows "Something went wrong — reload" and reports the crash.
- **Every page has its own tab title**, e.g. "Lab 7: Async API Dashboard… · WebCourse Companion".
- **Report this question** link under every explanation (lecture quizzes, module questions, Revision Exam, Final Exam, past paper). Reports appear on `/admin`.
- **Crash reports and anonymous visit counts** (no ids, no cookies) on `/admin` → *Reports & Site Health*.
- **Tests & CI:** unit tests for the encryption (`npm test`), rewritten rules tests, an end-to-end browser test of sign-up → verification → encryption → unlock → recovery (`npm run test:e2e`), all run by GitHub Actions on every push and pull request.
- **Security:** Content-Security-Policy, `X-Frame-Options: DENY`, HSTS, Permissions-Policy and COOP headers; Firebase App Check support (turned on by `VITE_APPCHECK_SITE_KEY`). The theme script moved to `public/theme-init.js`.

# Revision & Exams cards, equal home cards (10 Dec 2026)

- **Revision & Exams hub:** the gold past-paper card now sits in the same row as the Revision Exam and Final Exam cards, and those two red cards wear a red **"Simulated Tests"** patch on their top edge, matching the gold patch.
- **Revision & Exams hero is dark red in dark mode too** (hub, Revision Exam, Final Exam, past paper), with the gold ring.
- **Home page:** all module cards (and the Revision & Exams card) are now the same size — every row is as tall as the tallest card.
- **Dark mode:** the red Revision & Exams card titles use a brighter red (`#f87171`) so they are easy to read on the dark cards.

# Past exam paper, Show all solutions, refined appendix (10 Dec 2026)

- **New: 2026-2027 1st Term Final Exam** under Revision & Exams → *Past Exam Papers*, in a gold card with a gold "2026-2027 1st Term Final Exam" patch. The full paper: 40 multiple-choice, 20 True/False and two code parts where each blank is a drop-down of the paper's word bank (21 blanks). Graded out of 40; best score saved in the browser.
- **"Show all solutions"** button on the Final Exam, on every Revision Exam module and on the past paper. It reveals every answer and explanation and locks the answers already chosen; "Hide solutions & start over" clears them.
- **Appendix:**
  - **Close button:** a red square showing only "×" (screen readers still hear "Close appendix sidebar").
  - **All 346 syntax entries cross-checked against the slides and rewritten** in plainer language. Each now shows the slide(s) where it is taught and links to the official documentation (MDN, react.dev, React Router v6, Express 4.x, Mongoose, Node.js, npm, Vite, Chart.js, OWASP…). In a module's full appendix (Help Sheet, Module Questions) each entry also names its lecture.
  - **Corrected to match the slides:** the cascade order is user-agent < user < author < author `!important` < user `!important` (CSS L2, slide 6); `em` is relative to the element's own font size (CSS L2, slide 16); `npm run dev` runs `nodemon index.js` (Node L10, slide 21); the falsy-values note adds the rare `-0` and `0n`.
  - **"Section by Section"** lines now show each section's slide numbers.
  - Node.js Lecture 15's deck wasn't available for this check, so its slide numbers follow the site's lecture sections.
- **Light mode:** the hero banner on the Revision & Exams pages (hub, Revision Exam, Final Exam, past paper) is dark red, the module's own colour, with the gold ring.
- **Home page:** every module card's progress bar is pinned just above its buttons, so the bars line up across each row.

# Cross-checked against all 28 slide decks (9 Dec 2026)

- **New: Node.js Lecture 15 — Full-Stack Integration & Deployment** (31 slides): the MERN data flow, an `authFetch()` utility with a global 401 handler, Vite `VITE_` environment variables, a Chart.js study-hours chart, deploying to Render and Vercel, production CORS and the post-deploy checklist, plus its syntax appendix and a 5-question quiz.
- **New: Node.js Lab 6** — wire a React frontend to the API: `authFetch`, the 401 handler (with an "Expire my token" button to test it), `AuthContext` + `localStorage`, `VITE_API_URL`, and a live react-chartjs-2 chart. It runs against a simulated Express API in the preview.
- **React Lecture 6:** slide references after slide 26 fixed, and the deck count corrected to 38 slides (React total 338).
- **Labs now cover every "Practice Exercises" slide:** JS Labs 1–4 gained each lecture's own practice set; React Lab 1 uses a named `UNIVERSITY` export from `CourseCard.jsx`; Node labs use `FRONTEND_URL` and `middleware/protect.js` as the slides do.
- **Preview runtime:** React labs can read `import.meta.env` from a `.env` file, use `localStorage` inside the sandbox, and draw Chart.js charts (`frontend/public/lab-vendor/chart.umd.min.js`).
- Course totals: 28 lectures, 28 labs, 400 questions; Node.js module = Lectures 23–28, 197 slides.

# Help Sheet, Midterm merged into the Revision Exam (9 Dec 2026)

- **"Cheat Sheet & Exam Traps" is now "Help Sheet & Exam Traps"** in every module.
- **The Midterm Exam is gone as a separate exam.** Its 30 questions (10 HTML5, 10 CSS3, 10 JavaScript) moved into the Revision Exam, and 10 new React and 10 new Node.js questions were added so every module has the same share: **80 questions, 16 per module**. Old `/revision/midterm` links open the Revision Exam; questions an admin had added to the Midterm now show in the Revision Exam; past Midterm attempts stay in My Progress.

# Panel edge buttons, home search, contact link (9 Dec 2026)

- **Labs:** the story panel has a « button on its edge and the preview panel a » button; each folds its panel against the side of the screen, leaving a slim rail that brings it back. (The Story/Preview buttons moved out of the toolbar; Full screen stays.)
- **Home page:** the "5 Study Modules + Revision & Exams (27 Full-Slide Decks & 27 Labs)" line is gone. The search is now a large centred box with **All / Lectures / Labs** filters and a module dropdown, and it lists matching lectures and labs as direct links (it also searches each lab's concepts, e.g. "useState").
- **Footer:** the email address is replaced by a **Contact me** link that opens the visitor's email app addressed to thfaraj@outlook.com.
- **Lab names:** female names in the labs were replaced with male names (Saad, Nasser, Majed, Rakan, Anas, Dr. Faisal).

# New lab environment, rewritten labs (9 Dec 2026)

- **One lab layout for the whole site.** Every lab now opens in a full-width workspace: the **story and steps on the left**, the **code editor in the middle** (CodeMirror with syntax highlighting, file tabs and Ctrl/⌘ + Enter to run), and the **live preview on the right**. The story and the preview can each be hidden from the toolbar to make room for code, the panels can be resized by dragging the bars between them, and **Full screen** hides the rest of the site. On phones the three panels become Story / Code / Preview tabs.
- **The lab list and the Appendix button sit at the top of the page** and no longer move; the sliding right-hand rail is gone from lab pages.
- **Story first, solution last.** Each lab starts with a short story, then a few short steps (hints, not answers). The detailed walkthrough, the "watch out" notes and the reference solution are behind **Show the solution & detailed walkthrough** at the end of the story panel, with **Load solution into the editor** and **Bring back my code**.
- **Everything runs live:**
  - HTML/CSS and DOM labs update the preview as you type; clicked links and submitted forms are reported in the Console tab instead of leaving the page.
  - JavaScript labs print to a real console (objects, Maps, tables, errors with line numbers).
  - **React labs now render live** — JSX is compiled in the browser and shown in the preview, with an address bar for React Router labs.
  - **Node.js labs now run** on an in-browser Node/Express simulator (CommonJS modules, dotenv, fs, http, Express routers and middleware, bcrypt, JWT, an in-memory Mongoose). A **Requests** panel sends requests to the learner's server, like Postman, with ready-made requests for each lab.
- **Rewritten labs:** the five Node labs are now one continuing project (the Campus Course Hub API, from a raw `http` server to Express, middleware, JWT auth and MongoDB). JS Labs 1–4 became complete mini-projects (registration desk receipt, grade report engine, results analytics, library desk). React Lab 1 is now a multi-file Vite-style project; React Lab 9 includes its AuthContext file.
- **Learner code is saved in the browser** per lab, so a refresh never loses work.
- **Where the content lives now:** each lab is a folder under `backend/data/curriculum/labs/<module>/<lab-id>/` with real `starter/` and `solution/` files; the story, steps and walkthrough are in `labs/<module>/index.js`.
- New files: `frontend/src/components/lab/*`, `frontend/src/lab/*`, `frontend/public/lab-vendor/*` (React, React Router and Babel for the React preview, served from the site itself). Removed: `PracticeLab.jsx`. The lab page code loads only when a lab is opened.

# Logo, link previews and dark mode by default (1 Dec 2026)

- **New logo:** a gold-framed browser window with a `</>` code symbol, in the site's dark-mode colours. It shows in browser tabs, bookmarks and phone home screens (`frontend/public/favicon.*`, `apple-touch-icon.png`, `icon-*.png`, `site.webmanifest`).
- **Link previews:** sharing the site shows a dark card with the logo, name and course topics (gold only in the logo) (`og-image.png`). The full image address is filled in at build time from the Firebase project in `.firebaserc`.
- **Dark mode is the default** for every visitor; the Light Mode button still works and is remembered.
- **Google button** shows the official Google "G" from Google's sign-in branding assets.

# Moved to Firebase (30 Nov 2026)

- **Hosting:** the site is published with `npm run deploy` to `https://<project>.web.app`; no server or tunnel to keep running.
- **Accounts:** Firebase Authentication replaces the Express JWT login. Student and Admin tabs work as before, **Forgot password?** was added, and learners can **Continue with Google** (Google accounts become student accounts; admins can also use Google on the Admin tab). Admins are made in the Firebase console (`users/{uid}.role = "admin"`). The shared demo student was removed.
- **Data:** notes, exam attempts and admin question edits are stored in Cloud Firestore, protected by `firestore.rules` (with tests in `tests/`).
- **Progress now follows the student:** lectures studied, labs done, quizzes passed and best exam scores are saved to the account, not just the browser. Guest progress is merged in at sign-up or login, and logging out clears the browser.
- **Course content** is still written in `backend/data/curriculum`; `frontend/scripts/export-course.cjs` builds it into the site.
- `src/api.js` keeps the same `apiRequest()` calls, so the pages barely changed. Files changed: `api.js`, `firebase.js` (new), `lib/questionStore.js` (new), `context/AuthContext.jsx`, `utils/progressStorage.js`, `pages/AuthPage.jsx`, `vite.config.js`, `package.json`.
- Added: `firebase.json`, `.firebaserc`, `firestore.rules`, `firestore.indexes.json`, root `package.json` scripts. Removed: `launch-local.sh`, `launch-cloudflare.sh`.

# Changes: slide validation fixes (26 Nov 2026)

## Display fixes (frontend)
- `RichSlideText.jsx`: bold, italic, parenthetical and quoted spans now format their contents,
  so `code` inside them renders as code instead of showing raw backticks (previously ~667 strings).
- A `*` next to `/` is no longer treated as italics, so `/* ... */` and `{/* comment */}` display correctly.
- The "Label:" lead-in style is skipped when the colon sits inside code (e.g. `position: fixed`).
- New `InlineCode` helper renders code in quiz questions/options/explanations, section headings
  and table headers (QuizBox, ExamPage, RevisionExamPage, LecturePage, CheatSheetPage).
- `frontend/dist` rebuilt.

## Content fixes (backend/data)
- JS Lecture 6: removed stray characters ("坐标" → "coordinate").
- Replaced raw LaTeX (`$O(N \times M)$`, `$O(1)$`, `$N$-column`) with plain text.
- Final exam fe-13: added the missing 4th option.
- JS slide counts now match the decks (38, 30, 30, 31, 31, 37 = 197; label and moduleLabels.js updated).
- HTML Lecture 2: removed unsupported statistics (60%+ page weight, 25–50% smaller).
- React Lecture 1 timeline: corrected dates (May 2013 open-source, Hooks released Feb 2019),
  noting what the slides say.

## Aligned with the slides
- rl1-q5 now uses the slide's command: `npx create-vite my-react-app --template react`.
- Removed the off-slide `useSearchParams` section from React Lecture 9 (plus summary, cheat sheet,
  appendix and final-exam mentions). Lab 9 now filters with a controlled `<select>` + `useState`.
- 36 questions that tested topics not in any deck were replaced with slide-based questions
  (hm-12, hm-16, hm-17, hm-20, mt-4, fe-1, fe-2, fe-3, fe-4, rv-html5-5, rv-html5-6, fe-8, fe-10,
  rv-css3-2, rv-css3-5, cm-12, jm-1, jm-12, mt-22, rv-javascript-2, rv-javascript-3, fe-22, fe-54,
  fe-56, fe-64, fe-66, fe-68, fe-69, nm-5, nm-7, nm-11, fe-40, fe-43, fe-71, fe-72, rv-nodejs-3).
- rl5-q4, fe-70 and nl13-q5 reworded to avoid untaught details (localeCompare, role="alert", rainbow tables).

## Fairer questions
- `questionStore.js` serves every question with its options in a fixed, seeded order, so the
  correct answer is spread evenly over A–D (was B 41% of the time). Grading uses the served
  answerIndex, so scores stay correct.
- Rewrote the wrong options for 170 questions so they are as detailed and plausible as the
  correct one, and shortened 158 over-explained correct answers (the reasoning stays in the
  explanation). Correct = longest option: 73% → 36% (close to the 25% chance level), and the
  correct answer is now clearly longer than every alternative in only 1 question (was 159).

## Documentation
- README and CODE_EXPLANATION updated (JS slide count 197, appendix 330 entries,
  balanced option order, InlineCode).
- Code Walkthrough PDF: sections A8 (question store), B4 (quizzes and exams) and B6 (rendering helpers)
  rebuilt from the current source so every excerpt and line number is correct; page numbers updated.
- Code Guide PDF: new chapter 11 "What changed in this version" (also listed in the contents).
