// routes/examRoutes.js — Revision & Exams API: Revision Exam, Final Exam & Score History (Lectures 11, 13 & 14)

const express = require('express');
const modulesData = require('../data/modulesData');
const { getExam } = require('../data/questionStore');
const db = require('../data/dbAdapter');
const protect = require('../middleware/protect');

const router = express.Router();

const EXAM_TYPES = ['revision', 'final'];

// GET /api/exam — Public endpoint returning the 80-question Final Exam (kept for backwards compatibility)
router.get('/', (req, res) => {
  res.status(200).json({ type: 'final', ...getExam('final') });
});

// GET /api/exam/results — Protected endpoint returning the student's saved exam attempts
router.get('/results', protect, async (req, res, next) => {
  try {
    const results = await db.getExamResultsByUser(req.user.id);
    res.status(200).json(results);
  } catch (err) {
    next(err);
  }
});

// POST /api/exam/results — Protected endpoint saving a completed Revision or Final Exam score
router.post('/results', protect, async (req, res, next) => {
  try {
    const { score, total, breakdown = {}, examType = 'final' } = req.body;

    if (typeof score !== 'number' || typeof total !== 'number' || total <= 0 || score < 0 || score > total) {
      return res.status(400).json({ error: 'Valid numeric score and total are required.' });
    }
    if (!EXAM_TYPES.includes(examType)) {
      return res.status(400).json({ error: 'examType must be "revision" or "final".' });
    }

    const percentage = Math.round((score / total) * 100);
    const saved = await db.saveExamResult({
      score,
      total,
      percentage,
      breakdown,
      examType,
      userId: req.user.id,
    });

    res.status(201).json(saved);
  } catch (err) {
    next(err);
  }
});

// Key points for the module-by-module Revision Exam: the first summary point of every lecture
function revisionModules() {
  return modulesData.map((mod) => ({
    slug: mod.slug,
    title: mod.title,
    shortLabel: mod.shortLabel,
    keyPoints: mod.lectures.map((lec) => ({
      lecture: `${lec.number}: ${lec.title}`,
      point: lec.summary[0],
    })),
  }));
}

// GET /api/exam/:type — Public endpoint returning the Revision Exam (80) or Final (80)
router.get('/:type', (req, res) => {
  const exam = getExam(req.params.type);
  if (!exam) {
    return res.status(404).json({ error: `Exam '${req.params.type}' not found.` });
  }
  const extra = req.params.type === 'revision' ? { modules: revisionModules() } : {};
  res.status(200).json({ type: req.params.type, ...exam, ...extra });
});

module.exports = router;
