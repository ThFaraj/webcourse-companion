// server.js — Campus Course Hub, version 0.1 (Lecture 10)
// Core modules + a local module + dotenv + non-blocking file I/O + a raw http server.

require('dotenv').config(); // copies the values from .env into process.env

const http = require('http');
const fs = require('fs');
const path = require('path');
const { totalCredits, findByCode } = require('./utils/courseUtils'); // destructured import

const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || 'Unnamed App';

let courses = [];

console.log('A. Starting', APP_NAME);

// Non-blocking I/O: Node hands the file read to the system and keeps going.
// The callback runs LATER, when the data is ready (error-first callback: (err, data)).
fs.readFile(path.join(__dirname, 'data', 'courses.json'), 'utf8', (err, data) => {
  if (err) {
    console.error('Could not read courses:', err.message);
    process.exit(1);
  }
  courses = JSON.parse(data);
  console.log(`D. Loaded ${courses.length} courses`);
});

console.log('B. Still running — this line does not wait for the file!');

function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);

  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    return res.end(`Welcome to ${APP_NAME}`);
  }

  if (req.method === 'GET' && req.url === '/courses') {
    return sendJson(res, 200, { count: courses.length, totalCredits: totalCredits(courses), courses });
  }

  if (req.method === 'GET' && req.url.startsWith('/courses/')) {
    const code = req.url.split('/')[2];
    const course = findByCode(courses, code);
    if (!course) return sendJson(res, 404, { error: 'Course not found' });
    return sendJson(res, 200, course);
  }

  sendJson(res, 404, { error: 'Route not found' });
});

server.listen(PORT, () => {
  console.log(`C. Server running at http://localhost:${PORT}`);
});
