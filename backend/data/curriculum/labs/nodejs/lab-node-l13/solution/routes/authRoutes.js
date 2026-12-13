// routes/authRoutes.js — register, login and "who am I?"
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const users = require('../data/users');
const protect = require('../middleware/protect');

const router = express.Router();

// POST /api/auth/register
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'name, email and password are required' });
  }
  if (password.length < 8) {
    return res.status(400).json({ error: 'Password must be at least 8 characters' });
  }
  if (users.some((u) => u.email === email.toLowerCase())) {
    return res.status(400).json({ error: 'Email already registered' });
  }

  // One-way salted hash: even we can't turn it back into the password
  const hashed = await bcrypt.hash(password, 10);
  const user = {
    id: users.length + 1,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password: hashed,
    role: 'student', // never trust a role sent by the client
  };
  users.push(user);
  res.status(201).json({ message: 'Registered', userId: user.id });
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === String(email || '').toLowerCase());

  // Same message for "no such user" and "wrong password" (prevents user enumeration)
  const ok = user && (await bcrypt.compare(String(password || ''), user.password));
  if (!ok) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  // The payload is only Base64-encoded, not encrypted: never put the password in it
  const token = jwt.sign(
    { id: user.id, name: user.name, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE || '1h' }
  );
  res.status(200).json({ message: 'Login successful', token });
});

// GET /api/auth/me — protected: only works with a valid token
router.get('/me', protect, (req, res) => {
  res.json({ user: req.user });
});

// GET /api/auth/users — LAB ONLY: shows what is stored, so you can see the passwords
router.get('/users', (req, res) => {
  res.json(users.map((u) => ({ id: u.id, email: u.email, role: u.role, storedPassword: u.password })));
});

module.exports = router;
