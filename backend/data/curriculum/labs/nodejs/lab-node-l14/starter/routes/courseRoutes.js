// routes/courseRoutes.js — still using the in-memory array from Lecture 11.
// Data disappears every time the server restarts! Refactor every route to use the Course model.
const express = require('express');
const Course = require('../models/Course');
const protect = require('../middleware/protect');

const router = express.Router();
let courses = []; // TODO: delete this array once every route uses Course

// TODO 4: GET /api/courses?dept=swe
//   const filter = {}; if (req.query.dept) filter.dept = req.query.dept.toUpperCase();
//   const courses = await Course.find(filter).sort({ createdAt: -1 }).limit(10);
router.get('/', async (req, res, next) => {
  res.json({ count: courses.length, courses });
});

// TODO 5: GET /api/courses/:id  →  await Course.findById(req.params.id); 404 if null
router.get('/:id', async (req, res, next) => {
  const course = courses.find((c) => c._id === req.params.id);
  if (!course) return res.status(404).json({ error: 'Course not found' });
  res.json(course);
});

// TODO 6: POST /api/courses (protected)
//   const course = await Course.create({ title, dept, credits, user: req.user.id });
//   Let the schema validate — send any error to next(err).
router.post('/', protect, async (req, res, next) => {
  const course = { _id: String(Date.now()), ...req.body, user: req.user.id };
  courses.push(course);
  res.status(201).json(course);
});

// TODO 7: PUT /api/courses/:id (protected, owner only)
//   1. find it → 404 if missing   2. course.user.toString() !== req.user.id → 403
//   3. Course.findByIdAndUpdate(id, req.body, { new: true, runValidators: true })
router.put('/:id', protect, async (req, res, next) => {
  res.status(501).json({ error: 'Not implemented yet' });
});

// TODO 8: DELETE /api/courses/:id (protected, owner only) — same 404-then-403 checks, then findByIdAndDelete
router.delete('/:id', protect, async (req, res, next) => {
  res.status(501).json({ error: 'Not implemented yet' });
});

module.exports = router;
