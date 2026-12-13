// routes/authRoutes.js — Register, Login & Profile Endpoints (Node.js Lecture 13)

const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const db = require('../data/dbAdapter');
const protect = require('../middleware/protect');

const router = express.Router();

// Helper to create a signed JWT containing basic user info and role
function signToken(user) {
  return jwt.sign(
    { id: user.id, name: user.name, email: user.email, role: user.role || 'student' },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
}

// Safe user info sent to the client (never includes the password hash)
function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    studentId: user.studentId,
    role: user.role || 'student',
  };
}

// Shared credential check for both login endpoints
async function verifyCredentials(email, password) {
  const user = await db.findUserByEmail(email);
  if (!user) return null;
  const isMatch = await bcrypt.compare(password, user.password);
  return isMatch ? user : null;
}

// POST /api/auth/register — Create a new student account
router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password, studentId } = req.body;

    // Step 1: Validate required fields
    if (!name || !name.trim() || !email || !email.trim() || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
    }

    // Step 2: Check if email is already registered
    const existingUser = await db.findUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ error: 'An account with this email already exists.' });
    }

    // Step 3: Save user (password gets hashed automatically). Self-registration is always a student.
    const user = await db.createUser({ name, email, password, studentId, role: 'student' });

    // Step 4: Return signed JWT + safe user info (never send the password hash!)
    const token = signToken(user);
    res.status(201).json({ token, user: publicUser(user) });
  } catch (err) {
    // Mongoose duplicate key error code (Node.js Lecture 14)
    if (err.code === 11000) {
      return res.status(400).json({ error: 'An account with this email already exists.' });
    }
    next(err);
  }
});

// POST /api/auth/login — Authenticate an existing student
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    // Steps 1–2: Look up the account and compare the password with the stored bcrypt hash
    const user = await verifyCredentials(email, password);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    // Admin accounts must use the separate admin login
    if (user.role === 'admin') {
      return res.status(403).json({ error: 'This is an admin account. Please use the Admin login.' });
    }

    // Step 3: Sign and return a fresh JWT
    res.status(200).json({ token: signToken(user), user: publicUser(user) });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/admin/login — Authenticate an admin (separate from student login)
router.post('/admin/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const user = await verifyCredentials(email, password);
    if (!user || user.role !== 'admin') {
      // Same message for wrong password and non-admin accounts, so admin emails can't be probed
      return res.status(401).json({ error: 'Invalid admin email or password.' });
    }

    res.status(200).json({ token: signToken(user), user: publicUser(user) });
  } catch (err) {
    next(err);
  }
});

// GET /api/auth/me — Verify current token and return logged-in student profile
router.get('/me', protect, async (req, res, next) => {
  try {
    const user = await db.findUserById(req.user.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }
    res.json({ user: publicUser(user) });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
