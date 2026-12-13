// index.js — Express Server Entry Point (Node.js Lectures 10–14)
// Notice the exact 6-step middleware pipeline order taught in Lecture 12!

require('dotenv').config();
const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');

const { connectDB, isMongoConnected } = require('./config/db');
const { seedDemoData } = require('./data/dbAdapter');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const authRoutes = require('./routes/authRoutes');
const moduleRoutes = require('./routes/moduleRoutes');
const noteRoutes = require('./routes/noteRoutes');
const examRoutes = require('./routes/examRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// 1. CORS middleware — allows our React frontend (dev & preview ports) to call this API,
//    plus same-origin requests when this server also serves the built website (e.g. through a public tunnel)
app.use(
  cors((req, callback) => {
    const origin = req.header('Origin');
    const allowedClient = process.env.CLIENT_URL || 'http://localhost:5173';
    const isLocalDev = origin && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
    let isSameHost = false;
    try {
      const requestHost = req.headers['x-forwarded-host'] || req.headers.host;
      isSameHost = Boolean(origin) && new URL(origin).host === requestHost;
    } catch {
      isSameHost = false;
    }
    if (!origin || origin === allowedClient || isLocalDev || isSameHost) {
      return callback(null, { origin: true });
    }
    return callback(new Error('Origin not allowed by CORS'));
  })
);

// 2. JSON body parser — populates req.body for POST and PUT requests
app.use(express.json());

// 3. Custom request logger middleware
app.use(logger);

// 4. API Routes
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    storage: isMongoConnected() ? 'MongoDB (Mongoose)' : 'Local JSON Fallback',
  });
});

app.use('/api/modules', moduleRoutes);
app.use('/api/exam', examRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/notes', noteRoutes);
app.use('/api/admin', adminRoutes);

// 4b. Serve the built React website (frontend/dist) from this same server, so the whole app
//     works from ONE address — e.g. http://localhost:5000 or a public tunnel link.
//     Build it first with: npm run build:web
const WEB_DIST = path.join(__dirname, '..', 'frontend', 'dist');
if (fs.existsSync(path.join(WEB_DIST, 'index.html'))) {
  app.use(express.static(WEB_DIST));
  // Client-side routes (/modules/react, /revision/final, ...) all load index.html
  app.get(/^\/(?!api(\/|$)).*/, (req, res) => res.sendFile(path.join(WEB_DIST, 'index.html')));
}

// 5. 404 Not Found handler — catches any unknown route
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.originalUrl} not found.` });
});

// 6. Global Error Handler — 4 parameters (err, req, res, next)
app.use(errorHandler);

// Start the server only after connecting storage
async function startServer() {
  await connectDB();
  await seedDemoData();

  app.listen(PORT, () => {
    console.log(`[Server] WebCourse Companion API running at http://localhost:${PORT}`);
  });
}

startServer();
