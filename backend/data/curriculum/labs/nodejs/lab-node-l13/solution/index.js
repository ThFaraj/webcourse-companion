// index.js
require('dotenv').config();
const express = require('express');
const authRoutes = require('./routes/authRoutes');
const courseRoutes = require('./routes/courseRoutes');

const app = express();
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/courses', courseRoutes);

app.use((req, res) => res.status(404).json({ error: `Cannot ${req.method} ${req.originalUrl}` }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Auth API running on http://localhost:${PORT}`));
