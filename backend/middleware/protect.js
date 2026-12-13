// middleware/protect.js — JWT Authentication Guard (Node.js Lecture 13)
// Checks the "Authorization: Bearer <token>" header on protected routes.

const jwt = require('jsonwebtoken');

function protect(req, res, next) {
  // Step 1: Read the Authorization header
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Access denied. Please log in first.' });
  }

  // Step 2: Extract the token after "Bearer "
  const token = authHeader.split(' ')[1];

  try {
    // Step 3: Verify the signature and decode the payload
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Step 4: Attach user info to req so route handlers know who made the request
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token. Please log in again.' });
  }
}

module.exports = protect;
