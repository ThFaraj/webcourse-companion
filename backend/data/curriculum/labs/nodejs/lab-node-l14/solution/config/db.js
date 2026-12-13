// config/db.js — connect to MongoDB Atlas once, when the server starts.
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1); // fail fast: no database, no server
  }
};

module.exports = connectDB;
