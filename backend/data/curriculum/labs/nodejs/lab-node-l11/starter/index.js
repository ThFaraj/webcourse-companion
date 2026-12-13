// index.js — the entry point: create the app, plug in middleware and routers, start listening.
require('dotenv').config();
const express = require('express');
// TODO 7: require your router from './routes/courseRoutes'

const app = express();

// TODO 8: parse JSON request bodies with express.json() — without it, req.body is undefined!

app.get('/', (req, res) => {
  res.json({ message: 'Campus Course Hub API', try: 'GET /api/courses' });
});

// TODO 9: mount the router at '/api/courses'

// TODO 10: after every route, add a catch-all 404 that answers JSON:
//          { error: `Cannot ${req.method} ${req.originalUrl}` }

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
