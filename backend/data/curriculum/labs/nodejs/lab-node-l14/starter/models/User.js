// models/User.js
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    email: { type: String, required: [true, 'Email is required'], unique: true, lowercase: true, trim: true },
    // TODO 2a: add  select: false  so normal queries never return the password hash
    password: { type: String, required: true, minlength: [8, 'Password must be at least 8 characters'] },
    role: { type: String, enum: ['student', 'admin'], default: 'student' },
  },
  { timestamps: true } // adds createdAt and updatedAt automatically
);

// TODO 2b: hash the password automatically before every save, with a pre('save') hook:
//   userSchema.pre('save', async function (next) {
//     if (!this.isModified('password')) return next();   // don't re-hash an unchanged hash
//     this.password = await bcrypt.hash(this.password, 10);
//     next();
//   });
//   Use a regular function, NOT an arrow function — `this` must be the document.

module.exports = mongoose.model('User', userSchema); // → "users" collection
