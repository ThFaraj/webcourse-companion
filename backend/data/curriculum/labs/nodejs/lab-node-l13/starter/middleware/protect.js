// middleware/protect.js — AUTHENTICATION guard for protected routes (Lecture 13).
const jwt = require('jsonwebtoken');

// protect — AUTHENTICATION: "who are you?"  (fails with 401 Unauthorized)
const protect = (req, res, next) => {
  // TODO 3:
  //   1. read req.headers.authorization — it must look like "Bearer <token>", otherwise 401
  //   2. take the token part: authHeader.split(' ')[1]
  //   3. jwt.verify(token, process.env.JWT_SECRET) inside try/catch
  //      - success: put the decoded payload on req.user, then next()
  //      - failure (bad signature / expired): 401 { error: 'Invalid or expired token' }
  next(); // ⚠ right now EVERYONE gets through!
};

module.exports = protect;
