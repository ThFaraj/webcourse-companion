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

  // TODO 1: NEVER store the plain password. Hash it first:
  //         const hashed = await bcrypt.hash(password, 10);   (10 = salt rounds)
  //         then save `hashed` instead of `password`.
  const user = {
    id: users.length + 1,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password: password,
    role: 'student', // never trust a role sent by the client
  };
  users.push(user);
  res.status(201).json({ message: 'Registered', userId: user.id });
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  // TODO 2: log the user in
  //   1. find the user by email (lower-cased)
  //   2. compare the password with bcrypt.compare(password, user.password)
  //   3. if the user is missing OR the password is wrong, answer the SAME 401
  //      { error: 'Invalid email or password' } (don't tell attackers which part was wrong)
  //   4. sign a token: jwt.sign({ id, name, role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE })
  //      (only safe, non-secret data goes in the payload — anyone can decode it!)
  //   5. answer 200 { message: 'Login successful', token }
  res.status(501).json({ error: 'Login is not implemented yet' });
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
