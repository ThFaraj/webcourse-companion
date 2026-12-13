// data/dbAdapter.js — Simple Storage Adapter (Mongoose + Offline JSON Fallback)
// When MONGO_URI is configured, operations use Mongoose models (User, StudyNote, ExamResult).
// When MONGO_URI is empty, operations save to a local JSON file (data/local-db.json)
// so the entire portal runs immediately offline without requiring cloud credentials.

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');

const { isMongoConnected } = require('../config/db');
const User = require('../models/User');
const StudyNote = require('../models/StudyNote');
const ExamResult = require('../models/ExamResult');

const LOCAL_DB_PATH = path.join(__dirname, 'local-db.json');

// ---------- Local JSON file helpers ----------
function readLocalDB() {
  if (!fs.existsSync(LOCAL_DB_PATH)) {
    const empty = { users: [], notes: [], examResults: [] };
    fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(empty, null, 2));
    return empty;
  }
  const parsed = JSON.parse(fs.readFileSync(LOCAL_DB_PATH, 'utf8'));
  if (!Array.isArray(parsed.examResults)) parsed.examResults = [];
  if (!Array.isArray(parsed.notes)) parsed.notes = [];
  if (!Array.isArray(parsed.users)) parsed.users = [];
  return parsed;
}

function writeLocalDB(data) {
  fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(data, null, 2));
}

// Create a ready-to-use demo student account on first run so presentations are effortless
async function seedDemoData() {
  const demoEmail = 'student@example.edu';
  const existing = await findUserByEmail(demoEmail);
  if (existing) return;

  const user = await createUser({
    name: 'Demo Student',
    email: demoEmail,
    studentId: '445100123',
    password: 'password123',
  });

  await createNote({
    title: 'Remember CSS Specificity Order',
    content: 'Inline (1000) > ID (100) > Class/Pseudo-class (10) > Element (1). Ties go to the last rule.',
    moduleSlug: 'css3',
    mastered: true,
    userId: user.id,
  });

  await createNote({
    title: 'JavaScript Array Pipeline (Lecture 3)',
    content: 'Chain .filter() to select matching items, .map() to transform them, and .reduce() to compute totals.',
    moduleSlug: 'javascript',
    mastered: true,
    userId: user.id,
  });

  await createNote({
    title: 'Express Middleware Order (Lecture 12)',
    content: 'Always register: 1) cors, 2) express.json, 3) custom middleware, 4) routes, 5) 404, 6) errorHandler.',
    moduleSlug: 'nodejs',
    mastered: false,
    userId: user.id,
  });

  console.log('[Seed] Created demo student (student@example.edu / password123) with 3 starter notes.');
}

// ---------- User Operations ----------
function formatUser(doc) {
  if (!doc) return null;
  return {
    id: String(doc._id || doc.id),
    name: doc.name,
    email: doc.email,
    studentId: doc.studentId || '',
    role: doc.role || 'student',
    password: doc.password,
  };
}

async function findUserByEmail(email) {
  const cleanEmail = email.toLowerCase().trim();
  if (isMongoConnected()) {
    const doc = await User.findOne({ email: cleanEmail });
    return formatUser(doc);
  }
  const db = readLocalDB();
  return formatUser(db.users.find((u) => u.email === cleanEmail));
}

async function findUserById(id) {
  if (isMongoConnected()) {
    const doc = await User.findById(id).catch(() => null);
    return formatUser(doc);
  }
  const db = readLocalDB();
  return formatUser(db.users.find((u) => u.id === id));
}

async function createUser({ name, email, studentId = '', password, role = 'student' }) {
  const cleanEmail = email.toLowerCase().trim();

  if (isMongoConnected()) {
    const doc = await User.create({
      name: name.trim(),
      email: cleanEmail,
      studentId: studentId.trim(),
      password,
      role,
    });
    return formatUser(doc);
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: cleanEmail,
    studentId: studentId.trim(),
    password: hashedPassword,
    role,
    createdAt: new Date().toISOString(),
  };

  const db = readLocalDB();
  db.users.push(newUser);
  writeLocalDB(db);
  return newUser;
}

// Create an admin account, or promote an existing account to admin with a new password
async function upsertAdmin({ name, email, password }) {
  const cleanEmail = email.toLowerCase().trim();

  if (isMongoConnected()) {
    let doc = await User.findOne({ email: cleanEmail });
    if (doc) {
      doc.name = name;
      doc.role = 'admin';
      doc.password = password; // re-hashed by the pre('save') hook
      await doc.save();
    } else {
      doc = await User.create({ name, email: cleanEmail, password, role: 'admin' });
    }
    return formatUser(doc);
  }

  const db = readLocalDB();
  const hashedPassword = await bcrypt.hash(password, 10);
  let user = db.users.find((u) => u.email === cleanEmail);
  if (user) {
    Object.assign(user, { name, role: 'admin', password: hashedPassword });
  } else {
    user = {
      id: crypto.randomUUID(),
      name,
      email: cleanEmail,
      studentId: '',
      password: hashedPassword,
      role: 'admin',
      createdAt: new Date().toISOString(),
    };
    db.users.push(user);
  }
  writeLocalDB(db);
  return formatUser(user);
}

// ---------- Study Note Operations (CRUD) ----------
function formatNote(doc) {
  if (!doc) return null;
  return {
    id: String(doc._id || doc.id),
    title: doc.title,
    content: doc.content,
    moduleSlug: doc.moduleSlug,
    mastered: Boolean(doc.mastered),
    userId: String(doc.userId),
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

async function getNotesByUser(userId, moduleSlug) {
  if (isMongoConnected()) {
    const filter = { userId };
    if (moduleSlug && moduleSlug !== 'all') filter.moduleSlug = moduleSlug;
    const docs = await StudyNote.find(filter).sort({ createdAt: -1 });
    return docs.map(formatNote);
  }

  const db = readLocalDB();
  return db.notes
    .filter(
      (n) =>
        n.userId === userId &&
        (!moduleSlug || moduleSlug === 'all' || n.moduleSlug === moduleSlug)
    )
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

async function findNoteById(id) {
  if (isMongoConnected()) {
    const doc = await StudyNote.findById(id).catch(() => null);
    return formatNote(doc);
  }
  const db = readLocalDB();
  return db.notes.find((n) => n.id === id) || null;
}

async function createNote({ title, content, moduleSlug, mastered = false, userId }) {
  if (isMongoConnected()) {
    const doc = await StudyNote.create({
      title: title.trim(),
      content: content.trim(),
      moduleSlug,
      mastered: Boolean(mastered),
      userId,
    });
    return formatNote(doc);
  }

  const now = new Date().toISOString();
  const newNote = {
    id: crypto.randomUUID(),
    title: title.trim(),
    content: content.trim(),
    moduleSlug,
    mastered: Boolean(mastered),
    userId,
    createdAt: now,
    updatedAt: now,
  };

  const db = readLocalDB();
  db.notes.push(newNote);
  writeLocalDB(db);
  return newNote;
}

async function updateNote(id, updates) {
  if (isMongoConnected()) {
    const doc = await StudyNote.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });
    return formatNote(doc);
  }

  const db = readLocalDB();
  const index = db.notes.findIndex((n) => n.id === id);
  if (index === -1) return null;

  db.notes[index] = {
    ...db.notes[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  writeLocalDB(db);
  return db.notes[index];
}

async function deleteNote(id) {
  if (isMongoConnected()) {
    await StudyNote.findByIdAndDelete(id);
    return true;
  }

  const db = readLocalDB();
  db.notes = db.notes.filter((n) => n.id !== id);
  writeLocalDB(db);
  return true;
}

// ---------- Midterm & Final Exam Result Operations ----------
function formatExamResult(doc) {
  return {
    id: String(doc._id || doc.id),
    score: doc.score,
    total: doc.total,
    percentage: doc.percentage,
    breakdown: doc.breakdown || {},
    examType: doc.examType || 'final',
    userId: String(doc.userId),
    createdAt: doc.createdAt,
  };
}

async function saveExamResult({ score, total, percentage, breakdown, examType = 'final', userId }) {
  if (isMongoConnected()) {
    const doc = await ExamResult.create({ score, total, percentage, breakdown, examType, userId });
    return formatExamResult(doc);
  }

  const entry = {
    id: crypto.randomUUID(),
    score,
    total,
    percentage,
    breakdown: breakdown || {},
    examType,
    userId,
    createdAt: new Date().toISOString(),
  };

  const db = readLocalDB();
  db.examResults.push(entry);
  writeLocalDB(db);
  return entry;
}

async function getExamResultsByUser(userId) {
  if (isMongoConnected()) {
    const docs = await ExamResult.find({ userId }).sort({ createdAt: -1 });
    return docs.map(formatExamResult);
  }

  const db = readLocalDB();
  return db.examResults
    .filter((r) => r.userId === userId)
    .map((r) => ({ ...r, examType: r.examType || 'final' }))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

module.exports = {
  seedDemoData,
  findUserByEmail,
  findUserById,
  createUser,
  upsertAdmin,
  getNotesByUser,
  findNoteById,
  createNote,
  updateNote,
  deleteNote,
  saveExamResult,
  getExamResultsByUser,
};
