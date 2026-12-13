// middleware/logger.js — Custom Request Logger Middleware (Node.js Lecture 12)
// Every Express middleware has the signature (req, res, next).
// Always call next() so the request moves on to the next handler!

function logger(req, res, next) {
  const time = new Date().toLocaleTimeString();
  console.log(`[${time}] ${req.method} ${req.originalUrl}`);
  next();
}

module.exports = logger;
