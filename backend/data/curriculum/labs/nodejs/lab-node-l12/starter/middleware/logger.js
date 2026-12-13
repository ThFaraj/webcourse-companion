// middleware/logger.js — runs for EVERY request.
// Middleware signature: (req, res, next). It must either answer the request or call next().

const logger = (req, res, next) => {
  // TODO 1a: save the start time on the request object: req.requestTime = new Date().toISOString();
  //          (middleware can attach data to req for later middleware and routes to use)
  // TODO 1b: log the method and URL, e.g.  → GET /api/courses
  // TODO 1c (bonus): log the status code and duration when the response finishes:
  //          const start = Date.now();
  //          res.on('finish', () => console.log(`← ${res.statusCode} ${req.originalUrl} (${Date.now() - start} ms)`));
  next();
};

module.exports = logger;
