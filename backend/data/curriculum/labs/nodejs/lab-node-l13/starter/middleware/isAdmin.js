// middleware/isAdmin.js — AUTHORIZATION guard (Lecture 13 challenge). Use it AFTER protect.

// isAdmin — AUTHORIZATION: "are you allowed?"  (fails with 403 Forbidden)
// Always used AFTER protect, so req.user already exists.
const isAdmin = (req, res, next) => {
  // TODO 4: if req.user.role !== 'admin' answer 403 { error: 'Admins only' }, otherwise next()
  next();
};

module.exports = isAdmin;
