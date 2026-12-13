// index.js
require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const courseRoutes = require('./routes/courseRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/courses', courseRoutes);
app.use((req, res) => res.status(404).json({ error: `Cannot ${req.method} ${req.originalUrl}` }));
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

// TODO 9: connect to the database FIRST, and only then start listening:
//   connectDB().then(() => app.listen(PORT, () => console.log(...)));
app.listen(PORT, () => console.log(`Course Hub API on http://localhost:${PORT}`));
