// index.js — the middleware pipeline. ORDER MATTERS: Express runs middleware top to bottom.
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const courseRoutes = require('./routes/courseRoutes');

const app = express();

// 1. CORS — only our React app may call this API from a browser
app.use(cors({ origin: process.env.FRONTEND_URL }));
// 2. Body parser — fills req.body before any route reads it
app.use(express.json());
// 3. Logger — sees every request
app.use(logger);
// 4. Routes
app.use('/api/courses', courseRoutes);
// 5. 404 — only reached when no route answered
app.use((req, res) => {
  res.status(404).json({ error: `Cannot ${req.method} ${req.originalUrl}` });
});
// 6. Global error handler — ALWAYS last
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
