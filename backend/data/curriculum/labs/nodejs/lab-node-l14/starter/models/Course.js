// models/Course.js
const mongoose = require('mongoose');

// TODO 3: describe a course document with built-in validators:
//   title   String, required (message 'Course title is required'), trim, minlength 3
//   dept    String, required, trim, uppercase
//   credits Number, default 3, min 1, max 6 (message 'Credits cannot exceed 6')
//   user    ObjectId reference to the User who created it:
//           { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
//   + { timestamps: true }
const courseSchema = new mongoose.Schema({
  title: String,
});

module.exports = mongoose.model('Course', courseSchema); // → "courses" collection
