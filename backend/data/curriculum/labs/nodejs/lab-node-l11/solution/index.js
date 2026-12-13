// index.js — the entry point: create the app, plug in middleware and routers, start listening.
require('dotenv').config();
const express = require('express');
const courseRoutes = require('./routes/courseRoutes');

const app = express();

// Turn JSON request bodies into req.body (must come BEFORE the routes that read req.body)
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Campus Course Hub API', try: 'GET /api/courses' });
});

// '/api/courses' + '/:id' inside the router = '/api/courses/:id'
app.use('/api/courses', courseRoutes);

// Nothing above matched: answer with a JSON 404 instead of Express's default HTML page
app.use((req, res) => {
  res.status(404).json({ error: `Cannot ${req.method} ${req.originalUrl}` });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
