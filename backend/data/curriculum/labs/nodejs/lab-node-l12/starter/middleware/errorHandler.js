// middleware/errorHandler.js — ONE place that turns every error into a JSON response (DRY).

// TODO 3: Express recognises an error handler ONLY by its 4 parameters: (err, req, res, next).
// Replace the body so it:
//   - picks the status: err.statusCode || 500
//   - logs the error message on the server (console.error)
//   - answers JSON: { error: err.message } — and, only when process.env.NODE_ENV === 'development',
//     also include path: req.originalUrl
const errorHandler = (err, req, res, next) => {
  next(err); // placeholder: passes the error on to Express's built-in HTML error page
};

module.exports = errorHandler;
