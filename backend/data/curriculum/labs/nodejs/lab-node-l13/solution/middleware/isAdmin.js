// middleware/isAdmin.js — AUTHORIZATION guard (Lecture 13 challenge). Use it AFTER protect.

// isAdmin — AUTHORIZATION: "are you allowed?"  (fails with 403 Forbidden)
// Always used AFTER protect, so req.user already exists.
const isAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admins only' });
  }
  next();
};

module.exports = isAdmin;
