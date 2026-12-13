// src/lib/questionStore.js — Question views + admin question edits (runs in the browser)
// Browser version of backend/data/questionStore.js. The built-in questions come from course.json
// and are never modified. Admin changes live in ONE Firestore document (site/questionEdits):
//   - "added":   new questions, each attached to a lecture quiz, a module's questions, or an exam
//   - "removed": ids of built-in questions an admin removed (can be restored later)
// Every function here is pure: it takes the course data and the edits and returns a new view.

export const EXAM_TYPES = ['revision', 'final'];
const EXAM_NAMES = { revision: 'Revision Exam', final: 'Final Exam' };

export class QuestionError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function normalizeEdits(raw) {
  // The Midterm was merged into the Revision Exam: questions an admin once added to the
  // Midterm now appear in the Revision Exam, under the same module.
  const added = (Array.isArray(raw?.added) ? raw.added : []).map((q) =>
    q?.target?.type === 'exam' && q.target.exam === 'midterm' ? { ...q, target: { ...q.target, exam: 'revision' } } : q
  );
  return {
    added,
    removed: Array.isArray(raw?.removed) ? raw.removed : [],
  };
}

const moduleLabels = (course) => Object.fromEntries(course.modules.map((m) => [m.slug, m.shortLabel]));

// ---------- Balanced option order ----------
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

// ---------- Views with edits applied ----------
export function getModules(course, rawEdits) {
  const { added, removed } = normalizeEdits(rawEdits);
  const removedSet = new Set(removed);
  const extra = (target) => added.filter((q) => sameTarget(q.target, target)).map(publicQuestion);

  return course.modules.map((mod) => ({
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

export function getExam(course, rawEdits, type) {
  const base = course.exams[type];
  if (!base) return null;
  const labels = moduleLabels(course);
  const { added, removed } = normalizeEdits(rawEdits);
  const removedSet = new Set(removed);
  const questions = base.questions.filter((q) => !removedSet.has(q.id));

  // Insert each added question after the last question of the same module, keeping modules grouped
  for (const q of added.filter((a) => a.target.type === 'exam' && a.target.exam === type)) {
    const item = publicQuestion({
      ...q,
      moduleSlug: q.target.slug,
      moduleLabel: labels[q.target.slug] || q.target.slug,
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

// Key points for the module-by-module Revision Exam: the first summary point of every lecture
export function revisionModules(course) {
  return course.modules.map((mod) => ({
    slug: mod.slug,
    title: mod.title,
    shortLabel: mod.shortLabel,
    keyPoints: mod.lectures.map((lec) => ({
      lecture: `${lec.number}: ${lec.title}`,
      point: lec.summary[0],
    })),
  }));
}

// ---------- Admin listing ----------
function locationLabel(course, target) {
  const labels = moduleLabels(course);
  if (target.type === 'lecture') {
    for (const mod of course.modules) {
      const lec = mod.lectures.find((l) => l.id === target.lectureId);
      if (lec) return `${mod.shortLabel} · ${lec.number} Quiz`;
    }
    return `Lecture ${target.lectureId}`;
  }
  if (target.type === 'module') return `${labels[target.slug] || target.slug} · Module Questions`;
  return `${EXAM_NAMES[target.exam]} · ${labels[target.slug] || target.slug}`;
}

function builtInQuestions(course) {
  const out = [];
  for (const mod of course.modules) {
    for (const lec of mod.lectures) {
      for (const q of lec.quiz) out.push({ ...q, target: { type: 'lecture', lectureId: lec.id, slug: mod.slug } });
    }
    for (const q of mod.moduleQuiz) out.push({ ...q, target: { type: 'module', slug: mod.slug } });
  }
  for (const [exam, data] of Object.entries(course.exams)) {
    for (const q of data.questions) out.push({ ...q, target: { type: 'exam', exam, slug: q.moduleSlug } });
  }
  return out;
}

function toAdminItem(course, q, extra) {
  return {
    id: q.id,
    question: q.question,
    options: q.options,
    answerIndex: q.answerIndex,
    explanation: q.explanation,
    target: q.target,
    location: locationLabel(course, q.target),
    ...extra,
  };
}

export function listForAdmin(course, rawEdits) {
  const { added, removed } = normalizeEdits(rawEdits);
  const removedSet = new Set(removed);
  const builtIns = builtInQuestions(course);
  return {
    active: [
      ...builtIns.filter((q) => !removedSet.has(q.id)).map((q) => toAdminItem(course, q, { custom: false })),
      ...added.map((q) => toAdminItem(course, q, { custom: true, createdAt: q.createdAt })),
    ],
    removed: builtIns.filter((q) => removedSet.has(q.id)).map((q) => toAdminItem(course, q, { custom: false })),
  };
}

// ---------- Add / remove / restore (each returns the new edits + a result) ----------
const normalize = (text) => String(text || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

function validateTarget(course, target) {
  const labels = moduleLabels(course);
  if (!target || typeof target !== 'object') throw new QuestionError(400, 'Choose where the question goes.');
  if (target.type === 'lecture') {
    for (const mod of course.modules) {
      if (mod.lectures.some((l) => l.id === target.lectureId)) {
        return { type: 'lecture', lectureId: target.lectureId, slug: mod.slug };
      }
    }
    throw new QuestionError(400, 'Unknown lecture.');
  }
  if (target.type === 'module') {
    if (!labels[target.slug]) throw new QuestionError(400, 'Unknown module.');
    return { type: 'module', slug: target.slug };
  }
  if (target.type === 'exam') {
    if (!course.exams[target.exam]) throw new QuestionError(400, 'Unknown exam.');
    if (!labels[target.slug]) throw new QuestionError(400, 'Choose which module the exam question belongs to.');
    return { type: 'exam', exam: target.exam, slug: target.slug };
  }
  throw new QuestionError(400, 'Choose where the question goes.');
}

export function addQuestion(course, rawEdits, input, adminEmail) {
  const edits = normalizeEdits(rawEdits);
  const question = String(input.question || '').trim();
  const explanation = String(input.explanation || '').trim();
  const options = Array.isArray(input.options) ? input.options.map((o) => String(o || '').trim()) : [];
  const answerIndex = Number(input.answerIndex);
  const target = validateTarget(course, input.target);

  if (question.length < 10) throw new QuestionError(400, 'The question must be at least 10 characters long.');
  if (question.length > 2000 || explanation.length > 2000 || options.some((o) => o.length > 500)) {
    throw new QuestionError(400, 'That question is too long.');
  }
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
  const clash = [...builtInQuestions(course), ...edits.added].find((q) => normalize(q.question) === key);
  if (clash) {
    throw new QuestionError(409, `This question already exists (${locationLabel(course, clash.target)}).`);
  }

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
  return {
    edits: { ...edits, added: [...edits.added, item] },
    result: toAdminItem(course, item, { custom: true, createdAt: item.createdAt }),
  };
}

export function removeQuestion(course, rawEdits, id) {
  const edits = normalizeEdits(rawEdits);
  if (edits.added.some((q) => q.id === id)) {
    return { edits: { ...edits, added: edits.added.filter((q) => q.id !== id) }, result: { id, permanent: true } };
  }
  if (!builtInQuestions(course).some((q) => q.id === id)) throw new QuestionError(404, 'Question not found.');
  if (edits.removed.includes(id)) throw new QuestionError(404, 'That question is already removed.');
  return { edits: { ...edits, removed: [...edits.removed, id] }, result: { id, permanent: false } };
}

export function restoreQuestion(course, rawEdits, id) {
  const edits = normalizeEdits(rawEdits);
  if (!edits.removed.includes(id)) throw new QuestionError(404, 'That question is not removed.');
  return { edits: { ...edits, removed: edits.removed.filter((r) => r !== id) }, result: { id } };
}
