// middleware/errorHandler.js — Global Error Handler (Node.js Lecture 12)
// Express recognizes an error handler by its 4 parameters: (err, req, res, next).
// Any route that calls next(err) jumps straight here.

function errorHandler(err, req, res, next) {
  console.error('[Error]', err.message);

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error: err.message || 'Internal Server Error',
  });
}

module.exports = errorHandler;
