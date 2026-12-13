// routes/adminRoutes.js — Admin Question Management API
// Every route requires a valid JWT (protect) AND an admin account (requireAdmin).
//   GET    /api/admin/questions              — all active questions + removed built-ins
//   POST   /api/admin/questions              — add a question to a lecture quiz, module, or exam
//   DELETE /api/admin/questions/:id          — remove a question (built-ins can be restored)
//   POST   /api/admin/questions/:id/restore  — restore a removed built-in question

const express = require('express');
const protect = require('../middleware/protect');
const requireAdmin = require('../middleware/requireAdmin');
const store = require('../data/questionStore');

const router = express.Router();
router.use(protect, requireAdmin);

// Turn validation errors from the store into proper status codes
function handle(fn) {
  return (req, res, next) => {
    try {
      fn(req, res);
    } catch (err) {
      if (err instanceof store.QuestionError) {
        return res.status(err.status).json({ error: err.message });
      }
      next(err);
    }
  };
}

router.get('/questions', handle((req, res) => {
  res.status(200).json(store.listForAdmin());
}));

router.post('/questions', handle((req, res) => {
  const created = store.addQuestion(req.body, req.user.email);
  res.status(201).json(created);
}));

router.delete('/questions/:id', handle((req, res) => {
  res.status(200).json(store.removeQuestion(req.params.id));
}));

router.post('/questions/:id/restore', handle((req, res) => {
  res.status(200).json(store.restoreQuestion(req.params.id));
}));

module.exports = router;
