// scripts/export-course.cjs — Turns the course content into one static JSON file for the website.
//
// The lectures, labs, quizzes and exams are still written in backend/data/curriculum (the single
// source of truth). On Firebase there is no Express server, so before every build (and dev start)
// this script loads that content in Node and writes frontend/src/data/course.json, which the React
// app loads directly. Edit the curriculum files as before; the next build picks the changes up.

const fs = require('fs');
const path = require('path');

const DATA = path.join(__dirname, '..', '..', 'backend', 'data');
const OUT_DIR = path.join(__dirname, '..', 'src', 'data');
const OUT_FILE = path.join(OUT_DIR, 'course.json');

const modules = require(path.join(DATA, 'modulesData'));
const exams = {
  revision: require(path.join(DATA, 'curriculum', 'revisionExam')),
  final: require(path.join(DATA, 'curriculum', 'finalExam')),
};

// ---------- The Easter egg: past papers are locked behind a puzzle ----------
// Past exam papers are PRIVATE: they live in backend/data/curriculum/pastExams/, which is listed in
// .gitignore, so they are never published with the code. That folder holds:
//   - one <paper-id>.js file per paper (shown as written: original A–D order, no admin edits, no shuffling)
//   - vault-answer.txt — the puzzle's answer (the word spoken at the door in src/components/PixelVault.jsx)
// Each paper is ENCRYPTED here (AES-256-GCM) with a key made from that answer (PBKDF2). The website only
// ever contains the scrambled bytes, so the paper can't be read from the site's code — only someone who
// solves the puzzle (see src/components/ExamVault.jsx) can open it.
// Without the private folder (e.g. a fresh clone of the public repository) the site simply has no past papers.
// The browser side is src/lib/examVault.js; both sides must use the same settings below.
const crypto = require('crypto');
const PAST_DIR = path.join(DATA, 'curriculum', 'pastExams');
const VAULT_ITERATIONS = 150000;

function loadPastExams() {
  if (!fs.existsSync(PAST_DIR)) return { answer: '', papers: {} };
  const answerFile = path.join(PAST_DIR, 'vault-answer.txt');
  const answer = fs.existsSync(answerFile) ? fs.readFileSync(answerFile, 'utf8').trim().toLowerCase() : '';
  const papers = {};
  for (const file of fs.readdirSync(PAST_DIR)) {
    if (file.endsWith('.js')) papers[path.basename(file, '.js')] = require(path.join(PAST_DIR, file));
  }
  if (Object.keys(papers).length && !answer) {
    console.warn('[export-course] past papers found but no pastExams/vault-answer.txt — they are left out of the site');
    return { answer: '', papers: {} };
  }
  return { answer, papers };
}

const { answer: VAULT_ANSWER, papers: pastExams } = loadPastExams();

function lockPaper(paper) {
  const salt = crypto.randomBytes(16);
  const iv = crypto.randomBytes(12);
  const key = crypto.pbkdf2Sync(VAULT_ANSWER, salt, VAULT_ITERATIONS, 32, 'sha256');
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const body = Buffer.concat([cipher.update(JSON.stringify(paper), 'utf8'), cipher.final()]);
  // Web Crypto expects the 16-byte authentication tag at the END of the ciphertext
  const data = Buffer.concat([body, cipher.getAuthTag()]);
  return { salt: salt.toString('base64'), iv: iv.toString('base64'), iterations: VAULT_ITERATIONS, data: data.toString('base64') };
}

const lockedPastExams = Object.fromEntries(Object.entries(pastExams).map(([id, paper]) => [id, lockPaper(paper)]));

fs.mkdirSync(OUT_DIR, { recursive: true });
const json = JSON.stringify({ modules, exams, lockedPastExams });
fs.writeFileSync(OUT_FILE, json);

const questionCount =
  modules.reduce((sum, m) => sum + m.moduleQuiz.length + m.lectures.reduce((s, l) => s + l.quiz.length, 0), 0) +
  Object.values(exams).reduce((sum, e) => sum + e.questions.length, 0);
console.log(
  `[export-course] ${modules.length} modules, ${questionCount} questions -> src/data/course.json (${Math.round(json.length / 1024)} KB)`
);
