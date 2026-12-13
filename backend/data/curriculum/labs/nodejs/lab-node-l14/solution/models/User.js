// models/User.js
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    email: { type: String, required: [true, 'Email is required'], unique: true, lowercase: true, trim: true },
    password: {
      type: String,
      required: true,
      minlength: [8, 'Password must be at least 8 characters'],
      select: false, // hidden from queries unless you ask: .select('+password')
    },
    role: { type: String, enum: ['student', 'admin'], default: 'student' },
  },
  { timestamps: true } // adds createdAt and updatedAt automatically
);

// Runs before every .save() / .create(). `this` is the document being saved.
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next(); // don't re-hash an unchanged hash
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

module.exports = mongoose.model('User', userSchema); // → "users" collection
