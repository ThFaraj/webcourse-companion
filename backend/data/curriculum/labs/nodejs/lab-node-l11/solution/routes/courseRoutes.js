// routes/courseRoutes.js — every /api/courses endpoint lives in this "mini-app" router.
// Paths here are RELATIVE: '/' means /api/courses and '/:id' means /api/courses/:id,
// because index.js mounts this router at '/api/courses'.

const express = require('express');
const router = express.Router();

let courses = require('../data/courses');
let nextId = courses.length + 1;

// READ ALL — GET /api/courses?dept=swe&minCredits=3
router.get('/', (req, res) => {
  const { dept, minCredits } = req.query; // optional filters, always strings
  let result = courses;

  if (dept) {
    result = result.filter((c) => c.dept.toLowerCase() === dept.toLowerCase());
  }
  if (minCredits) {
    result = result.filter((c) => c.credits >= Number(minCredits));
  }

  res.status(200).json({ count: result.length, courses: result });
});

// READ ONE — GET /api/courses/:id
router.get('/:id', (req, res) => {
  const id = Number(req.params.id); // "2" -> 2
  const course = courses.find((c) => c.id === id);

  if (!course) {
    return res.status(404).json({ error: `Course ${req.params.id} not found` });
  }
  res.status(200).json(course);
});

// CREATE — POST /api/courses
router.post('/', (req, res) => {
  const { title, dept, credits } = req.body;

  if (!title || !title.trim() || !dept || !dept.trim()) {
    return res.status(400).json({ error: 'title and dept are required' });
  }

  const course = {
    id: nextId++,
    title: title.trim(),
    dept: dept.trim().toUpperCase(),
    credits: Number(credits) || 3,
  };
  courses.push(course);
  res.status(201).json(course);
});

// UPDATE (replace) — PUT /api/courses/:id
router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = courses.findIndex((c) => c.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Course ${req.params.id} not found` });
  }

  const { title, dept, credits } = req.body;
  if (!title || !title.trim() || !dept || !dept.trim()) {
    return res.status(400).json({ error: 'title and dept are required' });
  }

  courses[index] = {
    id,
    title: title.trim(),
    dept: dept.trim().toUpperCase(),
    credits: Number(credits) || 3,
  };
  res.status(200).json(courses[index]);
});

// DELETE — DELETE /api/courses/:id
router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const course = courses.find((c) => c.id === id);

  if (!course) {
    return res.status(404).json({ error: `Course ${req.params.id} not found` });
  }

  courses = courses.filter((c) => c.id !== id); // a new array without that course
  res.status(200).json({ message: 'Course deleted', course });
});

module.exports = router;
