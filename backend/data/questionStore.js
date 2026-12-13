// data/questionStore.js — Admin Question Management Layer
// The built-in questions live in the curriculum files and are never modified.
// Admin changes are saved to data/question-edits.json and applied on top of them:
//   - "added":   new questions, each attached to a lecture quiz, a module's questions, or an exam
//   - "removed": ids of built-in questions an admin removed (can be restored later)
// The file is read with fs (not require) so editing it never restarts the dev server.

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const modulesData = require('./modulesData');
const finalExam = require('./curriculum/finalExam');
const revisionExam = require('./curriculum/revisionExam');

const EDITS_PATH = path.join(__dirname, 'question-edits.json');
const BASE_EXAMS = { revision: revisionExam, final: finalExam }; // the Midterm was merged into the Revision Exam
const EXAM_NAMES = { revision: 'Revision Exam', final: 'Final Exam' };
const MODULE_LABELS = Object.fromEntries(modulesData.map((m) => [m.slug, m.shortLabel]));

// ---------- Edits file ----------
function readEdits() {
  try {
    const parsed = JSON.parse(fs.readFileSync(EDITS_PATH, 'utf8'));
    return {
      added: Array.isArray(parsed.added) ? parsed.added : [],
      removed: Array.isArray(parsed.removed) ? parsed.removed : [],
    };
  } catch {
    return { added: [], removed: [] };
  }
}

function writeEdits(edits) {
  // Write to a temp file first, then rename, so a crash never leaves a half-written file
  const tmp = `${EDITS_PATH}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(edits, null, 2));
  fs.renameSync(tmp, EDITS_PATH);
}

// ---------- Balanced option order ----------
// In the source data the correct answer was option B far more often than A, C or D.
// Every question is served with its options in a fixed, seeded order (based on its id),
// so the correct answer lands evenly on A–D, stays in the same place on every visit,
// and answerIndex always points at the right option for grading.
function hashId(id) {
  let h = 2166136261;
  for (const ch of String(id)) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededRandom(seed) {
  let t = seed;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function arrangeOptions(q) {
  if (!Array.isArray(q.options) || q.options.length < 2) return q;
  const seed = hashId(q.id);
  const rand = seededRandom(seed);
  const correct = q.options[q.answerIndex];
  const distractors = q.options.filter((_, i) => i !== q.answerIndex);
  for (let i = distractors.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [distractors[i], distractors[j]] = [distractors[j], distractors[i]];
  }
  const target = seed % q.options.length;
  const options = [...distractors.slice(0, target), correct, ...distractors.slice(target)];
  return { ...q, options, answerIndex: target };
}

function publicQuestion(q) {
  const { id, question, options, answerIndex, explanation, moduleSlug, moduleLabel } = q;
  const out = { id, question, options, answerIndex, explanation };
  if (moduleSlug) Object.assign(out, { moduleSlug, moduleLabel });
  return out;
}

const sameTarget = (a, b) =>
  a.type === b.type &&
  (a.lectureId || '') === (b.lectureId || '') &&
  (a.slug || '') === (b.slug || '') &&
  (a.exam || '') === (b.exam || '');

// ---------- Views with edits applied (used by the public API) ----------
function getModules() {
  const { added, removed } = readEdits();
  const removedSet = new Set(removed);
  const extra = (target) => added.filter((q) => sameTarget(q.target, target)).map(publicQuestion);

  return modulesData.map((mod) => ({
    ...mod,
    lectures: mod.lectures.map((lec) => ({
      ...lec,
      quiz: [
        ...lec.quiz.filter((q) => !removedSet.has(q.id)),
        ...extra({ type: 'lecture', lectureId: lec.id }),
      ].map(arrangeOptions),
    })),
    moduleQuiz: [
      ...mod.moduleQuiz.filter((q) => !removedSet.has(q.id)),
      ...extra({ type: 'module', slug: mod.slug }),
    ].map(arrangeOptions),
  }));
}

function getExam(type) {
  const base = BASE_EXAMS[type];
  if (!base) return null;
  const { added, removed } = readEdits();
  const removedSet = new Set(removed);
  const questions = base.questions.filter((q) => !removedSet.has(q.id));

  // Insert each added question after the last question of the same module, keeping modules grouped
  for (const q of added.filter((a) => a.target.type === 'exam' && a.target.exam === type)) {
    const item = publicQuestion({
      ...q,
      moduleSlug: q.target.slug,
      moduleLabel: MODULE_LABELS[q.target.slug] || q.target.slug,
    });
    let idx = -1;
    questions.forEach((existing, i) => {
      if (existing.moduleSlug === item.moduleSlug) idx = i;
    });
    if (idx === -1) questions.push(item);
    else questions.splice(idx + 1, 0, item);
  }
  return { ...base, questions: questions.map(arrangeOptions) };
}

// ---------- Admin listing ----------
function locationLabel(target) {
  if (target.type === 'lecture') {
    for (const mod of modulesData) {
      const lec = mod.lectures.find((l) => l.id === target.lectureId);
      if (lec) return `${mod.shortLabel} · ${lec.number} Quiz`;
    }
    return `Lecture ${target.lectureId}`;
  }
  if (target.type === 'module') return `${MODULE_LABELS[target.slug] || target.slug} · Module Questions`;
  return `${EXAM_NAMES[target.exam]} · ${MODULE_LABELS[target.slug] || target.slug}`;
}

// Every built-in question with where it lives
function builtInQuestions() {
  const out = [];
  for (const mod of modulesData) {
    for (const lec of mod.lectures) {
      for (const q of lec.quiz) out.push({ ...q, target: { type: 'lecture', lectureId: lec.id, slug: mod.slug } });
    }
    for (const q of mod.moduleQuiz) out.push({ ...q, target: { type: 'module', slug: mod.slug } });
  }
  for (const [exam, data] of Object.entries(BASE_EXAMS)) {
    for (const q of data.questions) out.push({ ...q, target: { type: 'exam', exam, slug: q.moduleSlug } });
  }
  return out;
}

function toAdminItem(q, extra) {
  return {
    id: q.id,
    question: q.question,
    options: q.options,
    answerIndex: q.answerIndex,
    explanation: q.explanation,
    target: q.target,
    location: locationLabel(q.target),
    ...extra,
  };
}

function listForAdmin() {
  const { added, removed } = readEdits();
  const removedSet = new Set(removed);
  const builtIns = builtInQuestions();
  return {
    active: [
      ...builtIns.filter((q) => !removedSet.has(q.id)).map((q) => toAdminItem(q, { custom: false })),
      ...added.map((q) => toAdminItem(q, { custom: true, createdAt: q.createdAt })),
    ],
    removed: builtIns.filter((q) => removedSet.has(q.id)).map((q) => toAdminItem(q, { custom: false })),
  };
}

// ---------- Add / remove / restore ----------
const normalize = (text) => String(text || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

class QuestionError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function validateTarget(target) {
  if (!target || typeof target !== 'object') throw new QuestionError(400, 'Choose where the question goes.');
  if (target.type === 'lecture') {
    for (const mod of modulesData) {
      if (mod.lectures.some((l) => l.id === target.lectureId)) {
        return { type: 'lecture', lectureId: target.lectureId, slug: mod.slug };
      }
    }
    throw new QuestionError(400, 'Unknown lecture.');
  }
  if (target.type === 'module') {
    if (!MODULE_LABELS[target.slug]) throw new QuestionError(400, 'Unknown module.');
    return { type: 'module', slug: target.slug };
  }
  if (target.type === 'exam') {
    if (!BASE_EXAMS[target.exam]) throw new QuestionError(400, 'Unknown exam.');
    if (!MODULE_LABELS[target.slug]) throw new QuestionError(400, 'Choose which module the exam question belongs to.');
    return { type: 'exam', exam: target.exam, slug: target.slug };
  }
  throw new QuestionError(400, 'Choose where the question goes.');
}

function addQuestion(input, adminEmail) {
  const question = String(input.question || '').trim();
  const explanation = String(input.explanation || '').trim();
  const options = Array.isArray(input.options) ? input.options.map((o) => String(o || '').trim()) : [];
  const answerIndex = Number(input.answerIndex);
  const target = validateTarget(input.target);

  if (question.length < 10) throw new QuestionError(400, 'The question must be at least 10 characters long.');
  if (options.length < 2 || options.length > 6 || options.some((o) => !o)) {
    throw new QuestionError(400, 'Provide between 2 and 6 answer options, none of them empty.');
  }
  if (new Set(options.map(normalize)).size !== options.length) {
    throw new QuestionError(400, 'Two of the answer options are the same.');
  }
  if (!Number.isInteger(answerIndex) || answerIndex < 0 || answerIndex >= options.length) {
    throw new QuestionError(400, 'Mark which option is the correct answer.');
  }
  if (!explanation) throw new QuestionError(400, 'Add a short explanation of the correct answer.');

  // No duplicates anywhere on the site (built-in or added, including removed built-ins)
  const key = normalize(question);
  const all = [...builtInQuestions(), ...readEdits().added];
  const clash = all.find((q) => normalize(q.question) === key);
  if (clash) {
    throw new QuestionError(409, `This question already exists (${locationLabel(clash.target)}).`);
  }

  const edits = readEdits();
  const item = {
    id: `custom-${crypto.randomUUID().slice(0, 8)}`,
    target,
    question,
    options,
    answerIndex,
    explanation,
    createdAt: new Date().toISOString(),
    createdBy: adminEmail || '',
  };
  edits.added.push(item);
  writeEdits(edits);
  return toAdminItem(item, { custom: true, createdAt: item.createdAt });
}

function removeQuestion(id) {
  const edits = readEdits();
  const customIdx = edits.added.findIndex((q) => q.id === id);
  if (customIdx !== -1) {
    edits.added.splice(customIdx, 1);
    writeEdits(edits);
    return { id, permanent: true };
  }
  if (!builtInQuestions().some((q) => q.id === id)) throw new QuestionError(404, 'Question not found.');
  if (edits.removed.includes(id)) throw new QuestionError(404, 'That question is already removed.');
  edits.removed.push(id);
  writeEdits(edits);
  return { id, permanent: false };
}

function restoreQuestion(id) {
  const edits = readEdits();
  if (!edits.removed.includes(id)) throw new QuestionError(404, 'That question is not removed.');
  edits.removed = edits.removed.filter((r) => r !== id);
  writeEdits(edits);
  return { id };
}

module.exports = {
  getModules,
  getExam,
  listForAdmin,
  addQuestion,
  removeQuestion,
  restoreQuestion,
  QuestionError,
};
