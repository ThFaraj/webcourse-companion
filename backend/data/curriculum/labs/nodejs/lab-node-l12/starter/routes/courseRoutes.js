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
// TODO 4: this async route has NO try/catch. In Express 4, an error thrown inside an async
// handler is NOT caught for you — the request just hangs. Try GET /api/courses/999 and see!
// Wrap the body in try/catch and pass errors on with next(err).
// For a missing course, create an error with a status code and pass it on too:
//   const err = new Error('Course not found'); err.statusCode = 404; return next(err);
router.get('/:id', async (req, res) => {
  const course = await db.findById(Number(req.params.id));
  if (!course) {
    const err = new Error(`Course ${req.params.id} not found`);
    err.statusCode = 404;
    throw err;
  }
  res.json(course);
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
