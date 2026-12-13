// utils/courseUtils.js — a LOCAL CommonJS module (one of the three module categories).
// The two helpers below already work... but nothing is exported, so other files cannot use them.

function totalCredits(courses) {
  return courses.reduce((sum, course) => sum + course.credits, 0);
}

function findByCode(courses, code) {
  return courses.find((course) => course.code.toLowerCase() === String(code).toLowerCase());
}

// TODO 1: export BOTH functions with module.exports so server.js can require() them.
