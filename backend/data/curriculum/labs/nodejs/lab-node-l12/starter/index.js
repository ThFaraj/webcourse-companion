// index.js — the middleware pipeline. ORDER MATTERS: Express runs middleware top to bottom.
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const courseRoutes = require('./routes/courseRoutes');

const app = express();

// The previous developer wired these up in the wrong order — every request now fails.
// TODO 5: put them in the correct 6-step order:
//   1. cors   2. express.json()   3. logger   4. routes   5. 404 catch-all   6. errorHandler (LAST)
// TODO 6: only allow the React app: cors({ origin: process.env.FRONTEND_URL })
app.use((req, res) => {
  res.status(404).json({ error: `Cannot ${req.method} ${req.originalUrl}` });
});
app.use(errorHandler);
app.use(express.json());
app.use('/api/courses', courseRoutes);
app.use(cors());
app.use(logger);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
