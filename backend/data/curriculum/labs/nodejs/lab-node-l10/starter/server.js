// server.js — Campus Course Hub, version 0.1 (Lecture 10)
// Core modules + a local module + dotenv + non-blocking file I/O + a raw http server.

// TODO 2: load the .env file with dotenv BEFORE reading any process.env value.

const http = require('http'); // core module: ships with Node, no npm install needed
const fs = require('fs'); // core module
const path = require('path'); // core module
// TODO 3: import { totalCredits, findByCode } from your local module './utils/courseUtils'

const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || 'Unnamed App';

let courses = []; // filled in once the JSON file has been read

console.log('A. Starting', APP_NAME);

// TODO 4: read data/courses.json with the NON-blocking fs.readFile(filePath, 'utf8', callback)
//   - build the path with path.join(__dirname, 'data', 'courses.json')
//   - if (err): console.error the message, then stop the process with process.exit(1)
//   - otherwise: courses = JSON.parse(data) and log `D. Loaded ${courses.length} courses`

console.log('B. Still running — this line does not wait for the file!');

// TODO 5: create the server with http.createServer((req, res) => { ... }).
//   Route on req.method and req.url:
//     GET /                -> 200, Content-Type text/plain, body: `Welcome to ${APP_NAME}`
//     GET /courses         -> 200 JSON { count, totalCredits, courses }
//     GET /courses/WEB101  -> 200 JSON of that course, or 404 JSON { error: 'Course not found' }
//     anything else        -> 404 JSON { error: 'Route not found' }
//   Tip: res.writeHead(status, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(body));

// TODO 6: start listening on PORT and log `C. Server running at http://localhost:${PORT}`
