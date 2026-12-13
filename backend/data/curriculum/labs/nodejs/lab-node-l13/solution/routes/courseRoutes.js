// routes/courseRoutes.js — public reads, logged-in writes, admin-only deletes
const express = require('express');
const protect = require('../middleware/protect');
const isAdmin = require('../middleware/isAdmin');

const router = express.Router();
let courses = [
  { id: 1, title: 'Web Application Development', dept: 'SWE', credits: 3, createdBy: 1 },
  { id: 2, title: 'Software Design and Architecture', dept: 'SWE', credits: 3, createdBy: 1 },
];
let nextId = 3;

// Public: anyone can read
router.get('/', (req, res) => {
  res.json({ count: courses.length, courses });
});

// Logged-in users only: protect runs first and fills req.user
router.post('/', protect, (req, res) => {
  const { title, dept, credits } = req.body;
  if (!title || !dept) return res.status(400).json({ error: 'title and dept are required' });
  const course = {
    id: nextId++,
    title: title.trim(),
    dept: dept.trim().toUpperCase(),
    credits: Number(credits) || 3,
    createdBy: req.user.id,
  };
  courses.push(course);
  res.status(201).json(course);
});

// Admins only: protect (401 if not logged in) THEN isAdmin (403 if not an admin)
router.delete('/:id', protect, isAdmin, (req, res) => {
  const id = Number(req.params.id);
  if (!courses.some((c) => c.id === id)) return res.status(404).json({ error: 'Course not found' });
  courses = courses.filter((c) => c.id !== id);
  res.json({ message: `Course ${id} deleted by ${req.user.name}` });
});

module.exports = router;
