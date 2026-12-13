// models/StudyNote.js — Mongoose StudyNote Schema & Model (Node.js Lecture 14)
// Each note belongs to one student (userId) so we can enforce ownership checks.

const mongoose = require('mongoose');

const VALID_MODULES = ['html5', 'css3', 'javascript', 'react', 'nodejs'];

const studyNoteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Note title is required'],
      trim: true,
    },
    content: {
      type: String,
      required: [true, 'Note content is required'],
      trim: true,
    },
    moduleSlug: {
      type: String,
      enum: VALID_MODULES,
      default: 'html5',
    },
    mastered: {
      type: Boolean,
      default: false,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('StudyNote', studyNoteSchema);
