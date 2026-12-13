// routes/courseRoutes.js — every route now reads and writes MongoDB through the Course model.
const express = require('express');
const Course = require('../models/Course');
const protect = require('../middleware/protect');

const router = express.Router();

// GET /api/courses?dept=swe — newest first, at most 10
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.dept) filter.dept = req.query.dept.trim().toUpperCase();
    const courses = await Course.find(filter).sort({ createdAt: -1 }).limit(10);
    res.json({ count: courses.length, courses });
  } catch (err) {
    next(err);
  }
});

// GET /api/courses/:id
router.get('/:id', async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id); // bad id format → CastError → 400
    if (!course) return res.status(404).json({ error: 'Course not found' });
    res.json(course);
  } catch (err) {
    next(err);
  }
});

// POST /api/courses — the owner is whoever is logged in
router.post('/', protect, async (req, res, next) => {
  try {
    const { title, dept, credits } = req.body;
    const course = await Course.create({ title, dept, credits, user: req.user.id });
    res.status(201).json(course);
  } catch (err) {
    next(err); // ValidationError → 400 in errorHandler
  }
});

// PUT /api/courses/:id — 404 first, then 403, then the validated update
router.put('/:id', protect, async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ error: 'Course not found' });
    if (course.user.toString() !== req.user.id) {
      return res.status(403).json({ error: 'You can only edit your own courses' });
    }
    const updated = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // return the document AFTER the update
      runValidators: true, // apply the schema rules to updates too
    });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/courses/:id — owner only
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ error: 'Course not found' });
    if (course.user.toString() !== req.user.id) {
      return res.status(403).json({ error: 'You can only delete your own courses' });
    }
    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: 'Course deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
