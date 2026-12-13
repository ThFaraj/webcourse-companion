// middleware/validateCourse.js — route-level validation, reused by any route that creates a course.

const validateCourse = (req, res, next) => {
  const { title, dept, credits } = req.body || {};
  const problems = [];

  if (!title || !String(title).trim()) problems.push('title is required');
  if (!dept || !String(dept).trim()) problems.push('dept is required');
  if (credits !== undefined) {
    const n = Number(credits);
    if (Number.isNaN(n) || n < 1 || n > 6) problems.push('credits must be a number from 1 to 6');
  }

  if (problems.length > 0) {
    // return = stop here; the route handler never runs
    return res.status(400).json({ error: 'Validation failed', details: problems });
  }
  next();
};

module.exports = validateCourse;
