// routes/courseRoutes.js — every /api/courses endpoint lives in this "mini-app" router.
// Paths here are RELATIVE: '/' means /api/courses and '/:id' means /api/courses/:id,
// because index.js mounts this router at '/api/courses'.

const express = require('express');
const router = express.Router();

let courses = require('../data/courses');
let nextId = courses.length + 1;

// READ ALL — GET /api/courses   (worked example — already done for you)
router.get('/', (req, res) => {
  // TODO 2: support optional filters from the query string, e.g. ?dept=swe and ?minCredits=3
  //         (req.query values are always strings!)
  res.status(200).json({ count: courses.length, courses });
});

// TODO 3: READ ONE — GET /api/courses/:id
//   req.params.id is a STRING ("2") — convert it before comparing with c.id (a number).
//   200 with the course, or 404 { error: 'Course 99 not found' }

// TODO 4: CREATE — POST /api/courses
//   Read { title, dept, credits } from req.body. title and dept are required (400 if missing or blank).
//   Trim the text, upper-case dept, default credits to 3, give it id: nextId++ and push it.
//   Answer 201 Created with the new course.

// TODO 5: UPDATE — PUT /api/courses/:id   (404 if missing, 400 if title/dept missing, 200 with the update)

// TODO 6: DELETE — DELETE /api/courses/:id   (404 if missing, otherwise remove it and answer 200)

// TODO 1 (do this first!): export the router so index.js can mount it.
