// config/db.js — Database Connection (Node.js Lecture 14: MongoDB & Mongoose)
// Connects to MongoDB Atlas when MONGO_URI is set in .env.
// If MONGO_URI is empty, the app automatically uses local JSON file storage
// so students can run and demonstrate the project offline without extra setup.

const mongoose = require('mongoose');

let mongoConnected = false;

async function connectDB() {
  const uri = process.env.MONGO_URI && process.env.MONGO_URI.trim();

  if (!uri) {
    console.log('[DB] No MONGO_URI found in .env — using local JSON storage (data/local-db.json).');
    mongoConnected = false;
    return false;
  }

  try {
    await mongoose.connect(uri);
    mongoConnected = true;
    console.log('[DB] Connected to MongoDB via Mongoose.');
    return true;
  } catch (err) {
    console.error('[DB] MongoDB connection failed:', err.message);
    console.log('[DB] Falling back to local JSON storage so the server can still run.');
    mongoConnected = false;
    return false;
  }
}

function isMongoConnected() {
  return mongoConnected;
}

module.exports = { connectDB, isMongoConnected };
