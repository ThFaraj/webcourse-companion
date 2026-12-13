// middleware/errorHandler.js — turns Mongoose errors into clear HTTP answers (already done for you)
const errorHandler = (err, req, res, next) => {
  // Schema validator failed (required, min, max, enum, minlength...)
  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: 'Validation failed', details });
  }
  // A badly formed id, e.g. /api/courses/123 (ObjectIds are 24 hex characters)
  if (err.name === 'CastError') {
    return res.status(400).json({ error: `Invalid id: ${err.value}` });
  }
  // unique: true violated (e.g. an email that is already registered)
  if (err.code === 11000) {
    return res.status(400).json({ error: `${Object.keys(err.keyValue)[0]} already exists` });
  }
  console.error(err);
  res.status(err.statusCode || 500).json({ error: err.message || 'Server error' });
};

module.exports = errorHandler;
