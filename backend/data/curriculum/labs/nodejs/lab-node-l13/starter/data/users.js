// data/users.js — in-memory users (MongoDB arrives in the next lab).
// One admin account is created when the server starts. Its password is stored as a bcrypt HASH.
const bcrypt = require('bcrypt');

const users = [
  {
    id: 1,
    name: 'Dr. Faisal',
    email: 'admin@example.edu',
    password: bcrypt.hashSync('Admin@2026', 10),
    role: 'admin',
  },
];

module.exports = users;
