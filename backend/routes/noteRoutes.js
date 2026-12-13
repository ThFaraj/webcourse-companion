// routes/noteRoutes.js — Protected Study Notes CRUD API (Node.js Lectures 11, 13 & 14)
// Every route here is protected by JWT (protect middleware) and verifies note ownership.

const express = require('express');
const db = require('../data/dbAdapter');
const protect = require('../middleware/protect');

const router = express.Router();
const VALID_MODULES = ['html5', 'css3', 'javascript', 'react', 'nodejs'];

// Apply JWT guard to ALL routes in this router
router.use(protect);

// GET /api/notes — Read all notes belonging to the logged-in student
router.get('/', async (req, res, next) => {
  try {
    const moduleFilter = req.query.module || 'all';
    const notes = await db.getNotesByUser(req.user.id, moduleFilter);
    res.status(200).json(notes);
  } catch (err) {
    next(err);
  }
});

// POST /api/notes — Create a new study note
router.post('/', async (req, res, next) => {
  try {
    const { title, content, moduleSlug = 'html5', mastered = false } = req.body;

    if (!title || !title.trim() || !content || !content.trim()) {
      return res.status(400).json({ error: 'Both title and content are required.' });
    }
    if (!VALID_MODULES.includes(moduleSlug)) {
      return res.status(400).json({ error: 'Invalid module selected.' });
    }

    const newNote = await db.createNote({
      title,
      content,
      moduleSlug,
      mastered,
      userId: req.user.id, // Tie note to the authenticated student
    });

    res.status(201).json(newNote);
  } catch (err) {
    next(err);
  }
});

// PUT /api/notes/:id — Update an existing study note (with ownership check)
router.put('/:id', async (req, res, next) => {
  try {
    const note = await db.findNoteById(req.params.id);
    if (!note) {
      return res.status(404).json({ error: 'Note not found.' });
    }

    // Ownership check (Lecture 14): only the creator can modify this note
    if (note.userId !== req.user.id) {
      return res.status(403).json({ error: 'Forbidden: you can only edit your own notes.' });
    }

    const updates = {};
    if (req.body.title !== undefined) {
      if (typeof req.body.title !== 'string' || !req.body.title.trim()) {
        return res.status(400).json({ error: 'Note title cannot be empty.' });
      }
      updates.title = req.body.title.trim();
    }
    if (req.body.content !== undefined) {
      if (typeof req.body.content !== 'string' || !req.body.content.trim()) {
        return res.status(400).json({ error: 'Note content cannot be empty.' });
      }
      updates.content = req.body.content.trim();
    }
    if (req.body.moduleSlug !== undefined) {
      if (!VALID_MODULES.includes(req.body.moduleSlug)) {
        return res.status(400).json({ error: 'Invalid module selected.' });
      }
      updates.moduleSlug = req.body.moduleSlug;
    }
    if (typeof req.body.mastered === 'boolean') {
      updates.mastered = req.body.mastered;
    }

    const updated = await db.updateNote(req.params.id, updates);
    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/notes/:id — Delete a study note (with ownership check)
router.delete('/:id', async (req, res, next) => {
  try {
    const note = await db.findNoteById(req.params.id);
    if (!note) {
      return res.status(404).json({ error: 'Note not found.' });
    }

    // Ownership check (Lecture 14)
    if (note.userId !== req.user.id) {
      return res.status(403).json({ error: 'Forbidden: you can only delete your own notes.' });
    }

    await db.deleteNote(req.params.id);
    res.status(200).json({ message: 'Note deleted successfully.', id: req.params.id });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
