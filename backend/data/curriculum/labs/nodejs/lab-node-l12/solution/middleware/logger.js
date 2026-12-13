// middleware/logger.js — runs for EVERY request.
// Middleware signature: (req, res, next). It must either answer the request or call next().

const logger = (req, res, next) => {
  req.requestTime = new Date().toISOString(); // shared with later middleware & routes
  const start = Date.now();

  console.log(`→ ${req.method} ${req.originalUrl}`);
  res.on('finish', () => {
    console.log(`← ${res.statusCode} ${req.originalUrl} (${Date.now() - start} ms)`);
  });

  next(); // forgetting this leaves every request hanging!
};

module.exports = logger;
