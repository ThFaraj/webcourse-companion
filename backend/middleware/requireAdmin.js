// middleware/requireAdmin.js — Admin-Only Route Guard
// Runs after protect(). Re-checks the role in the database (not just the token),
// so an account that is no longer an admin loses access immediately.

const db = require('../data/dbAdapter');

async function requireAdmin(req, res, next) {
  try {
    const user = await db.findUserById(req.user.id);
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access only.' });
    }
    next();
  } catch (err) {
    next(err);
  }
}

module.exports = requireAdmin;
