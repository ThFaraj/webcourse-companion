// middleware/errorHandler.js — ONE place that turns every error into a JSON response (DRY).

// 4 parameters = error-handling middleware. Express skips it for normal requests and
// jumps straight to it whenever someone calls next(err).
const errorHandler = (err, req, res, next) => {
  const status = err.statusCode || 500;
  console.error(`✖ ${status} ${err.message}`);

  const body = { error: err.message || 'Internal Server Error' };
  if (process.env.NODE_ENV === 'development') {
    body.path = req.originalUrl; // extra detail for developers only
  }
  res.status(status).json(body);
};

module.exports = errorHandler;
