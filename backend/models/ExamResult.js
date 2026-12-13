// models/ExamResult.js — Mongoose Schema for Saved Revision, Midterm & Final Exam Attempts (Node.js Lecture 14)

const mongoose = require('mongoose');

const examResultSchema = new mongoose.Schema(
  {
    score: {
      type: Number,
      required: true,
      min: 0,
    },
    total: {
      type: Number,
      required: true,
      min: 1,
    },
    percentage: {
      type: Number,
      required: true,
    },
    breakdown: {
      type: Object,
      default: {},
    },
    examType: {
      type: String,
      enum: ['revision', 'midterm', 'final'],
      default: 'final',
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ExamResult', examResultSchema);
