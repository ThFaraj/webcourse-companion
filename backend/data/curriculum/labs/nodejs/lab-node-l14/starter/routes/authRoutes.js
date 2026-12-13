// routes/authRoutes.js — the JWT lab's routes, now saving users in MongoDB (already done for you)
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    // The pre('save') hook in models/User.js hashes the password for us
    const user = await User.create({ name, email, password });
    res.status(201).json({ message: 'Registered', userId: user._id });
  } catch (err) {
    next(err); // validation / duplicate email errors → errorHandler
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    // password has select: false, so we must ask for it explicitly here
    const user = await User.findOne({ email: String(email || '').toLowerCase() }).select('+password');
    const ok = user && (await bcrypt.compare(String(password || ''), user.password));
    if (!ok) return res.status(401).json({ error: 'Invalid email or password' });

    const token = jwt.sign({ id: user._id.toString(), name: user.name, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE || '1h',
    });
    res.json({ message: 'Login successful', token });
  } catch (err) {
    next(err);
  }
});

// LAB ONLY: see what is stored for users (notice which fields appear)
router.get('/users', async (req, res, next) => {
  try {
    res.json(await User.find());
  } catch (err) {
    next(err);
  }
});

module.exports = router;
