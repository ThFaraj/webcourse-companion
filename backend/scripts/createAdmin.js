// scripts/createAdmin.js — Create (or reset) an admin account
// Usage: npm run create-admin -- <email> <password> ["Full Name"]
// Works with MongoDB (when MONGO_URI is set) and with the local JSON storage.

require('dotenv').config();
const mongoose = require('mongoose');
const { connectDB } = require('../config/db');
const db = require('../data/dbAdapter');

async function main() {
  const [email, password, name = 'WebCourse Admin'] = process.argv.slice(2);
  if (!email || !password) {
    console.error('Usage: npm run create-admin -- <email> <password> ["Full Name"]');
    process.exit(1);
  }
  if (password.length < 8) {
    console.error('Admin passwords must be at least 8 characters long.');
    process.exit(1);
  }

  await connectDB();
  const admin = await db.upsertAdmin({ name, email, password });
  console.log(`[Admin] Ready: ${admin.email} (${admin.name})`);
  await mongoose.disconnect().catch(() => {});
  process.exit(0);
}

main().catch((err) => {
  console.error('[Admin] Failed:', err.message);
  process.exit(1);
});
