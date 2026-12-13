// config/db.js — connect to MongoDB Atlas once, when the server starts.
const mongoose = require('mongoose');

const connectDB = async () => {
  // TODO 1: inside try/catch:
  //   - const conn = await mongoose.connect(process.env.MONGO_URI);
  //   - log `MongoDB connected: ${conn.connection.host}`
  //   - in catch: console.error the message and stop the server with process.exit(1)
  //     (a server without its database is useless — fail fast)
  console.log('connectDB() is not written yet');
};

module.exports = connectDB;
