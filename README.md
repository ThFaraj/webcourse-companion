# WebCourse Companion

**🌐 Live site: [webcourse-companion.web.app](https://webcourse-companion.web.app)**

A free, interactive study website for learning **web application development** — from HTML and CSS
through JavaScript and React to Node.js. It holds a complete course of **5 modules, 28 slide-by-slide
lectures and 28 hands-on labs** that run in the browser, plus quizzes, revision and final exams,
personal study notes, progress tracking and an admin dashboard.

Built with **React 19 + React Router v6 (Vite)** and hosted on **Firebase**: Hosting for the website,
**Authentication** for student and admin accounts, and **Cloud Firestore** for notes, exam results,
progress, lab work and admin question edits. There is no server to keep running.

---

## Documentation

| File | What it is for |
|---|---|
| `README.md` | This overview |
| [`CHANGES.md`](CHANGES.md) | What changed in each version, newest first |

---

## Features

### Course content
| Module | Lectures | Slides | Labs |
|---|---|---|---|
| HTML5 | 1–3 | 95 | 3 |
| CSS3 | 4–7 | 134 | 4 |
| JavaScript | 8–13 | 197 | 6 |
| React | 14–22 | 338 | 9 |
| Node.js | 23–28 | 197 | 6 |

- **Lectures** cover every content slide, with slide references, code blocks, comparison tables and callouts.
- **Page Appendix** in every lecture: key takeaways, a one-line summary of each section (with its slide numbers),
  a syntax & functions reference (346 entries, each with the slide it is taught on and a link to the official
  documentation: MDN, react.dev, React Router v6, Express 4.x, Mongoose, Node.js, npm…), and jump links to each section.
- **Help Sheet & Exam Traps** for each module.
- **Home page search**: one search box with **All / Lectures / Labs** filters and a module drop-down; it lists
  matching lectures and labs as direct links (it also searches each lab's concepts, e.g. `useState`).

### Labs
- **One workspace for every lab:** the **story and steps** on the left, a **code editor** in the middle
  (syntax highlighting, file tabs, Ctrl/⌘ + Enter to run) and a **live preview** on the right. Panels can be
  resized, folded against the screen edge, or the whole lab shown **full screen**; on phones they become
  Story / Code / Preview tabs.
- **Everything runs in the browser:** HTML/CSS and DOM labs update as you type, JavaScript labs print to a real
  console, React labs compile JSX and render live (with an address bar for React Router), and Node.js/Express labs
  run on an in-browser Node simulator with a **Requests** panel for sending requests to your own server, like Postman.
- **Story first, solution last:** the detailed walkthrough and the reference solution sit behind a button at the end,
  with **Load solution into the editor** and **Bring back my code**.

### Questions & exams (400 questions, no duplicates)
Every question was checked against the slides of all 28 lectures and only tests what the slides teach.

| Where | Questions |
|---|---|
| End-of-lecture quizzes | 5 per lecture (140) |
| Module Questions | 20 per module (100) |
| Revision Exam — module by module with key-point recaps | 80 (16 per module) |
| Final Exam — focused on JavaScript, React & Node.js | 80 (HTML5 5 · CSS3 5 · JS 23 · React 24 · Node.js 23) |

- Exams show a per-module score breakdown; signed-in students get their attempts saved to their account.
- **Show all solutions** on the Final Exam, every Revision Exam module and the past paper reveals every answer
  and explanation at once.
- Options are served in a **balanced, fixed order** (shuffled with a seed taken from each question's id), so the
  correct answers are spread evenly over A–D and stay in the same place on every visit. Wrong options are written
  to be as detailed as the right one, so answer length gives nothing away.
- **A hidden past exam paper:** the Exams page keeps one more exam locked away behind a small
  pixel-art riddle game. The paper is encrypted when the site is built and only opens for whoever solves the riddle.
  The papers themselves are private and not part of this repository.

### Accounts & services
- **Two separate logins** (Student / Admin) from the **Login** button, with **Continue with Google** and
  **Forgot password?**
- **Students:** register (email verification is required for password accounts), protected **My Notes**
  (create, edit, mark mastered, delete — owner only) and a **My Progress** dashboard.
- **Synced everywhere:** progress, lab code, lab checklists and past-paper scores follow the student to any device.
  Guest work stays in the browser and is merged into the account at sign-up or sign-in.
- **Account settings** (`/account`, from "Hi, name · Account" in the navbar): see your details, manage encryption,
  and **Delete account**, which erases all of the student's data and their sign-in account.
- **Optional end-to-end encryption:** offered at registration (and at the first sign-in for Google and older
  accounts) and changeable at any time in Account settings. When it is on, the student's name, student ID, notes,
  exam attempts, progress, lab checklists, past-paper scores and lab code are encrypted in the browser
  (AES-GCM 256) with a key locked by their own passphrase and a one-time recovery code. Firestore — and the site
  owner — only ever see ciphertext. ⚠️ If both the passphrase and the recovery code are lost, the data cannot be
  recovered, and the site says so clearly before encryption is turned on.
- **Report this question** under every explanation; reports, crash reports and anonymous visit counts show on
  `/admin` under *Reports & Site Health*.
- **Admins:** `/admin` dashboard to **add, remove and restore questions** in any lecture quiz, module or exam.
  Duplicate questions are rejected automatically.
- **Privacy Policy** page: written and kept up to date, but **hidden for now**. Set `SHOW_PRIVACY_PAGE = true`
  in `frontend/src/config.js` to bring back the `/privacy` page and its links.
- **Contact me** link in the footer opens the visitor's email app.

### Design
- **Dark mode by default**, with a Light Mode switch that is remembered.
- Each module has its own colour theme, used on its home card and inside the module.
- A carved, burned-wood Arabic du'a card with gilded calligraphy in the home page banner.
- Site logo (a gold-framed browser window with a `</>` symbol) for browser tabs, bookmarks and phone home screens,
  and a link-preview card when the site is shared.
- Every page has its own browser-tab title, and a site-wide error screen ("Something went wrong — reload")
  replaces blank pages.

---

## Quick start

Requirements: **Node.js 22** (20 at least), npm, and **Java 21** for the local Firebase emulators.

```bash
npm run setup         # install everything (first time only)
npm run emulators     # Terminal 1 — local Firebase (Auth + Firestore)
npm run dev           # Terminal 2 — website on http://localhost:5173
npm test              # unit tests (encryption, visit counts)
npm run test:rules    # check the Firestore security rules
npm run test:e2e      # browser tests: sign-up, verification, encryption, reports, page titles
```

---

## Architecture

```text
Browser (React SPA)  ───────────────────────────────►  Firebase Authentication (accounts, sessions)
  pages call apiRequest('/notes', …)            ───►  Cloud Firestore (guarded by firestore.rules)
  src/api.js answers each path in the browser          users/{uid} · notes · examResults · progress/main · labs
  lib/cryptoVault.js encrypts first if the student      (normal documents, or { v, iv, ct } ciphertext
    turned encryption on                                 when encryption is on)
  course.json (lectures, labs, 400 questions,          site/questionEdits (admins write, everyone reads)
    encrypted past paper)                               questionReports · errorReports · stats (admins read)
Firebase Hosting serves the built site (frontend/dist) worldwide over HTTPS.
```

- `frontend/scripts/export-course.cjs` turns `backend/data/curriculum` into `frontend/src/data/course.json`
  before every build and dev start, so the curriculum files stay the single source of course content.
  It also encrypts the private past exam papers, when they are present.
- `frontend/src/lib/questionStore.js` gives every question its balanced option order and applies admin edits
  on top of the built-in questions.
- Progress (lectures studied, labs done, quizzes passed, best exam scores) is cached in `localStorage`
  and synced to the student's account.
- The original Node.js + Express + Mongoose API is kept in `backend/` as a code reference; the live site does not use it.

---

## Project structure

```text
.
├── README.md · CHANGES.md
├── package.json                 # root scripts: setup, emulators, dev, test, deploy…
├── firebase.json                # Hosting (security headers, caching), Firestore, emulators
├── firestore.rules              # who can read / write what (runs on Google's servers)
├── firestore.indexes.json
├── playwright.config.mjs
├── .github/workflows/ci.yml     # tests + build on every push and pull request
├── tests/
│   ├── firestore.rules.test.mjs # security-rules tests
│   └── e2e/encryption.spec.mjs  # end-to-end browser tests
├── backend/
│   ├── data/curriculum/         # ⭐ the course: html5, css3, javascript, react, nodejs, appendixData,
│   │   │                        #    revisionExam, finalExam (pastExams/ is private)
│   │   └── labs/<module>/<lab>/ # each lab's real starter/ and solution/ files
│   ├── data/modulesData.js      # assembles modules, slide counts and appendix
│   └── index.js, routes/, models/, middleware/, config/, scripts/   # old Express API (reference only)
└── frontend/
    ├── index.html               # single HTML page, link-preview tags
    ├── vite.config.js
    ├── public/                  # logo & icons, og-image.png, theme-init.js, lab-vendor/ (React, Babel, Chart.js)
    ├── scripts/export-course.cjs
    ├── tests/                   # unit tests (Vitest)
    └── src/
        ├── main.jsx · App.jsx · api.js · firebase.js · config.js
        ├── context/             # ThemeContext, AuthContext
        ├── components/          # Navbar, ModuleCard, QuizBox, CodeBlock, RichSlideText, AppendixDrawer,
        │                        # AccountGate, EncryptionNotices, ErrorBoundary, ReportQuestion, SolutionsBar,
        │                        # AdminInsights, ExamVault, PixelVault, ProtectedRoute, AdminRoute,
        │                        # lab/ (LabWorkspace, StoryPanel, CodeEditor, PreviewPane)
        ├── lab/                 # in-browser runtimes: console bridge, React host, Node/Express simulator
        ├── lib/                 # cryptoVault, account, questionStore, examVault, monitoring
        ├── pages/               # HomePage, ModuleLayout, LecturePage, LabsPage, CheatSheetPage, ModuleQuizPage,
        │                        # RevisionExamsPage, RevisionExamPage, ExamPage, PastExamPage, NotesPage,
        │                        # ProgressPage, AuthPage, AccountPage, AdminPage, PrivacyPage
        ├── utils/               # progressStorage, labStorage, moduleLabels, appendix, usePageTitle
        └── styles/main.css      # all styles, themes and dark mode
```

---

## Security at a glance
- Accounts and passwords are handled by **Firebase Authentication** (passwords never reach our code or database).
- Separate student and admin logins; admin rights come from the `role` field, which only the Firebase console can set to `admin`.
- **`firestore.rules`** (enforced on Google's servers): profiles, notes, exam attempts, progress and lab code are
  readable and writable by their owner only (not even admins); saving needs a verified email; exam attempts can't
  be edited; every write is validated; while a student's encryption is on, only encrypted `{ v, iv, ct }` documents
  are accepted; only admins can change questions or read reports. `npm run test:rules` checks all of this.
- **Optional end-to-end encryption** (see above): the key never leaves the student's device.
- **Firebase App Check** (reCAPTCHA) when `VITE_APPCHECK_SITE_KEY` is set.
- **Security headers** in `firebase.json`: Content-Security-Policy, `frame-ancestors 'none'` + `X-Frame-Options: DENY`
  (no clickjacking), HSTS, Permissions-Policy, COOP, nosniff.
- **CI** (`.github/workflows/ci.yml`): unit tests, a production build, rules tests and end-to-end browser tests on
  every push and pull request.
- Lab code runs in a sandboxed `iframe`; course text (including quiz questions and options) is rendered without `innerHTML`.

---

## License

- **Code:** [GNU General Public License, version 3](LICENSE).
- **Course material** (`backend/data/curriculum/`): not covered by that license; rights stay with their respective owners.
- **Bundled libraries** (`frontend/public/lab-vendor/`): their own MIT licenses.

Details are in [`NOTICE.md`](NOTICE.md).

---

Questions or feedback: [thfaraj@outlook.com](mailto:thfaraj@outlook.com)
