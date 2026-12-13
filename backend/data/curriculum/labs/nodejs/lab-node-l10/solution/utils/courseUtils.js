// utils/courseUtils.js — a LOCAL CommonJS module (one of the three module categories).

function totalCredits(courses) {
  return courses.reduce((sum, course) => sum + course.credits, 0);
}

function findByCode(courses, code) {
  return courses.find((course) => course.code.toLowerCase() === String(code).toLowerCase());
}

// Export an object holding both functions. require('./utils/courseUtils') returns this object.
module.exports = { totalCredits, findByCode };
