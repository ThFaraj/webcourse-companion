// middleware/protect.js — AUTHENTICATION guard for protected routes (Lecture 13).
const jwt = require('jsonwebtoken');

// protect — AUTHENTICATION: "who are you?"  (fails with 401 Unauthorized)
const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token, access denied' });
  }

  const token = authHeader.split(' ')[1];
  try {
    // verify() checks the signature AND the expiry; it throws if either is bad
    req.user = jwt.verify(token, process.env.JWT_SECRET); // { id, name, role, iat, exp }
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
};

module.exports = protect;
