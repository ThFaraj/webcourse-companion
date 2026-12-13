// routes/courseRoutes.js
const express = require('express');
const db = require('../data/db');
const validateCourse = require('../middleware/validateCourse');

const router = express.Router();

// GET /api/courses — try/catch + next(err): the pattern every async route needs
router.get('/', async (req, res, next) => {
  try {
    const courses = await db.findAll();
    res.json({ count: courses.length, courses, requestedAt: req.requestTime });
  } catch (err) {
    next(err); // hand the error to the global error handler
  }
});

// GET /api/courses/:id
router.get('/:id', async (req, res, next) => {
  try {
    const course = await db.findById(Number(req.params.id));
    if (!course) {
      const err = new Error(`Course ${req.params.id} not found`);
      err.statusCode = 404;
      return next(err);
    }
    res.json(course);
  } catch (err) {
    next(err); // database failures end up in errorHandler as a 500
  }
});

// POST /api/courses — validateCourse runs FIRST (route-level middleware), then the handler
router.post('/', validateCourse, async (req, res, next) => {
  try {
    const { title, dept, credits } = req.body;
    const course = await db.create({
      title: title.trim(),
      dept: dept.trim().toUpperCase(),
      credits: Number(credits) || 3,
    });
    res.status(201).json(course);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
