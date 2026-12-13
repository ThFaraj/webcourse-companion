// middleware/validateCourse.js — route-level validation, reused by any route that creates a course.

const validateCourse = (req, res, next) => {
  // TODO 2: collect problems in an array:
  //   - title is required and cannot be only spaces
  //   - dept is required
  //   - credits, if sent, must be a number between 1 and 6
  // If there are problems:  return res.status(400).json({ error: 'Validation failed', details: problems });
  // Otherwise call next() so the route handler runs.
  next();
};

module.exports = validateCourse;
