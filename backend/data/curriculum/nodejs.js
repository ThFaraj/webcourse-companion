// backend/data/curriculum/nodejs.js — Complete Full-Slide Node.js, Express, JWT & Mongoose Module (All 5 Decks / 166 Slides + 5 Dedicated Labs)

module.exports = {
  slug: 'nodejs',
  title: 'Node.js, Express, JWT & Mongoose',
  shortLabel: 'Node.js',
  accent: '#0c6b37',
  lecturesLabel: 'Lectures 23–28 (All 6 Decks · 197 Slides)',
  summary:
    'Master every slide of the backend stack: Node.js V8 runtime, non-blocking Event Loop, CommonJS modules, npm & dotenv, Express REST CRUD & Router, the 6-step middleware/CORS/error pipeline, stateless bcrypt + JWT authentication, persistent MongoDB Atlas + Mongoose schemas, hooks, and ownership checks, and full-stack integration (authFetch, Vite env variables, Chart.js) with deployment to Render & Vercel.',
  // Short bullet points shown on the home-page module card
  highlights: [
    'Node.js runtime, event loop, CommonJS modules & npm',
    'Express REST APIs, routers & the middleware pipeline',
    'Password hashing with bcrypt & JWT authentication',
    'MongoDB Atlas with Mongoose models & ownership checks',
    'Full-stack integration & deployment to Render + Vercel',
  ],
  lectures: [
    // =========================================================================
    // LECTURE 10 — NodeJS_L10_NodeNpm.pdf (37 Slides)
    // =========================================================================
    {
      id: 'node-l10',
      labId: 'lab-node-l10',
      number: 'Lecture 10',
      totalSlides: 37,
      title: 'Node.js, npm & Asynchronous JavaScript',
      subtitle:
        'Browser JS vs Node.js, Event Loop & non-blocking I/O, CommonJS modules, npm init/install/scripts, nodemon, dotenv (.env), and professional backend folder architecture',
      sections: [
        {
          slideRef: 'Slides 1–5',
          heading: '1. What is Node.js? Server-Side V8 Runtime & Core Use Cases',
          body: '**Node.js** is a free, open-source, cross-platform **JavaScript runtime** built on Google Chrome’s **V8 JavaScript engine**. It executes JavaScript *outside* the web browser on Windows, macOS, and Linux — unlocking full operating-system file access and scalable network servers using the exact same language as React.',
          code: `// hello.js — execute from terminal with: node hello.js
console.log('Hello from Node.js!');

// 1. Access the OS file system directly (impossible in sandboxed Browser JS!)
const fs = require('fs');
fs.readFile('notes.txt', 'utf8', (err, data) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log('File contents:', data);
});

// 2. Create a minimal HTTP server listening on port 3000
const http = require('http');
http.createServer((req, res) => {
  res.end('Hello World!');
}).listen(3000);

console.log('Server on port 3000');
// Terminal output order:
// Hello from Node.js! -> Server on port 3000 -> File contents: My notes`,
          bullets: [
            '**REST APIs & microservices:** lightweight JSON backends handling thousands of concurrent connections.',
            '**Real-time applications:** chat apps, live dashboards, and collaborative tools via WebSockets.',
            '**Data streaming & CLI tools:** media/file streams, build bundlers, linters, and developer scripts.',
            '**Lecture 10 outcomes:** contrast Browser vs. Node environments, trace the **Event Loop**, author **CommonJS** modules, manage packages/scripts with `npm` & `nodemon`, secure secrets with `dotenv`, and structure production Express folders.',
          ],
        },
        {
          slideRef: 'Slides 6–7',
          heading: '2. Browser JavaScript vs. Node.js — Same Language, Different Superpowers',
          body: 'Both browsers and Node.js run standard ECMAScript syntax, loops, promises, and closures — what changes is the **host runtime environment** and its built-in APIs. Node.js trades client UI APIs (`window`, `document`) for server capabilities (`fs`, `http`, `process.env`).',
          code: `// ---------------- BROWSER JAVASCRIPT ----------------
window.myVar = 42;
document.getElementById('btn').addEventListener('click', () => {
  alert('Clicked!');
});
fetch('/api/data')
  .then((res) => res.json())
  .then((data) => console.log(data));
// fs.readFile('...') -> ReferenceError (sandboxed, NO OS file access!)

// --------------------- NODE.JS ----------------------
global.myVar = 42;
// document.getElementById('btn') -> ReferenceError: document is not defined!
const fs = require('fs');
fs.readFile('data.txt', 'utf8', (err, data) => console.log(data));

const http = require('http');
http.createServer((req, res) => res.end('Hello from Node!')).listen(8080);`,
          table: {
            columns: ['Feature', 'Browser JavaScript', 'Node.js Runtime'],
            rows: [
              ['**Where it runs**', 'Inside the user’s web browser', 'Directly on the server / OS'],
              ['**DOM access**', '**Yes** (`document`, `window`, events)', '**No DOM** (`document` throws `ReferenceError`)'],
              ['**File system**', '**No** *(security-sandboxed)*', '**Yes** (`fs` built-in module)'],
              ['**Network access**', '`fetch()`, `XMLHttpRequest`, `WebSocket`', '`http`, `https`, `net` server & client modules'],
              ['**Module system**', 'ES Modules (`import` / `export`)', '**CommonJS** (`require` / `module.exports`) or ESM'],
              ['**Environment vars**', 'No direct OS env access', '**Yes** (`process.env`)'],
              ['**Package manager**', 'CDN links / frontend bundlers (Vite)', '`npm` / `yarn` / `pnpm`'],
              ['**Global object**', '`window` *(or `globalThis`)*', '`global` *(or `globalThis`)*'],
              ['**Primary use case**', 'UI rendering & client interactivity', 'REST APIs, servers, DB access, CLI tools'],
            ],
          },
          callout: {
            type: 'insight',
            title: 'Same Language, Different Superpowers',
            text: 'JavaScript syntax is identical across your React frontend and Node.js backend — Node.js simply swaps browser DOM/window APIs for OS file, process, and raw TCP/HTTP server APIs.',
          },
        },
        {
          slideRef: 'Slides 9–10',
          heading: '3. Blocking vs. Non-Blocking I/O & The Single-Threaded Event Loop',
          body: 'Traditional multi-threaded blocking servers stall an entire worker while waiting for slow database or disk I/O. **Node.js** uses a **single JavaScript thread** powered by the **Event Loop**, delegating slow I/O to OS kernel/worker APIs and firing callbacks only when results are ready.',
          code: `const fs = require('fs');

console.log('Before file read');

fs.readFile('myfile.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log('File contents:', data);
});

console.log('After file read');

// Exact Console Output Order:
// 1. Before file read
// 2. After file read        <-- prints BEFORE file contents!
// 3. File contents: Hello World`,
          table: {
            columns: ['Server Model', 'Two 3-Second DB Requests', 'Total Wall-Clock Time & Behavior'],
            rows: [
              [
                '**Blocking (Sequential)**',
                'Request 1 waits 3s for DB → sends Response 1 → Request 2 starts & waits 3s',
                '**6 seconds total** — thread sits idle waiting on slow I/O.',
              ],
              [
                '**Non-Blocking (Node.js)**',
                'Request 1 delegates DB call → Request 2 *immediately* delegates DB call → both callbacks fire when ready',
                '**~3 seconds total** — concurrent I/O on a single main thread!',
              ],
            ],
          },
          bullets: [
            '**1. Call Stack:** executes synchronous JavaScript frames top-to-bottom.',
            '**2. Node APIs:** receive delegated async operations (`fs`, timers, network/DB sockets) off the main thread.',
            '**3. Callback Queue:** holds completed task callbacks waiting their turn.',
            '**4. Event Loop:** continuously checks *"Is the Call Stack empty?"* — only when the stack is completely empty does it push the next queued callback onto the stack.',
          ],
        },
        {
          slideRef: 'Slide 11',
          heading: '4. Synchronous vs. Asynchronous File I/O Side-by-Side',
          body: 'Node’s `fs` module exposes both `*Sync` (blocking) and callback/promise (non-blocking) methods. Inside an Express server, **synchronous I/O freezes every user request** until the disk finishes reading.',
          code: `const fs = require('fs');

// ❌ SYNCHRONOUS (BLOCKING) — freezes the entire main thread!
const data = fs.readFileSync('courses.txt', 'utf8');
console.log(data);
console.log('This waits...');
// Output order: [file contents] -> This waits...

// ✅ ASYNCHRONOUS (NON-BLOCKING) — main thread stays responsive!
fs.readFile('courses.txt', 'utf8', (err, content) => {
  if (err) throw err;
  console.log(content);
});
console.log('Free to do other work!');
// Output order: Free to do other work! -> [file contents]`,
          callout: {
            type: 'warning',
            title: 'Never Block the Event Loop Inside Routes',
            text: 'Calling fs.readFileSync(), bcrypt.hashSync(), or heavy CPU loops inside an HTTP route blocks ALL other connected users because Node.js shares a single JS call stack across every request.',
          },
        },
        {
          slideRef: 'Slide 13',
          heading: '5. CommonJS Modules Overview & The Three Module Categories',
          body: 'In Node.js, **every `.js` file is its own isolated module** with private top-level scope. Nothing inside a file is visible outside unless explicitly exported, and `require()` loads modules across **three distinct categories**.',
          code: `// 1. Built-in Node.js core modules (bundled with Node — NO npm install needed)
const http = require('http');
const fs   = require('fs');
const path = require('path');
const os   = require('os');

// 2. Your own local project files (MUST start with ./ or ../ relative path!)
const math     = require('./math');
const userCtrl = require('./controllers/users');

// 3. Third-party packages installed from npm into node_modules/
const express  = require('express');
const mongoose = require('mongoose');
const dotenv   = require('dotenv');`,
          bullets: [
            'Exam Trap: Omitting `./` on a local file (`require("math")` instead of `require("./math")`) makes Node search `node_modules/` and built-ins instead of your folder, throwing `Cannot find module`!',
          ],
        },
        {
          slideRef: 'Slides 14–15',
          heading: '6. Exporting with module.exports & Importing with require()',
          body: 'Assign an object, function, or class to `module.exports` to expose functionality, and load it elsewhere with `require()`. Node **caches** every module on its first `require()` call.',
          code: `// ---- math.js (export multiple named functions via an object) ----
function add(a, b)      { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
module.exports = { add, subtract, multiply };

// ---- greet.js (keep PREFIX private, export public methods) ----
const PREFIX = 'Hello';
module.exports = {
  greet: (name) => \`\${PREFIX}, \${name}!\`,
  farewell: (name) => \`Goodbye, \${name}.\`,
};

// ---- UserModel.js (export a single class directly) ----
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }
  toString() { return \`\${this.name} <\${this.email}>\`; }
}
module.exports = User;

// ---- app.js (consuming all module shapes + built-in os) ----
const { add, subtract } = require('./math');       // destructured import
const math = require('./math');                    // whole object (cached!)
const { greet, farewell } = require('./greet');
const User = require('./UserModel');
const os = require('os');

console.log(add(5, 3), subtract(10, 4), math.multiply(3, 4)); // 8 6 12
console.log(greet('Ahmed'), farewell('Sara'));
console.log(new User('Khalid', 'k@example.edu').toString());
console.log('OS:', os.platform(), os.cpus().length);`,
          table: {
            columns: ['require() Argument', 'Resolution Target', 'Example'],
            rows: [
              ["`'./math'`", 'File in the **same folder** (`.js` extension optional)', '`./math.js`'],
              ["`'../lib'`", 'File/folder in the **parent directory**', '`../lib/index.js` or `../lib.js`'],
              ["`'express'`", 'Installed third-party **npm package** in `node_modules/`', '`node_modules/express`'],
              ["`'fs'` / `'os'`", '**Built-in** core Node.js module', 'Compiled directly into Node binary'],
            ],
          },
          callout: {
            type: 'insight',
            title: 'Singleton Module Caching',
            text: 'require() executes a module file ONCE on first load and caches its module.exports object in memory — subsequent require("./math") calls across 20 files receive the exact same cached instance.',
          },
        },
        {
          slideRef: 'Slide 16',
          heading: '7. CommonJS (CJS) vs. ES Modules (ESM)',
          body: 'JavaScript has two official module standards. In this course, our **Express backend uses CommonJS** (`require` / `module.exports`), while our **React frontend uses ES Modules** (`import` / `export`).',
          code: `// CommonJS (Node/Express Backend — default for .js)
const express = require('express');
module.exports = { router };

// ES Modules (React Frontend — or Node with .mjs / "type": "module")
import React from 'react';
export default function App() {}`,
          table: {
            columns: ['Feature', 'CommonJS (CJS)', 'ES Modules (ESM)'],
            rows: [
              ['**Syntax**', '`require()` / `module.exports`', '`import` / `export`'],
              ['**File extension**', '`.js` *(Node.js default)* or `.cjs`', '`.mjs` or `.js` with `"type": "module"` in `package.json`'],
              ['**When loaded**', '**Runtime** *(dynamic, synchronous)*', '**Parse time** *(static, tree-shakeable)*'],
              ['**Browser support**', '**No** *(Node.js only without bundler)*', '**Yes** *(native in modern browsers)*'],
              ['**Used in this course**', 'Node.js & Express backends (L10–L14)', 'React frontend applications (L1–L9)'],
              ['**Top-level `await`**', '**No**', '**Yes** *(async capable)*'],
            ],
          },
        },
        {
          slideRef: 'Slides 18–19',
          heading: '8. npm Registry, npm init & package.json Project Manifest',
          body: '**npm** *(Node Package Manager)* is bundled automatically with Node.js and connects your project to **npmjs.com** — the world’s largest software registry *(1.3M+ packages)*. Every Node project starts with `npm init` to generate its **`package.json` manifest**.',
          code: `# Verify installed versions
$ node --version   # v20.x.x
$ npm --version    # 10.x.x

# Create a new backend project skipping interactive prompts (-y)
$ mkdir webcourse-backend && cd webcourse-backend
$ npm init -y

# Generated package.json:
{
  "name": "webcourse-backend",
  "version": "1.0.0",
  "main": "index.js",
  "scripts": { "test": "echo no test" },
  "license": "ISC"
}`,
          bullets: [
            '**`name` & `version`:** project identifier and **Semantic Version** (`MAJOR.MINOR.PATCH`, e.g., `1.0.0`).',
            '**`main`:** entry-point JavaScript file (`index.js` by default).',
            '**`scripts`:** team-standardized CLI commands (`start`, `dev`, `test`, `lint`).',
            '**`dependencies` vs `devDependencies`:** runtime production packages vs. local development tools.',
          ],
        },
        {
          slideRef: 'Slide 20',
          heading: '9. Installing Packages: dependencies vs. devDependencies, Caret (^) & .gitignore',
          body: 'Use `npm install <pkg>` for libraries required when the server runs in production, and `--save-dev` *(or `-D`)* for developer tooling like `nodemon`. **Never commit `node_modules/` to Git!**',
          code: `# Production runtime dependency -> added to "dependencies"
$ npm install express

# Development-only tools -> added to "devDependencies" (-D shorthand)
$ npm install nodemon --save-dev
$ npm i nodemon dotenv -D

# Restore ALL packages on a teammate's machine from package.json:
$ npm install`,
          table: {
            columns: ['Manifest Section', 'Install Command', 'Purpose & Examples'],
            rows: [
              [
                '`"dependencies"`',
                '`npm install express`',
                '**Required in production** to run the API (`express`, `mongoose`, `cors`, `bcrypt`, `jsonwebtoken`).',
              ],
              [
                '`"devDependencies"`',
                '`npm install nodemon -D`',
                '**Local development / testing only** (`nodemon`, `jest`, `eslint`; slides also show `dotenv` in dev setups).',
              ],
            ],
          },
          bullets: [
            '**Caret SemVer (`"^4.18.2"`):** means compatible with `4.x.x` — `npm` allows safe **minor** and **patch** upgrades (`4.19.0`, `4.18.3`) while blocking breaking **major** jumps (`5.0.0`).',
            'Exam Trap: `node_modules/` can contain tens of thousands of files — ALWAYS add `node_modules/` to `.gitignore`. Any developer can recreate it in seconds via `npm install`.',
          ],
        },
        {
          slideRef: 'Slide 21',
          heading: '10. Standardizing Team Workflows with npm Scripts',
          body: 'Defining `"scripts"` in `package.json` gives every teammate and CI server identical commands without memorizing CLI flags.',
          code: `// package.json "scripts" block:
{
  "scripts": {
    "start": "node index.js",
    "dev":   "nodemon index.js",
    "test":  "jest",
    "build": "webpack --mode production",
    "lint":  "eslint ."
  }
}

// Running scripts in terminal:
// $ npm start       -> runs: node index.js   ("run" omitted!)
// $ npm test        -> runs: jest            ("run" omitted!)
// $ npm run dev     -> runs: nodemon index.js ("run" REQUIRED!)
// $ npm run build   -> runs: webpack --mode production
// $ npm run lint    -> runs: eslint .`,
          callout: {
            type: 'warning',
            title: 'npm start vs. npm run dev Exam Trap',
            text: 'Only built-in lifecycle scripts like start and test can be executed without the word "run" (npm start, npm test). Custom scripts like "dev", "build", or "lint" MUST be invoked with npm run <name> (e.g., npm run dev)!',
          },
        },
        {
          slideRef: 'Slides 23–24',
          heading: '11. Auto-Restarting Development Servers with nodemon',
          body: 'Without **`nodemon`**, every code edit forces you to press `Ctrl+C`, kill Node, and re-run `node index.js`. `nodemon` watches `.js`, `.mjs`, `.cjs`, and `.json` files and **automatically restarts your server on save**.',
          code: `$ npm install nodemon --save-dev
$ npm run dev

> webcourse-backend@1.0.0 dev
> nodemon index.js
[nodemon] 3.0.1
[nodemon] to restart at any time, enter \`rs\`
[nodemon] watching path(s): *.*
[nodemon] watching extensions: js,mjs,cjs,json
[nodemon] starting \`node index.js\`
Server running on port 3000
[nodemon] restarting due to changes...
[nodemon] starting \`node index.js\`
Server running on port 3000`,
          bullets: [
            '**Manual trigger:** type `rs` + `Enter` in the terminal anytime to force an immediate restart.',
            '**Development only:** in production, cloud hosts run `npm start` (`node index.js`) directly — file watching wastes memory and isn’t needed when code doesn’t change live.',
          ],
        },
        {
          slideRef: 'Slides 26–28',
          heading: '12. Environment Variables, dotenv Security & .env.example',
          body: 'Hardcoding database passwords, API keys, or `JWT_SECRET` strings inside `.js` files leaks credentials permanently into Git history (where automated bots scan GitHub within seconds). Store secrets in `.env` and load them into `process.env` at startup using **`dotenv`**.',
          code: `// 1. VERY FIRST LINE of index.js — load .env before importing routes/config!
require('dotenv').config();

// 2. Read variables from process.env (with || fallback for safe defaults)
const port = process.env.PORT || 3000;
const mongoUri = process.env.MONGO_URI;
const jwtSecret = process.env.JWT_SECRET;
const env = process.env.NODE_ENV || 'development';

console.log(\`Port: \${port}, Env: \${env}\`);

// ---------------- .env (NEVER commit — add to .gitignore!) ----------------
// PORT=3000
// NODE_ENV=development
// MONGO_URI=mongodb://localhost:27017/webcourse
// JWT_SECRET=webcourse-very-long-random-secret
// JWT_EXPIRE=7d

// ------------- .env.example (SAFE template — DO commit to Git!) -----------
// PORT=3000
// NODE_ENV=development
// MONGO_URI=          # Add your MongoDB URI
// JWT_SECRET=         # Add a random secret`,
          table: {
            columns: ['.env Engineering Rule', 'Reason'],
            rows: [
              ['`UPPER_SNAKE_CASE` keys (`MONGO_URI`, `JWT_SECRET`)', 'Universal environment variable convention'],
              ['No spaces around `=` (`PORT=3000`, not `PORT = 3000`)', 'Strict `.env` key-value parser syntax'],
              ['No quotes required around simple values', '`dotenv` parses raw values directly as strings'],
              ['Add `.env` and `.env.local` to `.gitignore`', 'Prevents leaking credentials to GitHub'],
              ['Commit `.env.example` with blank secret placeholders', 'Lets teammates onboard and know which keys are required'],
              ['Set production vars in hosting dashboard (Render/Vercel/AWS)', 'Production servers inject real OS environment variables directly'],
            ],
          },
        },
        {
          slideRef: 'Slides 30–32',
          heading: '13. Professional Backend Folder Structure & Request Flow',
          body: 'Production Express APIs separate URL routing, business logic, database schemas, and cross-cutting middleware into dedicated folders under `src/` so teams can scale cleanly.',
          code: `// webcourse-backend/
// ├── src/
// │   ├── controllers/   <- Business logic (userCtrl.js, courseCtrl.js)
// │   ├── routes/        <- URL path mappings (userRoutes.js, courseRoutes.js)
// │   ├── models/        <- Mongoose DB schemas (User.js, Course.js)
// │   ├── middleware/    <- Auth, logging, error handlers (authMiddleware.js, errorHandler.js)
// │   ├── config/        <- DB & external service setup (db.js, email.js)
// │   └── utils/         <- Pure helper utilities (generateToken.js, sendEmail.js)
// ├── index.js           <- App entry point (dotenv -> middleware -> routes -> listen)
// ├── .env               <- Secrets (in .gitignore!)
// └── .env.example       <- Safe onboarding template

// ---- src/routes/courseRoutes.js ----
const router = require('express').Router();
const courseCtrl = require('../controllers/courseCtrl');
router.get('/',       courseCtrl.getAll);
router.get('/:id',    courseCtrl.getOne);
router.post('/',      courseCtrl.create);
router.put('/:id',    courseCtrl.update);
router.delete('/:id', courseCtrl.remove);
module.exports = router;

// ---- src/controllers/courseCtrl.js ----
const getAll = (req, res) => res.json({ courses: [] });
const getOne = (req, res) => {
  const { id } = req.params;
  res.json({ course: { id, title: 'WEB 101' } });
};
module.exports = { getAll, getOne };`,
          bullets: [
            '**Request trace (`GET /api/courses/3`):** `index.js` mounts `/api/courses` → `courseRoutes.js` matches `/:id` → `courseCtrl.getOne` reads `req.params.id` → queries `Course` model → sends JSON response.',
          ],
        },
        {
          slideRef: 'Slides 33, 35–37',
          heading: '14. 8-Step New Backend Quick-Start Sequence',
          body: 'Memorize this clean **8-command bootstrap workflow** from Slide 33 — it initializes every Express project you build in Lectures 10 through 14.',
          code: `# 1. Create & enter project directory
mkdir webcourse-backend && cd webcourse-backend

# 2. Initialize package.json
npm init -y

# 3. Install runtime framework
npm install express

# 4. Install development utilities
npm install nodemon dotenv --save-dev

# 5. Create entry & config files
touch index.js .env .gitignore .env.example

# 6. Protect node_modules and secrets BEFORE git add!
echo "node_modules/" >> .gitignore
echo ".env" >> .gitignore

# 7. Configure package.json scripts: "start": "node index.js", "dev": "nodemon index.js"
# 8. Launch auto-reloading dev server
npm run dev`,
        },
      ],
      summary: [
        '**Node.js vs. Browser JS:** Node runs V8 on the OS with `global`, `fs`, `http`, and `process.env`, but has **no `window` or `document` (DOM)**.',
        '**Single-threaded Event Loop:** delegates slow disk/DB/network I/O asynchronously so one thread handles thousands of concurrent requests — **never** use `*Sync` blocking calls inside routes.',
        '**CommonJS modules:** export via `module.exports`, import via `require()` *(use `./` for local files; cached as a singleton after first load)*.',
        '**`npm` & `nodemon`:** `npm init -y` creates `package.json`; `npm start` runs `node index.js` in production while `npm run dev` *(requires `run`!)* runs `nodemon` locally; keep `node_modules/` in `.gitignore`.',
        '**Secrets & architecture:** call `require("dotenv").config()` on **line 1** of `index.js`, keep `.env` in `.gitignore` *(commit `.env.example`)*, and separate `routes/`, `controllers/`, `models/`, `middleware/`, `config/`, and `utils/`.',
      ],
      quiz: [
        {
          id: 'nl10-q1',
          question: 'What is the exact console output order of: console.log("Start"); setTimeout(() => console.log("Timeout"), 0); console.log("End");?',
          options: [
            'Start -> Timeout -> End',
            'Start -> End -> Timeout',
            'Timeout -> Start -> End',
            'Node.js throws an error because delay is 0',
          ],
          answerIndex: 1,
          explanation:
            'Even with a 0ms timer, setTimeout delegates to Node APIs and queues its callback; the Event Loop only pushes it onto the Call Stack after all synchronous code ("Start", "End") finishes.',
        },
        {
          id: 'nl10-q2',
          question: 'Which statement accurately contrasts CommonJS and ES Modules in this course (Slide 16)?',
          options: [
            'CommonJS uses static import / export in browsers at parse time, while ESM uses require() / module.exports only in Node',
            'CommonJS uses require() / module.exports dynamically at runtime in Node backends, while ESM uses static import / export in React frontends',
            'require("./math") reloads and re-executes math.js from disk on every single call, because CommonJS never caches modules',
            'CommonJS imports local files as require("math") without ./, while ESM always needs the full path with the .js extension',
          ],
          answerIndex: 1,
          explanation:
            'CommonJS (require / module.exports) loads dynamically at runtime and caches exports on first load; local paths must start with ./ or ../.',
        },
        {
          id: 'nl10-q3',
          question: 'Given "scripts": { "start": "node index.js", "dev": "nodemon index.js" } in package.json, how do you launch the development server?',
          options: [
            'npm dev (all scripts omit "run")',
            'npm run dev',
            'node nodemon',
            'npm install dev',
          ],
          answerIndex: 1,
          explanation:
            'In npm, start and test are built-in lifecycle aliases (npm start, npm test), whereas custom scripts like dev require npm run dev.',
        },
        {
          id: 'nl10-q4',
          question: 'Which best practice is MANDATORY when managing configuration with dotenv (Slides 26–28)?',
          options: [
            'Commit .env to GitHub so teammates automatically share the same database password and secrets',
            'Call require("dotenv").config() on line 1 of index.js, add .env to .gitignore, and commit a placeholder .env.example',
            'Put spaces around = in .env, like PORT = 3000, and call dotenv.config() at the end of index.js',
            'Store JWT_SECRET in package.json instead of .env so npm loads it automatically on npm start',
          ],
          answerIndex: 1,
          explanation:
            'require("dotenv").config() must run at the very top of index.js; .env stays gitignored while .env.example documents required variable names safely.',
        },
        {
          "id": "nl10-q5",
          "question": "Why is fs.readFileSync() a poor choice inside an Express request handler?",
          "options": [
            "It returns a Promise that must be awaited",
            "It only works in the browser, not in Node",
            "It can't read JSON files, only plain text",
            "It blocks the event loop, so other requests wait"
          ],
          "answerIndex": 3,
          "explanation":
            "Synchronous I/O blocks the event loop. Use the asynchronous versions (fs.promises.readFile with await, or callbacks) so Node keeps serving other requests while the file is read."
        }
      ],
    },

    // =========================================================================
    // LECTURE 11 — NodeJS_L11_Express.pdf (35 Slides)
    // =========================================================================
    {
      id: 'node-l11',
      labId: 'lab-node-l11',
      number: 'Lecture 11',
      totalSlides: 35,
      title: 'Express.js Fundamentals & Modular REST APIs',
      subtitle:
        'Express vs raw http, REST conventions, HTTP status codes, req.params / req.query / req.body, full CRUD routes, express.Router(), and Postman testing',
      sections: [
        {
          slideRef: 'Slides 1–5',
          heading: '1. What is Express.js? Minimalist Node.js Web Framework',
          body: '**Express.js** is the de-facto standard web and REST API framework for Node.js *(used in production at Netflix, Uber, and LinkedIn)*. It wraps Node’s low-level networking primitives in a clean, declarative routing and middleware API.',
          code: `// 1. Install: npm install express
const express = require('express');
const app = express();
const port = 3000;

// 2. Define a route handler for HTTP GET /
app.get('/', (req, res) => {
  res.send('Hello World from Express!');
});

// 3. Start listening for incoming HTTP traffic
app.listen(port, () => {
  console.log(\`Server on http://localhost:\${port}\`);
});`,
          bullets: [
            '**Dramatically less boilerplate:** eliminates nested `if/else` URL & method string checks.',
            '**Built-in routing & JSON support:** declarative `app.get/post/put/delete`, `res.json()`, and `express.json()`.',
            '**Composable middleware ecosystem:** plug in CORS, logging, authentication, and error handling cleanly.',
          ],
        },
        {
          slideRef: 'Slides 6–7',
          heading: '2. Express.js vs. Raw Node.js http & Request Architecture',
          body: 'Comparing identical servers in raw `http` versus **Express** shows why frameworks exist: Express automatically sets `Content-Type` headers, serializes objects to JSON, and routes requests cleanly.',
          code: `// ❌ RAW NODE.JS HTTP (verbose manual headers & JSON.stringify)
const http = require('http');
const server = http.createServer((req, res) => {
  if (req.url === '/' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ msg: 'Hello' }));
  } else if (req.url === '/about' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('About page');
  } else {
    res.writeHead(404);
    res.end('Not found');
  }
});

// ✅ EXPRESS.JS (half the code, automatic Content-Type & JSON serialization)
const express = require('express');
const app = express();

app.get('/', (req, res) => res.json({ msg: 'Hello' }));
app.get('/about', (req, res) => res.send('About page'));
app.all('*', (req, res) => res.status(404).json({ error: 'Not found' }));
app.listen(3000);`,
          bullets: [
            '**Express request pipeline (Slide 7):** `Client (Browser / Postman)` → `Middleware (express.json())` → `Router (routes/)` → `Controller (handlers)` → `Data (in-memory / DB)` → `JSON Response`.',
          ],
        },
        {
          slideRef: 'Slide 9',
          heading: '3. REST Architectural Style & Mapping HTTP Methods to CRUD',
          body: '**REST** *(Representational State Transfer)* models an API around **plural resource nouns** identified by URLs, using standard **HTTP methods** to express the desired **CRUD** *(Create, Read, Update, Delete)* operation.',
          table: {
            columns: ['HTTP Method', 'CRUD Action', 'REST Route Example', 'Purpose', 'JSON Body?', 'Typical Status'],
            rows: [
              ['`GET`', '**Read** *(list)*', '`GET /courses`', 'Retrieve all records', 'No', '`200 OK`'],
              ['`GET`', '**Read** *(one)*', '`GET /courses/:id`', 'Retrieve a single record by ID', 'No', '`200 OK` / `404`'],
              ['`POST`', '**Create**', '`POST /courses`', 'Create a brand-new record', '**Yes**', '`201 Created` / `400`'],
              ['`PUT`', '**Update**', '`PUT /courses/:id`', 'Replace an existing record', '**Yes**', '`200 OK` / `404`'],
              ['`DELETE`', '**Delete**', '`DELETE /courses/:id`', 'Remove an existing record', 'No', '`200 OK` *(or `204`)* / `404`'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'REST URL Naming Exam Trap',
            text: 'ALWAYS use plural nouns (/courses, /users, /students) and NEVER put action verbs in URLs! Write GET /courses and POST /courses — NEVER GET /getCourses or POST /createCourse!',
          },
        },
        {
          slideRef: 'Slide 10',
          heading: '4. HTTP Status Codes & Express res.status() Chaining',
          body: 'Every REST response must pair its JSON payload with an accurate **3-digit HTTP status code** so frontend `fetch` logic and API clients know immediately whether an operation succeeded, failed validation, or crashed.',
          code: `res.json(data);                                           // 200 OK (Express default)
res.status(201).json(newCourse);                          // 201 Created (after POST)
res.status(204).send();                                   // 204 No Content (empty body)
res.status(400).json({ error: 'Name is required' });      // 400 Bad Request
res.status(404).json({ error: 'Course not found' });      // 404 Not Found
res.status(500).json({ error: 'Something went wrong' });  // 500 Internal Server Error`,
          table: {
            columns: ['Code & Family', 'Standard Name', 'When to Return It in Express'],
            rows: [
              ['`200` *(2xx Success)*', '**OK**', 'Standard `GET`, `PUT`, or confirmation `DELETE` succeeded'],
              ['`201` *(2xx Success)*', '**Created**', '`POST` persisted a new resource *(return created object)*'],
              ['`204` *(2xx Success)*', '**No Content**', '`DELETE` succeeded with intentionally empty response body'],
              ['`400` *(4xx Client)*', '**Bad Request**', 'Missing required fields or malformed request input'],
              ['`401` *(4xx Client)*', '**Unauthorized**', 'Authentication missing, invalid, or expired *(login required)*'],
              ['`403` *(4xx Client)*', '**Forbidden**', 'Authenticated user lacks permission / ownership for this resource'],
              ['`404` *(4xx Client)*', '**Not Found**', 'Requested ID or route URL does not exist'],
              ['`422` *(4xx Client)*', '**Unprocessable Entity**', 'Well-formed JSON failed domain validation rules'],
              ['`500` *(5xx Server)*', '**Internal Server Error**', 'Unhandled backend exception or database crash'],
            ],
          },
        },
        {
          slideRef: 'Slides 12–13',
          heading: '5. Three Ways Clients Send Data & req.params (Path Parameters)',
          body: 'Express exposes client input across three properties on `req`: **`req.params`** *(named `:param` URL segments)*, **`req.query`** *(`?key=val` query strings)*, and **`req.body`** *(JSON payloads)*.',
          code: `// Single route parameter (:id) -> GET /courses/42
app.get('/courses/:id', (req, res) => {
  const { id } = req.params; // "42" (ALWAYS a string!)
  res.json({ courseId: id });
});

// Multiple route parameters -> GET /dept/SWE/course/381
app.get('/dept/:deptCode/course/:code', (req, res) => {
  const { deptCode, code } = req.params;
  res.json({ deptCode, code }); // { "deptCode": "SWE", "code": "381" }
});`,
          table: {
            columns: ['Request Property', 'Client Input Location', 'Express Access', 'Primary HTTP Methods & Use'],
            rows: [
              ['`req.params`', 'URL path segment (`/courses/42`)', '`req.params.id`', 'All (`GET`/`PUT`/`DELETE`) — **required resource IDs**'],
              ['`req.query`', 'After `?` (`/courses?dept=SWE`)', '`req.query.dept`', 'Mainly `GET` — **optional filtering, search & pagination**'],
              ['`req.body`', 'HTTP JSON body payload', '`req.body.title`', '`POST`, `PUT` — **creating or updating resource fields**'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'req.params Values Are ALWAYS Strings!',
            text: 'In GET /courses/42, req.params.id is "42" (string), NOT 42 (number)! Comparing c.id === req.params.id against numeric IDs evaluates to false unless you convert with parseInt(req.params.id, 10) or Number(req.params.id).',
          },
        },
        {
          slideRef: 'Slide 14',
          heading: '6. Optional Filtering, Search & Pagination with req.query',
          body: 'Key-value pairs after `?` in a URL are parsed automatically into **`req.query`** *(no extra middleware needed)*. Pair destructuring defaults with `req.query` for clean pagination.',
          code: `// GET /search?q=express&category=js
app.get('/search', (req, res) => {
  const { q, category } = req.query;
  res.send(\`Query: \${q}, Category: \${category}\`);
});

// GET /courses?dept=SWE&page=2  (limit falls back to default 10)
app.get('/courses', (req, res) => {
  const { dept, page = 1, limit = 10 } = req.query;
  res.json({ dept, page, limit });
  // Note: query values from URL arrive as strings ("2"), while JS defaults stay numbers (10)
});`,
          bullets: [
            '**`req.params` vs `req.query` rule:** use **`req.params`** to identify a specific mandatory resource (`/courses/42`), and **`req.query`** for optional modifiers on a collection (`/courses?dept=SWE&limit=5`).',
          ],
        },
        {
          slideRef: 'Slide 15',
          heading: '7. Reading JSON Payloads with req.body & express.json()',
          body: 'By default in Express, **`req.body` is `undefined`**. You **must** register `app.use(express.json())` *before* your routes so Express parses incoming `Content-Type: application/json` payloads.',
          code: `const express = require('express');
const app = express();

// MANDATORY: parse incoming JSON request bodies into req.body!
app.use(express.json());

app.post('/courses', (req, res) => {
  const { title, dept, credits } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }

  const newCourse = { id: Date.now(), title, dept, credits };
  res.status(201).json(newCourse);
});`,
          bullets: [
            'Exam Trap: Always write **`return res.status(400).json(...)`** on early validation exits! Omitting `return` lets execution fall through and call `res.status(201).json(...)` a second time, crashing with `ERR_HTTP_HEADERS_SENT`!',
          ],
        },
        {
          slideRef: 'Slides 17–18',
          heading: '8. Courses REST API Setup & Implementing GET (Read All & Read One)',
          body: 'Before connecting MongoDB in Lecture 14, we build and test a complete 5-route CRUD API backed by an in-memory `courses` array and auto-incrementing `nextId`.',
          code: `require('dotenv').config();
const express = require('express');
const app = express();
app.use(express.json());

let courses = [
  { id: 1, title: 'Web App Dev',     dept: 'SWE', credits: 3 },
  { id: 2, title: 'Software Design', dept: 'SWE', credits: 3 },
  { id: 3, title: 'AI Fundamentals', dept: 'CS',  credits: 2 },
];
let nextId = 4;

// 1. READ ALL — GET /api/courses -> 200 OK [array]
app.get('/api/courses', (req, res) => {
  res.status(200).json(courses);
});

// 2. READ ONE — GET /api/courses/:id -> 200 OK {object} or 404 Not Found
app.get('/api/courses/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const course = courses.find((c) => c.id === id);

  if (!course) {
    return res.status(404).json({ error: 'Course not found' });
  }
  res.status(200).json(course);
});`,
        },
        {
          slideRef: 'Slide 19',
          heading: '9. Implementing POST /api/courses (Create & Sanitise)',
          body: 'A robust `POST` handler validates required fields (`400`), trims extra whitespace, applies sensible defaults (`credits || 3`), assigns an ID, stores the record, and responds with **`201 Created`**.',
          code: `// 3. CREATE — POST /api/courses -> 201 Created or 400 Bad Request
app.post('/api/courses', (req, res) => {
  const { title, dept, credits } = req.body;

  if (!title || !dept) {
    return res.status(400).json({ error: 'Title and dept are required' });
  }

  const newCourse = {
    id: nextId++,
    title: title.trim(),
    dept: dept.trim(),
    credits: credits || 3,
  };

  courses.push(newCourse);
  res.status(201).json(newCourse);
});`,
        },
        {
          slideRef: 'Slides 20–22',
          heading: '10. Implementing PUT & DELETE + PUT vs. PATCH Distinction',
          body: '`PUT /api/courses/:id` locates the existing item (`404` if missing), validates the replacement fields (`400` if invalid), and updates the resource. `DELETE /api/courses/:id` removes the item immutably via `.filter()`.',
          code: `// 4. UPDATE — PUT /api/courses/:id -> 200 OK, 400 Bad Request, or 404 Not Found
app.put('/api/courses/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { title, dept, credits } = req.body;

  const index = courses.findIndex((c) => c.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Course not found' });
  }
  if (!title || !dept) {
    return res.status(400).json({ error: 'Title and dept are required' });
  }

  courses[index] = { id, title: title.trim(), dept: dept.trim(), credits: credits || 3 };
  res.status(200).json(courses[index]);
});

// 5. DELETE — DELETE /api/courses/:id -> 200 OK (with confirmation) or 404 Not Found
app.delete('/api/courses/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = courses.findIndex((c) => c.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Course not found' });
  }

  const deleted = courses[index];
  courses = courses.filter((c) => c.id !== id);
  res.status(200).json({ message: 'Course deleted', deleted });
  // Alternative valid REST pattern: res.status(204).send(); (empty body)
});`,
          callout: {
            type: 'insight',
            title: 'PUT vs. PATCH & 200 vs. 204 on DELETE',
            text: 'PUT replaces the entire resource representation, whereas PATCH updates only the subset of fields sent. For DELETE, returning 200 OK with a JSON confirmation or 204 No Content with an empty body are both standard REST conventions.',
          },
        },
        {
          slideRef: 'Slides 24–25',
          heading: '11. Modular Route Files with express.Router() ("Mini-App")',
          body: 'Cramming `/api/courses`, `/api/users`, and `/api/auth` routes into `index.js` creates an unmaintainable monolith. **`express.Router()`** creates a self-contained, mountable *"mini-app"* per resource.',
          code: `// routes/courseRoutes.js — paths are RELATIVE to the mount prefix!
const express = require('express');
const router = express.Router();

let courses = [
  { id: 1, title: 'Web App Dev', dept: 'SWE', credits: 3 },
  { id: 2, title: 'Software Design', dept: 'SWE', credits: 3 },
];

router.get('/', (req, res) => res.status(200).json(courses));

router.get('/:id', (req, res) => {
  const course = courses.find((c) => c.id === parseInt(req.params.id, 10));
  if (!course) return res.status(404).json({ error: 'Not found' });
  res.status(200).json(course);
});

router.post('/', (req, res) => {
  const { title, dept, credits } = req.body;
  if (!title) return res.status(400).json({ error: 'Title required' });
  const newCourse = { id: Date.now(), title, dept, credits };
  courses.push(newCourse);
  res.status(201).json(newCourse);
});

router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (!courses.some((c) => c.id === id)) {
    return res.status(404).json({ error: 'Not found' });
  }
  courses = courses.filter((c) => c.id !== id);
  res.status(200).json({ message: 'Deleted' });
});

module.exports = router;`,
        },
        {
          slideRef: 'Slide 26',
          heading: '12. Mounting Routers in index.js & URL Path Concatenation',
          body: 'When `index.js` mounts `app.use("/api/courses", courseRoutes)`, Express **concatenates** the mount prefix with each route path inside `courseRoutes.js`.',
          code: `// index.js — clean 20-line entry point!
require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.json());

const courseRoutes = require('./routes/courseRoutes');
const userRoutes   = require('./routes/userRoutes');

app.use('/api/courses', courseRoutes);
app.use('/api/users',   userRoutes);

app.get('/', (req, res) => res.json({ status: 'API running' }));

// Catch-all 404 handler (registered AFTER all mounted routers)
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});`,
          table: {
            columns: ['Mount Prefix in index.js', 'Router Path in courseRoutes.js', 'Resolved Full Client URL'],
            rows: [
              ["`app.use('/api/courses', ...)`", "`router.get('/', ...)`", '`GET /api/courses`'],
              ["`app.use('/api/courses', ...)`", "`router.get('/:id', ...)`", '`GET /api/courses/3`'],
              ["`app.use('/api/courses', ...)`", "`router.post('/', ...)`", '`POST /api/courses`'],
              ["`app.use('/api/courses', ...)`", "`router.delete('/:id', ...)`", '`DELETE /api/courses/3`'],
            ],
          },
          bullets: [
            'Exam Trap: Inside `courseRoutes.js`, write `router.get("/")` and `router.get("/:id")` — do **NOT** repeat `/api/courses` inside the router or the URL becomes `/api/courses/api/courses`!',
          ],
        },
        {
          slideRef: 'Slides 28–30',
          heading: '13. End-to-End API Testing with Postman',
          body: '**Postman** lets backend engineers send `GET`, `POST`, `PUT`, and `DELETE` HTTP requests with custom JSON bodies, headers, and Bearer tokens **before a single line of React UI exists**.',
          table: {
            columns: ['Postman Test Step', 'Method & URL', 'Headers & Body', 'Expected Status & Output'],
            rows: [
              ['**1. Read all**', '`GET /api/courses`', '*(none)*', '`200 OK` JSON array'],
              ['**2. Read one**', '`GET /api/courses/1` *(and `/99`)*', '*(none)*', '`200 OK` object *(`404` for `/99`)*'],
              ['**3. Create**', '`POST /api/courses`', '`Content-Type: application/json` + JSON body', '`201 Created` new course object'],
              ['**4. Update**', '`PUT /api/courses/1`', '`Content-Type: application/json` + JSON body', '`200 OK` updated course object'],
              ['**5. Delete**', '`DELETE /api/courses/2`', '*(none)*', '`200 OK` `{ message: "Deleted" }` *(`404` if repeated)*'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Postman Content-Type Header Trap',
            text: 'When testing POST or PUT in Postman, select Body -> raw -> JSON (which sets Content-Type: application/json). If Content-Type stays text/plain, express.json() ignores the body and req.body stays empty!',
          },
        },
        {
          slideRef: 'Slides 31, 33–35',
          heading: '14. Postman Collections & {{baseUrl}} Environment Variables',
          body: 'Professional teams organize Postman requests into shared **Collections** with resource folders (`Courses`, `Users`, `Auth`) and parameterize host URLs via **Postman Environments**.',
          bullets: [
            '**`{{baseUrl}}` variable:** define `baseUrl = http://localhost:3000` in a Local Postman Environment and write `{{baseUrl}}/api/courses` in every saved request — switch to production (`https://api.example.com`) by toggling one dropdown.',
            '**Testing order discipline:** test `GET` first → `POST` *(verify ID creation)* → `PUT` *(verify mutation)* → `DELETE` *(verify removal)*, always testing **error cases** (`400` missing fields, `404` nonexistent ID) alongside happy paths.',
          ],
        },
      ],
      summary: [
        '**Express over raw `http`:** provides clean routing, automatic `Content-Type` headers, `res.json()`, and middleware composition in half the code.',
        '**REST & Status Codes:** map `GET` (`200`), `POST` (`201`), `PUT` (`200`), and `DELETE` (`200`/`204`) onto **plural noun URLs** (`/api/courses`, never `/api/getCourses`), returning `400` for bad input and `404` for missing IDs.',
        '**Request data trio:** `req.params` reads `:id` path strings *(convert with `parseInt()`!)*, `req.query` reads `?dept=SWE` filters, and `req.body` reads JSON payloads *(requires `app.use(express.json())` first!)*.',
        '**Modular `express.Router()`:** define relative routes (`"/"`, `"/:id"`) in `routes/courseRoutes.js` and mount with `app.use("/api/courses", courseRoutes)` in `index.js`.',
        '**Postman workflow:** group endpoints into Collections using `{{baseUrl}}`, set `Content-Type: application/json` on `POST`/`PUT`, and verify both `2xx` and `4xx` responses.',
      ],
      quiz: [
        {
          id: 'nl11-q1',
          question: 'Which URL and HTTP method follow RESTful conventions for creating a new student record (Slide 9)?',
          options: [
            'GET /api/createStudent',
            'POST /api/students',
            'POST /api/addNewStudent',
            'PUT /api/student',
          ],
          answerIndex: 1,
          explanation:
            'REST uses plural resource nouns (/api/students) without verbs, pairing POST with resource creation (201 Created).',
        },
        {
          id: 'nl11-q2',
          question: 'In app.get("/api/courses/:id", ...), why does courses.find(c => c.id === req.params.id) return undefined when c.id is the number 2?',
          options: [
            'req.params.id is always a string ("2")',
            'Because Express deletes :id before running the handler',
            'Because .find() only works on strings',
            'Because GET requests cannot use req.params',
          ],
          answerIndex: 0,
          explanation:
            'Route parameters extracted from URL paths are always strings; convert with parseInt(req.params.id, 10) or Number(req.params.id) when matching numeric IDs.',
        },
        {
          id: 'nl11-q3',
          question: 'If index.js calls app.use("/api/courses", courseRoutes), what path should courseRoutes.js pass to router.get(...) to match GET /api/courses/:id?',
          options: [
            'router.get("/api/courses/:id", ...)',
            'router.get("/:id", ...)',
            'router.get("courses/:id", ...)',
            'router.get("?id=", ...)',
          ],
          answerIndex: 1,
          explanation:
            'Router paths are relative to their mount prefix: /api/courses (mount) + /:id (router) resolves to /api/courses/:id.',
        },
        {
          id: 'nl11-q4',
          question: 'A student sends POST /api/courses with JSON in Postman, but req.body is undefined in Express. Which two issues most commonly cause this?',
          options: [
            'Missing express.json() or the JSON Content-Type header',
            'Using port 3000 instead of port 8080 for the API',
            'Not installing nodemon globally before running',
            'Declaring app with const instead of let in index.js',
          ],
          answerIndex: 0,
          explanation:
            'express.json() must be registered before routes AND the client request must carry Header Content-Type: application/json.',
        },
        {
          "id": "nl11-q5",
          "question": "Which status code should a successful POST that creates a new resource return?",
          "options": [
            "200 OK",
            "204 No Content",
            "201 Created",
            "302 Found"
          ],
          "answerIndex": 2,
          "explanation":
            "201 Created signals that a new resource was made. 200 OK fits successful reads and updates, and 204 No Content fits successes with no response body (often DELETE)."
        }
      ],
    },

    // =========================================================================
    // LECTURE 12 — NodeJS_L12_Middleware.pdf (31 Slides)
    // =========================================================================
    {
      id: 'node-l12',
      labId: 'lab-node-l12',
      number: 'Lecture 12',
      totalSlides: 31,
      title: 'Middleware, CORS & Global Error Handling',
      subtitle:
        'Middleware pipeline, (req, res, next) anatomy, custom logger & Morgan, CORS security, validation guards, 4-param error handler, next(err), and strict 6-step ordering',
      sections: [
        {
          slideRef: 'Slides 1–6',
          heading: '1. What is Middleware? The Express Request Assembly Line',
          body: 'Think of **middleware** as an ordered **assembly line of processing layers** that every HTTP request passes through on its way from arrival to response. Middleware lets you extract cross-cutting concerns *(CORS, JSON parsing, logging, authentication, validation, error handling)* once and reuse them everywhere.',
          code: `// Minimal middleware anatomy (Slide 5)
app.use((req, res, next) => {
  // 1. Execute custom logic or inspect/modify req & res
  console.log('Middleware ran!');

  // 2. Decide how to continue:
  //    Option A -> pass control to the next layer in the pipeline:
  next();

  //    Option B -> OR end the cycle immediately by sending a response:
  // res.status(403).json({ error: 'Stop here' });
});

// Visual Request Pipeline (Slide 6):
// [HTTP Request] -> [1. CORS] -> next() -> [2. Logger] -> next()
//                -> [3. express.json()] -> next() -> [4. Route Handler] -> res.json()`,
          bullets: [
            '**Four capabilities of middleware:** *(1)* execute any code, *(2)* mutate `req` and `res` objects, *(3)* end the request-response cycle (`res.json`/`res.send`), or *(4)* call `next()` to advance down the pipeline.',
          ],
          callout: {
            type: 'warning',
            title: 'The Hanging Request Exam Trap',
            text: 'If a middleware function neither sends a response (res.json / res.send) NOR calls next(), the HTTP request hangs indefinitely until the browser or Postman times out!',
          },
        },
        {
          slideRef: 'Slides 7–8',
          heading: '2. (req, res, next) Signature & Sequential Execution Order',
          body: 'Every normal Express middleware receives **three arguments**: `(req, res, next)`. Route handlers (`app.get`, `router.post`) are simply **terminal middleware** at the end of a route chain that send a response instead of calling `next()`.',
          code: `const express = require('express');
const app = express();

// Middleware 1 — runs FIRST for every request
app.use((req, res, next) => {
  console.log('Middleware 1: This always runs');
  next();
});

// Middleware 2 — runs SECOND for every request
app.use((req, res, next) => {
  console.log('Middleware 2: This also runs');
  next();
});

// Route handler — terminal step (sends response, no next() needed)
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Console output on GET /:
// Middleware 1: This always runs -> Middleware 2: This also runs -> Browser gets "Hello World!"`,
          table: {
            columns: ['Argument / Call', 'Role in the Pipeline', 'Key Properties / Behavior'],
            rows: [
              ['`req`', 'Incoming HTTP request object', '`req.method`, `req.url`, `req.params`, `req.query`, `req.body`, `req.headers`'],
              ['`res`', 'Outgoing HTTP response builder', '`res.json()`, `res.send()`, `res.status()`, `res.redirect()`'],
              ['`next()` *(no args)*', 'Normal forward transition', 'Advances to the **next normal middleware or route handler**'],
              ['`next(err)` *(with arg)*', 'Emergency error jump', '**Skips ALL remaining normal middlewares/routes** and jumps straight to the 4-param error handler!'],
            ],
          },
        },
        {
          slideRef: 'Slide 10',
          heading: '3. Building a Custom Logger Middleware (& Morgan in Production)',
          body: 'A custom request logger records a timestamp, HTTP verb, and URL for every incoming request before calling `next()`. In production, teams often swap in **`morgan`** for automatic status codes and response-time metrics.',
          code: `// middleware/logger.js
const logger = (req, res, next) => {
  const method    = req.method;
  const url       = req.url;
  const timestamp = new Date().toISOString();

  req.requestTime = Date.now(); // attach metadata for downstream handlers
  console.log(\`[\${timestamp}] \${method} \${url}\`);

  next(); // MUST call next() or every route freezes!
};

module.exports = logger;

// index.js — register BEFORE all routes:
const logger = require('./middleware/logger');
app.use(logger);
// Console: [2026-02-01T10:20:31Z] GET /api/courses

// Production alternative: npm install morgan
// app.use(require('morgan')('dev')); // logs: GET /api/courses 200 4.12 ms`,
        },
        {
          slideRef: 'Slide 11',
          heading: '4. Middleware Communication: Attaching Shared Data to req',
          body: 'Because the **exact same `req` object reference** travels through every middleware in a request’s lifecycle, upstream middlewares communicate with downstream controllers by attaching custom properties like `req.requestTime` or `req.user`.',
          code: `const requestTime = (req, res, next) => {
  req.requestTime = Date.now();
  next();
};

// Preview of Lecture 13 JWT auth middleware:
const fakeAuth = (req, res, next) => {
  req.user = { id: 1, name: 'Ahmed', role: 'student' };
  next();
};

app.use(requestTime);
app.use(fakeAuth);

// Route handler reads properties attached by BOTH upstream middlewares:
app.get('/api/me', (req, res) => {
  res.json({
    user: req.user,               // from fakeAuth
    requestedAt: req.requestTime, // from requestTime
  });
});`,
        },
        {
          slideRef: 'Slide 13',
          heading: '5. What is CORS & Why Browsers Block Cross-Origin API Calls',
          body: 'When your **React Vite frontend** (`http://localhost:5173`) calls your **Express API** (`http://localhost:3000`), their **origins differ** *(different port = different origin!)*. Browsers enforce the **Same-Origin Policy** and block JavaScript from reading the response unless Express explicitly returns `Access-Control-Allow-Origin`.',
          code: `// Browser Console Error when CORS is missing on Express:
// Access to fetch at 'http://localhost:3000/api/courses'
// from origin 'http://localhost:5173' has been blocked by CORS policy:
// No 'Access-Control-Allow-Origin' header is present on the requested resource.`,
          callout: {
            type: 'insight',
            title: 'Why Postman Works When React Fails!',
            text: 'CORS is strictly a WEB BROWSER security defense protecting logged-in users from malicious tabs. Standalone tools like Postman, curl, and server-to-server scripts ignore CORS completely — which is why an API can pass every Postman test yet fail immediately in React until cors() is added!',
          },
        },
        {
          slideRef: 'Slides 14–15',
          heading: '6. Configuring the cors Package & Environment-Driven Whitelists',
          body: 'Install `npm install cors` and register it as the **very first middleware** in `index.js`. While `app.use(cors())` allows all origins (`*`) during quick local tests, production APIs should whitelist explicit frontend origins from `.env`.',
          code: `// .env
// PORT=3000
// FRONTEND_URL=http://localhost:5173

// middleware/corsConfig.js (Slide 15 recommended setup)
const cors = require('cors');

const corsOptions = {
  origin: process.env.FRONTEND_URL, // or array: ['http://localhost:5173', 'https://webcourse-app.com']
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
};

module.exports = cors(corsOptions);

// index.js — MUST be Step 1 (before routes and body parsers!)
require('dotenv').config();
const corsMiddleware = require('./middleware/corsConfig');
app.use(corsMiddleware);`,
          table: {
            columns: ['corsOptions Key', 'Security Purpose'],
            rows: [
              ['`origin`', 'Whitelists exact frontend URL(s) allowed to read responses *(avoid `*` in production!)*'],
              ['`methods`', 'Restricts permitted HTTP verbs (`GET`, `POST`, `PUT`, `DELETE`)'],
              ['`allowedHeaders`', 'Permits custom request headers — **`Authorization` is mandatory for Bearer JWTs!**'],
              ['`credentials`', 'Allows cookies or credentialed cross-origin headers (`true`)'],
            ],
          },
        },
        {
          slideRef: 'Slides 17–18',
          heading: '7. Reusable Route-Level Input Validation Middleware',
          body: 'Instead of copy-pasting `if (!title)` checks inside both `createCourse` and `updateCourse`, extract a **validation guard middleware** (`validateCourse`) placed directly between the route path and controller.',
          code: `// middleware/validateCourse.js
const validateCourse = (req, res, next) => {
  const { title, dept, credits } = req.body;
  const errors = [];

  if (!title || !title.trim()) errors.push('title is required');
  if (!dept || !dept.trim())   errors.push('dept is required');
  if (credits !== undefined && (isNaN(credits) || credits < 1)) {
    errors.push('credits must be >= 1');
  }

  if (errors.length > 0) {
    // Short-circuit with 400 Bad Request — do NOT call next()!
    return res.status(400).json({
      error: 'Validation failed',
      messages: errors,
    });
  }

  next(); // Payload is valid -> proceed to controller!
};

module.exports = validateCourse;

// routes/courseRoutes.js — reuse one guard across POST and PUT:
router.post('/',   validateCourse, createCourse);
router.put('/:id', validateCourse, updateCourse);`,
          bullets: [
            '**Separation of concerns:** `validateCourse` owns input hygiene; `createCourse` and `updateCourse` stay clean knowing `req.body` is already validated.',
          ],
        },
        {
          slideRef: 'Slide 20',
          heading: '8. Eliminating Duplicated Error Code (DRY) with Centralized Error Handling',
          body: 'Without a global error handler, every `async` route duplicates `console.error(err); res.status(500).json(...)` in its `catch` block. Forwarding errors via **`next(err)`** enforces **DRY** *(Don’t Repeat Yourself)*.',
          code: `// ❌ REPETITIVE: duplicating 500 formatting inside every single route
app.get('/api/courses/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ error: 'Not found' });
    res.json(course);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' }); // repeated 20x!
  }
});

// ✅ CLEAN & DRY: forward unexpected errors to ONE global handler via next(err)
app.get('/api/courses/:id', async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ error: 'Not found' });
    res.json(course);
  } catch (err) {
    next(err); // jumps straight to global errorHandler!
  }
});`,
        },
        {
          slideRef: 'Slide 21',
          heading: '9. The 4-Parameter Global Error Handler Signature',
          body: 'Express distinguishes error-handling middleware from normal middleware **solely by parameter count (`fn.length === 4`)**: `(err, req, res, next)`. It **must** be registered as the **very last `app.use()`** in `index.js`.',
          code: `// middleware/errorHandler.js
const errorHandler = (err, req, res, next) => {
  // 1. Log full stack trace on the server for debugging
  console.error('[Error]', err.stack);

  // 2. Respect custom err.statusCode if set, otherwise default to 500
  const statusCode = err.statusCode || 500;

  // 3. Build safe client JSON response
  const response = {
    error: err.message || 'Internal Server Error',
  };

  // 4. Expose stack trace ONLY in development (never leak internals in prod!)
  if (process.env.NODE_ENV === 'development') {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
};

module.exports = errorHandler;`,
          callout: {
            type: 'warning',
            title: 'Exactly 4 Parameters Required (err, req, res, next)!',
            text: 'Express checks errorHandler.length === 4 at runtime! If you delete the unused 4th parameter next and write (err, req, res), Express treats it as a 3-argument normal middleware and NEVER invokes it when next(err) is called!',
          },
        },
        {
          slideRef: 'Slide 22',
          heading: '10. Three Patterns for Triggering errorHandler via next(err)',
          body: 'Whenever an error enters the Express error track — synchronously, asynchronously, or with a custom HTTP status — Express **skips all remaining normal middlewares and routes** and jumps straight to `errorHandler`.',
          code: `// Pattern 1: Synchronous throw (Express catches sync throws automatically)
app.get('/error-demo', (req, res) => {
  throw new Error('Something went wrong!');
});

// Pattern 2: Async try/catch forwarding (standard for Mongoose DB routes)
app.get('/api/courses/:id', async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    res.json(course);
  } catch (err) {
    next(err);
  }
});

// Pattern 3: Custom Error with err.statusCode (e.g., 404 or 403)
app.get('/api/items/:id', (req, res, next) => {
  const item = items.find((i) => i.id === Number(req.params.id));
  if (!item) {
    const err = new Error('Item not found');
    err.statusCode = 404;
    return next(err);
  }
  res.json(item);
});`,
        },
        {
          slideRef: 'Slides 24–26',
          heading: '11. Strict 6-Step Middleware Ordering in index.js',
          body: 'Express executes middlewares strictly **top-to-bottom in registration order**. Placing a middleware *after* a matching route means it never runs for that route; placing a `404` catch-all *before* routes blocks your entire API!',
          code: `// index.js — Canonical 6-Step Middleware Stack (Slides 25–26)
require('dotenv').config();
const express      = require('express');
const cors         = require('cors');
const logger       = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const courseRoutes = require('./routes/courseRoutes');
const userRoutes   = require('./routes/userRoutes');

const app = express();

// STEP 1: CORS (must run first so even errors/preflights get CORS headers)
app.use(cors({ origin: process.env.FRONTEND_URL }));

// STEP 2: Body parsers (populate req.body BEFORE custom guards & routes)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// STEP 3: Custom app-wide middleware (logger, timing)
app.use(logger);

// STEP 4: Business API Routes
app.use('/api/courses', courseRoutes);
app.use('/api/users',   userRoutes);

// STEP 5: 404 Not Found catch-all (runs only if NO route in Step 4 matched)
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// STEP 6: Global 4-parameter Error Handler (MUST BE ABSOLUTE LAST!)
app.use(errorHandler);`,
        },
        {
          slideRef: 'Slide 27',
          heading: '12. Debugging the 5 Classic Express Middleware Bugs',
          body: 'Slide 27 catalogs the five middleware bugs that appear most frequently in labs, project demos, and written exams.',
          table: {
            columns: ['Classic Bug Symptom', 'Root Cause', 'Exact Engineering Fix'],
            rows: [
              ['**1. `req.body` is `undefined`**', '`express.json()` missing or registered *after* routes', 'Place `app.use(express.json())` at **Step 2** before routes'],
              ['**2. Browser CORS error**', '`cors()` missing or placed after an early response', 'Register `app.use(cors({ origin: process.env.FRONTEND_URL }))` at **Step 1**'],
              ['**3. Every URL returns `404`**', 'Catch-all `404` middleware placed *above* route mounts', 'Move `app.use((req, res) => res.status(404)...)` to **Step 5** after all routes'],
              ['**4. `errorHandler` never fires**', 'Wrote `(err, req, res)` *(only 3 params — missing `next`)*', 'Keep all **4 parameters**: `(err, req, res, next)` at **Step 6**'],
              ['**5. Client hangs on DB error**', '`catch (err) { console.error(err); }` swallows error silently', 'Call `next(err)` inside `catch (err)` so `errorHandler` responds'],
            ],
          },
        },
        {
          slideRef: 'Slides 29–31',
          heading: '13. Middleware Pipeline Concept Map & Practice Checklist',
          body: 'Together, `(req, res, next)`, environment-scoped `cors`, `express.json()`, custom `logger`/`morgan`, route-level `validateCourse` guards, `next(err)`, and the 4-argument `errorHandler` give your Express server production-grade resilience.',
          bullets: [
            '**Mental trace test:** be ready on exams to trace both a **valid request** (`Step 1 -> 2 -> 3 -> 4 -> 200/201`), an **unknown URL** (`Step 1 -> 2 -> 3 -> 5 -> 404`), and a **thrown/async error** (`Step 1 -> 2 -> 3 -> 4 calls next(err) -> skips Step 5 -> Step 6 -> 500`).',
          ],
        },
      ],
      summary: [
        '**Middleware contract:** receives `(req, res, next)` and must either call `next()`, call `next(err)`, or send a response (`res.json`/`res.send`) — otherwise the client hangs.',
        '**Request communication:** upstream middlewares attach `req.requestTime` or `req.user` so downstream handlers can read shared request state.',
        '**CORS security:** browsers block cross-origin `fetch` (`:5173` → `:3000`) without `Access-Control-Allow-Origin`; configure `cors({ origin: process.env.FRONTEND_URL })` first *(Postman ignores CORS)*.',
        '**Validation guards:** route-specific middlewares (`router.post("/", validateCourse, createCourse)`) return `400` early on invalid `req.body` or call `next()` when valid.',
        '**Canonical 6-step order:** `1. cors()` → `2. express.json()` → `3. logger` → `4. routes` → `5. 404 catch-all` → `6. errorHandler(err, req, res, next)` *(must keep all 4 parameters!)*.',
      ],
      quiz: [
        {
          id: 'nl12-q1',
          question: 'What happens if a custom logger middleware logs req.method and req.url but forgets to call next()?',
          options: [
            'Express automatically calls next() after 100ms',
            'The request hangs until it times out',
            'Express skips the logger and runs the route anyway',
            'Node.js restarts via nodemon',
          ],
          answerIndex: 1,
          explanation:
            'Middleware must explicitly pass control with next() or terminate the cycle with a response; doing neither leaves the socket hanging.',
        },
        {
          id: 'nl12-q2',
          question: 'Why does GET http://localhost:3000/api/courses succeed in Postman, yet fail with a CORS error when called via fetch() from React at http://localhost:5173?',
          options: [
            'Because fetch() only supports HTTPS',
            'CORS is enforced by browsers, not by Postman',
            'Because port 5173 cannot send TCP packets',
            'Because express.json() blocks React',
          ],
          answerIndex: 1,
          explanation:
            'Different ports (:5173 vs :3000) constitute different origins; browsers block cross-origin JS reads unless Express sends Access-Control-Allow-Origin via cors().',
        },
        {
          id: 'nl12-q3',
          question: 'Why did const errorHandler = (err, req, res) => { res.status(500).json({ error: err.message }); } fail to catch errors passed to next(err)?',
          options: [
            'Error handlers must be registered before cors()',
            'Error middleware needs exactly 4 parameters, including next',
            'res.status(500) can only send HTML, not JSON',
            'Error handlers must be declared as async functions',
          ],
          answerIndex: 1,
          explanation:
            'Express inspects fn.length === 4 to recognize error-handling middleware; even if next is unused in the body, it must remain in the parameter list.',
        },
        {
          id: 'nl12-q4',
          question: 'Which sequence represents the exact 6-step middleware and route registration order in index.js (Slide 26)?',
          options: [
            'Routes -> 404 handler -> CORS -> express.json() -> Custom middleware (logger) -> errorHandler',
            'CORS -> express.json() -> Custom middleware (logger) -> Routes -> 404 handler -> 4-param errorHandler',
            'errorHandler -> 404 handler -> Routes -> express.json() -> CORS -> Custom middleware (logger)',
            'Custom middleware (logger) -> Routes -> express.json() -> CORS -> errorHandler -> 404 handler',
          ],
          answerIndex: 1,
          explanation:
            'CORS runs first, followed by body parsers, custom loggers, mounted business routes, the 404 fallback for unmatched URLs, and finally the 4-argument global errorHandler.',
        },
        {
          "id": "nl12-q5",
          "question": "How does an authentication middleware pass the decoded user to the route handler that runs after it?",
          "options": [
            "It stores the user in a global variable that every request can read",
            "It returns the decoded user with return decoded, and Express passes it on",
            "It attaches the data to the request, e.g. req.user = decoded, and then calls next()",
            "It sends res.json(decoded) to the client and then calls next()"
          ],
          "answerIndex": 2,
          "explanation":
            "Middleware share data by attaching it to req. A global variable would leak between concurrent users, and sending a response before calling next() causes \"headers already sent\" errors."
        }
      ],
    },

    // =========================================================================
    // LECTURE 13 — NodeJS_L13_JWT.pdf (32 Slides)
    // =========================================================================
    {
      id: 'node-l13',
      labId: 'lab-node-l13',
      number: 'Lecture 13',
      totalSlides: 32,
      title: 'JWT Authentication & Password Security',
      subtitle:
        'AuthN vs AuthZ (401 vs 403), stateless JWTs vs sessions, bcrypt hashing, 3-part JWT anatomy, jwt.sign/verify, register/login flows, and Bearer protect middleware',
      sections: [
        {
          slideRef: 'Slides 1–5',
          heading: '1. Authentication (AuthN) vs. Authorization (AuthZ)',
          body: 'Security in web APIs splits into two distinct questions that students frequently confuse on exams: **Authentication (AuthN)** proves *identity*, whereas **Authorization (AuthZ)** checks *permissions*.',
          table: {
            columns: ['Dimension', 'Authentication (AuthN)', 'Authorization (AuthZ)'],
            rows: [
              ['**Core question**', '*"Who are you?"*', '*"What are you allowed to do?"*'],
              ['**When it happens**', 'At login (`POST /api/auth/login`) & token verification', 'On protected actions after identity is known'],
              ['**Mechanism**', 'Verify email + `bcrypt` password → issue signed **JWT**', 'Inspect `req.user.role` (`admin`, `staff`, `student`) or resource ownership'],
              ['**Failure HTTP status**', '**`401 Unauthorized`** *(missing, invalid, or expired credentials/token)*', '**`403 Forbidden`** *(authenticated user lacks permission!)*'],
            ],
          },
          callout: {
            type: 'warning',
            title: '401 Unauthorized vs. 403 Forbidden Exam Trap',
            text: 'No token, wrong password, or expired JWT -> 401 Unauthorized (AuthN failure). Valid JWT belonging to a "student" trying to run an "admin"-only DELETE route -> 403 Forbidden (AuthZ failure)!',
          },
        },
        {
          slideRef: 'Slide 6',
          heading: '2. Stateful Session-Based Auth vs. Stateless JWT Token Auth',
          body: 'Modern REST APIs and microservices favor **JSON Web Tokens (JWT)** because the server stores **zero session state in memory** — every signed token is compact, self-contained, and cryptographically verifiable.',
          table: {
            columns: ['Aspect', 'Traditional Session-Based Auth', 'Modern JWT Token-Based Auth'],
            rows: [
              ['**Server state**', '**Stateful** — server stores active session in RAM/DB', '**Stateless** — server stores nothing; token carries claims'],
              ['**Login artifact**', 'Opaque `sessionId` sent via cookie', 'Signed **JWT** (`header.payload.signature`)'],
              ['**Per-request check**', 'Database / Redis session lookup on every request', 'Fast CPU cryptographic signature check via `JWT_SECRET`'],
              ['**Horizontal scaling**', 'Harder *(requires sticky sessions or shared session store)*', '**Effortless** across load-balanced servers & microservices'],
            ],
          },
        },
        {
          slideRef: 'Slides 8–9',
          heading: '3. One-Way Salted Password Hashing with bcrypt',
          body: '**Never store plain-text passwords in a database!** If a database is leaked, plain passwords compromise every user. **`bcrypt`** applies a slow, **one-way cryptographic hash** with a random per-password **salt** so it can be verified with `bcrypt.compare()` but **never reversed**.',
          code: `// Install: npm install bcrypt
const bcrypt = require('bcrypt');
const saltRounds = 10; // ~100ms cost factor (12 rounds ~400ms)

// 1. HASHING during registration:
const plainPassword = 'myPassword123';
const hashedPassword = await bcrypt.hash(plainPassword, saltRounds);
console.log(hashedPassword);
// "$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy"
// Calling bcrypt.hash() twice on the SAME password produces DIFFERENT hashes due to random salt!

// 2. VERIFYING during login:
const isMatch = await bcrypt.compare('myPassword123', hashedPassword); // true
const isWrong = await bcrypt.compare('wrongPassword', hashedPassword); // false`,
          bullets: [
            '**Why `saltRounds = 10`?** Deliberately takes ~100ms per check — unnoticeable for one human logging in, but makes brute-forcing millions of stolen hashes computationally infeasible.',
            '**Registration pattern (Slide 9):** check duplicate username (`400`), hash with `await bcrypt.hash(password, 10)`, store `password: hashedPassword`, and return `201 Created` without echoing the password.',
          ],
        },
        {
          slideRef: 'Slides 11–12',
          heading: '4. Inside a JWT: Header, Payload & Signature (3 Dot-Separated Parts)',
          body: 'A **JWT** consists of **three Base64Url-encoded segments separated by two dots (`.`)**: `HEADER.PAYLOAD.SIGNATURE`. You can inspect any token’s header and payload live at **`jwt.io`**.',
          code: `// Real JWT string (3 parts separated by dots):
// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJBaG1lZCIsInJvbGUiOiJzdHVkZW50In0.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c

// 1. HEADER (decoded JSON — algorithm & token type):
{ "alg": "HS256", "typ": "JWT" }

// 2. PAYLOAD (decoded JSON — user claims + timestamps):
{
  "id": 1,
  "username": "Ahmed",
  "role": "student",
  "iat": 1706000000, // Issued At (Unix seconds)
  "exp": 1706003600  // Expires At (Unix seconds)
}

// 3. SIGNATURE (tamper-proof HMAC-SHA256 seal):
HMACSHA256(base64Url(header) + "." + base64Url(payload), process.env.JWT_SECRET)`,
          callout: {
            type: 'warning',
            title: 'JWT Payload Is Base64-Encoded, NOT Encrypted!',
            text: 'Anyone who intercepts a JWT can Base64-decode its Header and Payload in 1 line of JavaScript! NEVER put passwords, credit cards, or secret keys inside a JWT payload. What makes JWT secure is the SIGNATURE: if an attacker changes "role":"student" to "admin", the HMAC signature no longer matches JWT_SECRET and jwt.verify() rejects the token!',
          },
        },
        {
          slideRef: 'Slide 14',
          heading: '5. Creating Signed Tokens with jwt.sign(payload, secret, options)',
          body: 'Install `npm install jsonwebtoken` and call **`jwt.sign()`** after verifying user credentials. Always read `JWT_SECRET` from `process.env` and set an explicit expiration (`expiresIn`).',
          code: `const jwt = require('jsonwebtoken');

// .env:
// JWT_SECRET=webcourse-super-secret-key-2026
// JWT_EXPIRE=7d

const token = jwt.sign(
  // 1. Payload — non-sensitive user claims ONLY (never include password!)
  {
    id: user.id,
    username: user.username,
    role: user.role,
  },
  // 2. Secret private key from .env
  process.env.JWT_SECRET,
  // 3. Options — common expiresIn values: '1h', '24h', '7d', '30d'
  { expiresIn: '7d' }
);`,
        },
        {
          slideRef: 'Slide 15',
          heading: '6. Validating Signature & Expiry with jwt.verify(token, secret)',
          body: '`jwt.verify(token, secret)` recomputes the cryptographic signature using `process.env.JWT_SECRET` and checks `exp` against the current clock. If valid, it returns the decoded payload; if tampered or expired, it **throws an Error**.',
          code: `const jwt = require('jsonwebtoken');

try {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  // decoded -> { id: 1, username: 'Ahmed', role: 'student', iat: ..., exp: ... }
  console.log(decoded.id, decoded.username, decoded.role);
} catch (err) {
  // Throws synchronously when invalid or expired:
  // - err.name === 'JsonWebTokenError' -> "invalid token" / "invalid signature"
  // - err.name === 'TokenExpiredError' -> "jwt expired"
  console.error(err.message);
}`,
        },
        {
          slideRef: 'Slide 17',
          heading: '7. Full POST /api/auth/register Route Implementation',
          body: 'Registration validates input fields and minimum password length (`>= 8`), blocks duplicate emails (`400`), hashes the password with `bcrypt.hash(password, 10)`, saves the user, and responds `201 Created`.',
          code: `// routes/authRoutes.js
const express = require('express');
const bcrypt  = require('bcrypt');
const jwt     = require('jsonwebtoken');
const router  = express.Router();

const users = []; // Replaced by Mongoose User model in Lecture 14

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1. Validate required fields & password strength
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    if (password.length < 8) {
      return res.status(400).json({ error: 'Password must be >= 8 chars' });
    }

    // 2. Reject duplicate email
    if (users.find((u) => u.email === email)) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // 3. Hash password with 10 salt rounds
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Save user with hashed password
    const newUser = { id: users.length + 1, name, email, password: hashedPassword };
    users.push(newUser);

    // 5. Return 201 confirmation (no password hash, no token on register)
    res.status(201).json({
      message: 'User registered successfully',
      userId: newUser.id,
    });
  } catch (err) {
    res.status(500).json({ error: 'Registration failed' });
  }
});`,
        },
        {
          slideRef: 'Slides 18–19',
          heading: '8. Full POST /api/auth/login Route & Anti-Enumeration Security',
          body: 'Login looks up the user by email, compares the plain password against the stored bcrypt hash, signs a JWT containing non-sensitive claims, and returns `{ message, token }` (`200 OK`).',
          code: `// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Find user by email
    const user = users.find((u) => u.email === email);
    if (!user) {
      // Return IDENTICAL message to prevent user enumeration!
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // 2. Compare candidate password with stored bcrypt hash
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // 3. Build clean JWT payload (NEVER include user.password!)
    const payload = { id: user.id, name: user.name, email: user.email };

    // 4. Sign JWT & return to client
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE || '7d',
    });

    res.status(200).json({ message: 'Login successful', token });
  } catch (err) {
    res.status(500).json({ error: 'Login failed' });
  }
});`,
          callout: {
            type: 'insight',
            title: 'Preventing User Enumeration Attacks',
            text: 'Notice both (!user) and (!passwordMatch) return the exact same 401 message: "Invalid email or password". Returning "Email not found" vs "Wrong password" would let attackers enumerate which emails have accounts!',
          },
        },
        {
          slideRef: 'Slide 21',
          heading: '9. Building the protect Bearer-Token Guard Middleware',
          body: 'Clients send JWTs in the HTTP `Authorization` header formatted strictly as **`Authorization: Bearer <token>`**. Our `protect` middleware extracts and verifies the token, attaches `req.user`, and calls `next()`.',
          code: `// middleware/protect.js
const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  // 1. Read Authorization header (Express lowercases header keys)
  const authHeader = req.headers.authorization;

  // 2. Ensure header exists and starts with 'Bearer ' (including trailing space!)
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token -- access denied' });
  }

  // 3. Split "Bearer eyJhbGci..." on space and grab index [1]
  const token = authHeader.split(' ')[1];

  try {
    // 4. Verify cryptographic signature & expiration
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 5. Attach decoded user payload ({ id, name, email, iat, exp }) to req
    req.user = decoded;

    // 6. Pass control to the protected route handler
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
};

module.exports = protect;`,
        },
        {
          slideRef: 'Slides 22–23',
          heading: '10. Applying protect Selectively & Tracing Request Scenarios',
          body: 'You can keep read-only endpoints public (`GET /api/courses`) while guarding state-changing endpoints (`POST`, `PUT`, `DELETE`) by inserting `protect` before the controller.',
          code: `// routes/courseRoutes.js
const router  = require('express').Router();
const protect = require('../middleware/protect');

// Public route — anyone can browse courses
router.get('/', getAllCourses);

// Protected routes — require valid Authorization: Bearer <token>
router.post('/',      protect, createCourse);
router.put('/:id',    protect, updateCourse);
router.delete('/:id', protect, deleteCourse);

function createCourse(req, res) {
  const { title, dept, credits } = req.body;
  // req.user was populated by protect middleware!
  res.status(201).json({ title, dept, credits, createdBy: req.user.id });
}`,
          table: {
            columns: ['Incoming Request Scenario', 'What protect Middleware Does', 'HTTP Response'],
            rows: [
              ['**No `Authorization` header**', '`authHeader` is `undefined` → fails `startsWith("Bearer ")`', '`401 Unauthorized` `{ error: "No token -- access denied" }`'],
              ['**Expired or tampered JWT**', '`jwt.verify()` throws `TokenExpiredError` / `JsonWebTokenError`', '`401 Unauthorized` `{ error: "Invalid or expired token" }`'],
              ['**Fresh, valid Bearer JWT**', 'Sets `req.user = decoded` → calls `next()` → `createCourse` runs', '`201 Created` `{ title, createdBy: 1 }`'],
            ],
          },
        },
        {
          slideRef: 'Slides 25–26',
          heading: '11. Testing Bearer Tokens in Postman & End-to-End Auth Lifecycle',
          body: 'In Postman, never type raw headers manually when testing JWTs — use the built-in **Authorization → Type: Bearer Token** tab, which formats `Authorization: Bearer <token>` with the mandatory single space automatically.',
          bullets: [
            '**8-Step Postman Auth Test (Slide 25):** *(1)* `POST /api/auth/register` → *(2)* `POST /api/auth/login` → *(3)* copy `token` string → *(4)* open `POST /api/courses` → *(5)* click **Authorization** tab → *(6)* select **Bearer Token** → *(7)* paste token → *(8)* click **Send** (`201 Created`).',
            '**7-Step End-to-End Flow (Slide 26):** `1. Register` *(hash pw)* → `2. 201 Created` → `3. Login` *(compare pw + sign JWT)* → `4. Client receives & stores JWT` → `5. Protected request sends Bearer token` → `6. protect verifies JWT & calls next()` → `7. Protected route returns JSON`.',
          ],
        },
        {
          slideRef: 'Slides 27–28',
          heading: '12. React Frontend Token Storage: localStorage vs. httpOnly Cookies',
          body: 'On the React frontend, SPAs commonly save the login token in `localStorage` and attach `Authorization: Bearer ${token}` on protected `fetch` calls — though `httpOnly` cookies offer stronger XSS protection in high-security production apps.',
          code: `// 1. After successful POST /api/auth/login in React:
const { token } = await response.json();
localStorage.setItem('token', token);

// 2. Sending a protected POST request from React:
const savedToken = localStorage.getItem('token');
const res = await fetch('http://localhost:3000/api/courses', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': \`Bearer \${savedToken}\`, // space after Bearer is mandatory!
  },
  body: JSON.stringify({ title: 'Cloud Computing', dept: 'CS' }),
});`,
          callout: {
            type: 'insight',
            title: 'localStorage vs. httpOnly Cookies Security Trade-Off',
            text: 'localStorage is convenient for React SPAs and Postman labs, but JavaScript injected via an XSS vulnerability can read localStorage.getItem("token"). In production banking/enterprise apps, storing JWTs in httpOnly, Secure, SameSite cookies prevents client-side JS from reading the token.',
          },
        },
        {
          slideRef: 'Slides 30–32',
          heading: '13. Chaining Role-Based Authorization (isAdmin -> 403 Forbidden)',
          body: 'Slide 32’s challenge completes the **AuthN + AuthZ** pair: after `protect` authenticates `req.user`, a second `isAdmin` middleware checks `req.user.role` and returns **`403 Forbidden`** if a non-admin tries to delete a course.',
          code: `// middleware/isAdmin.js — runs AFTER protect!
const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden: admin access required' });
  }
  next();
};

// Chain AuthN (protect -> 401) followed by AuthZ (isAdmin -> 403):
router.delete('/:id', protect, isAdmin, deleteCourse);`,
        },
      ],
      summary: [
        '**AuthN vs. AuthZ:** Authentication verifies *who you are* (`401 Unauthorized` on failure); Authorization verifies *what you may do* (`403 Forbidden` on failure).',
        '**Stateless JWTs:** require zero server session memory — every request verifies the token’s HMAC signature using `process.env.JWT_SECRET`.',
        '**Password security:** hash with `await bcrypt.hash(password, 10)` before saving and check with `await bcrypt.compare(plain, hash)` at login — **never** store plain-text passwords.',
        '**3-part JWT structure:** `header.payload.signature` — Header & Payload are **Base64-encoded (NOT encrypted!)**, so never place passwords or secrets in the payload.',
        '**`protect` middleware:** checks `Authorization: Bearer <token>`, calls `jwt.verify()`, attaches `req.user = decoded`, and calls `next()`.',
      ],
      quiz: [
        {
          id: 'nl13-q1',
          question: 'A student logs in with a valid JWT whose payload has role: "student", then sends DELETE /api/courses/5 to an admin-only endpoint. Which status code should the server return?',
          options: [
            '401 Unauthorized',
            '403 Forbidden',
            '404 Not Found',
            '204 No Content',
          ],
          answerIndex: 1,
          explanation:
            'AuthN succeeded (valid JWT), so 401 is wrong; AuthZ failed (insufficient role permission), which maps strictly to 403 Forbidden.',
        },
        {
          id: 'nl13-q2',
          question: 'Why must you NEVER include a user’s password or secret API key inside the payload passed to jwt.sign()?',
          options: [
            'Because jwt.sign() crashes when the payload object contains more than two keys or any string values',
            'Because the JWT header and payload are merely Base64-encoded (NOT encrypted) and can be decoded by anyone at jwt.io',
            'Because bcrypt can\'t hash strings stored inside JSON, so passwords in tokens are left unprotected',
            'Because localStorage automatically deletes any token that contains encrypted strings or secret keys',
          ],
          answerIndex: 1,
          explanation:
            'JWT signatures guarantee integrity (tamper detection), NOT confidentiality — anyone holding the token can decode its Base64 payload.',
        },
        {
          id: 'nl13-q3',
          question: 'In POST /api/auth/login (Slide 18), why do both "unknown email" and "wrong password" return the exact same 401 message: "Invalid email or password"?',
          options: [
            'To save 10 bytes of bandwidth',
            'To stop attackers learning which emails are registered',
            'Because bcrypt.compare() throws an error if messages differ',
            'Because Express caches 401 responses',
          ],
          answerIndex: 1,
          explanation:
            'Distinct error messages leak whether an email exists in the database; returning a uniform 401 message blocks account enumeration.',
        },
        {
          id: 'nl13-q4',
          question: 'How does the protect middleware extract the raw JWT string from req.headers.authorization when a client sends "Authorization: Bearer eyJhbGci..."?',
          options: [
            'Take req.headers.authorization.slice(0, 6), which returns the token part of the header',
            'Verify authHeader?.startsWith("Bearer ") and extract authHeader.split(" ")[1]',
            'Run JSON.parse(req.headers.authorization) and read the token property from the result',
            'Read req.query.bearer, because Express copies the Bearer token into the query string',
          ],
          answerIndex: 1,
          explanation:
            'Splitting "Bearer <token>" on a single space yields ["Bearer", "<token>"], so index [1] contains the raw JWT passed to jwt.verify().',
        },
        {
          "id": "nl13-q5",
          "question": "Why does bcrypt add a random salt before hashing each password?",
          "options": [
            "So the server can skip hashing entirely when the user logs in again",
            "So identical passwords produce different hashes in the database",
            "So the original password can be decrypted later using the stored salt",
            "So the stored hash is shorter and takes less space in the database"
          ],
          "answerIndex": 1,
          "explanation":
            "The salt is stored inside the bcrypt hash string. bcrypt.compare() reuses it to hash the login attempt and compare the results. Hashing is one-way, so nothing is ever decrypted."
        }
      ],
    },

    // =========================================================================
    // LECTURE 14 — NodeJS_L14_Mongoose (1).pdf (31 Slides)
    // =========================================================================
    {
      id: 'node-l14',
      labId: 'lab-node-l14',
      number: 'Lecture 14',
      totalSlides: 31,
      title: 'MongoDB Atlas & Mongoose ODM',
      subtitle:
        'Atlas cloud setup, mongoose.connect(), Schemas & validators, plural collection naming, async CRUD, bcrypt pre-save hooks, ObjectId ownership checks, and 403 vs 404',
      sections: [
        {
          slideRef: 'Slides 1–5',
          heading: '1. MongoDB Atlas Cloud Database & SQL-to-Mongoose Terminology',
          body: '**MongoDB Atlas** is a fully managed cloud document database *(free `M0` tier includes 512 MB storage)* that completes the **MERN stack**: `React Frontend` → `Express API` → `Mongoose ODM` → `MongoDB Atlas`. Unlike rigid SQL tables, MongoDB stores flexible JSON-like **BSON documents**.',
          table: {
            columns: ['Relational SQL Concept', 'MongoDB Concept', 'Mongoose ODM Equivalent'],
            rows: [
              ['Database', '**Database** (`webcoursedb`)', 'Database in `MONGO_URI`'],
              ['Table', '**Collection** (`courses`)', '**Model** (`Course`)'],
              ['Row / Record', '**Document** *(JSON/BSON object)*', 'Mongoose Document instance'],
              ['Column', '**Field** (`title`, `credits`)', 'Schema path / field definition'],
              ['Primary Key (`INT`)', '**`_id`** *(12-byte `ObjectId`)*', 'Auto-generated `_id` (`ObjectId`)'],
            ],
          },
        },
        {
          slideRef: 'Slides 6–7',
          heading: '2. Provisioning MongoDB Atlas: Cluster, DB User, IP Whitelist & MONGO_URI',
          body: 'Connecting an Express backend to MongoDB Atlas follows a deterministic **5-step cloud setup workflow**.',
          code: `# .env — paste the Node.js driver SRV connection string from Atlas "Connect":
PORT=3000
MONGO_URI=mongodb+srv://webcourseuser:<PASSWORD>@cluster0.abc12.mongodb.net/webcoursedb?retryWrites=true&w=majority
JWT_SECRET=webcourse-super-secret-key
FRONTEND_URL=http://localhost:5173`,
          bullets: [
            '**Step 1 — Free Cluster:** sign up at `mongodb.com/cloud/atlas` and provision a **Free `M0`** cluster.',
            '**Step 2 — Database Access User:** create a dedicated DB user (`webcourseuser` + password) — *this is separate from your Atlas website login!*',
            '**Step 3 — Network Access (IP Whitelist):** allow `0.0.0.0/0` (*Allow Access from Anywhere*) during class development, but **restrict to your production server’s static IP** when deploying live.',
            '**Step 4 & 5 — Copy SRV URI to `.env`:** replace `<PASSWORD>` and set the database name (`webcoursedb`) before `?retryWrites=true`.',
          ],
        },
        {
          slideRef: 'Slide 9',
          heading: '3. Connecting Express to Atlas (config/db.js) & process.exit(1)',
          body: 'Install `npm install mongoose` and isolate your connection logic inside `config/db.js`. Call `connectDB()` in `index.js` at startup — and **terminate the Node process (`process.exit(1)`)** immediately if the database is unreachable.',
          code: `// config/db.js
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Atlas connected');
  } catch (err) {
    console.error('DB connection failed:', err);
    process.exit(1); // Fail fast — stop server with non-zero failure code!
  }
};

module.exports = connectDB;

// index.js
require('dotenv').config();
const express   = require('express');
const connectDB = require('./config/db');

const app = express();
connectDB(); // Connect to MongoDB Atlas before serving traffic
app.use(express.json());`,
          callout: {
            type: 'warning',
            title: 'Why process.exit(1) Matters',
            text: 'If MONGO_URI has a typo or Atlas blocks your IP, letting Express keep listening without a database causes every single user request to hang or crash with 500 errors. Calling process.exit(1) fails fast so deployment platforms/nodemon alert you immediately.',
          },
        },
        {
          slideRef: 'Slides 11–12',
          heading: '4. Mongoose Schemas, Field Types & Built-In Validators',
          body: 'While MongoDB itself is schema-flexible, **Mongoose Schemas** enforce strict application-level types, defaults, string transformations, and validation rules before any document touches Atlas.',
          code: `// models/Course.js
const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Course title is required'],
      trim: true,
      minlength: [3, 'Title must be >= 3 chars'],
    },
    dept: {
      type: String,
      required: [true, 'Department is required'],
      trim: true,
      uppercase: true, // 'swe' -> stored as 'SWE' automatically!
    },
    credits: {
      type: Number,
      default: 3,
      min: [1, 'Credits must be >= 1'],
      max: [6, 'Credits cannot exceed 6'],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true } // Automatically manages createdAt & updatedAt Date fields!
);

module.exports = mongoose.model('Course', courseSchema);`,
          table: {
            columns: ['Schema Types (`type:`)', 'Common Validator / Modifier Options', 'Behavior'],
            rows: [
              ['`String`', '`required`, `trim`, `uppercase`, `lowercase`, `minlength`, `enum`', 'Sanitizes & validates text fields'],
              ['`Number`', '`required`, `default`, `min`, `max`', 'Enforces numeric bounds *(e.g. `1..6` credits)*'],
              ['`Boolean` / `Date`', '`default: true`, `{ timestamps: true }`', 'Flags & automatic `createdAt`/`updatedAt`'],
              ['`Schema.Types.ObjectId`', "`ref: 'User'`, `required: true`", 'Stores 12-byte foreign-key document reference'],
              ['`Array` (`[String]`)', '`default: []`', 'Stores ordered lists of tags or embedded items'],
            ],
          },
        },
        {
          slideRef: 'Slide 13',
          heading: '5. Compiling Models & Automatic Plural Collection Naming',
          body: '`mongoose.model(modelName, schema)` compiles a Schema into a queryable **Model class**. Pass the **singular PascalCase** name — Mongoose automatically converts it to **lowercase plural** in MongoDB Atlas!',
          code: `const Course   = mongoose.model('Course', courseSchema);   // -> Atlas collection: 'courses'
const Student  = mongoose.model('Student', studentSchema); // -> Atlas collection: 'students'
const Category = mongoose.model('Category', catSchema);    // -> Atlas collection: 'categories'`,
          bullets: [
            'Exam Trap: Calling `mongoose.model("Course", courseSchema)` creates/queries the **`courses`** collection *(including smart English pluralization like `"Category"` → `"categories"`)*!',
          ],
        },
        {
          slideRef: 'Slide 15',
          heading: '6. Reading Documents: Course.find() & Course.findById()',
          body: 'Every Mongoose query is asynchronous, so wrap route handlers in `async (req, res, next)` with `try / catch -> next(err)`. Pass a filter object to `Course.find(filter)` to support optional `req.query` filtering.',
          code: `const Course = require('../models/Course');

// GET /api/courses  AND  GET /api/courses?dept=SWE
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.dept) {
      filter.dept = req.query.dept.toUpperCase();
    }
    const courses = await Course.find(filter);
    res.status(200).json(courses);
  } catch (err) {
    next(err);
  }
});

// GET /api/courses/:id — Read one document by MongoDB _id
router.get('/:id', async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }
    res.status(200).json(course);
  } catch (err) {
    next(err); // Catches CastError when :id is not a valid 24-hex ObjectId!
  }
});`,
        },
        {
          slideRef: 'Slide 16',
          heading: '7. Creating Documents with Course.create() & Input Sanitisation',
          body: '`Course.create(data)` is shorthand for `new Course(data).save()` — **both** execute Mongoose schema validators and `pre("save")` hooks before inserting into Atlas.',
          code: `// POST /api/courses (Protected — sets user: req.user.id)
router.post('/', protect, async (req, res, next) => {
  try {
    let { title, dept, credits } = req.body;

    // Reject missing OR whitespace-only strings ("   ")
    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Title cannot be empty or whitespace' });
    }
    if (!dept || !dept.trim()) {
      return res.status(400).json({ error: 'Dept cannot be empty or whitespace' });
    }

    const course = await Course.create({
      title: title.trim(),
      dept: dept.trim().toUpperCase(),
      credits: credits || 3,
      user: req.user.id, // Owner ID decoded by protect middleware!
    });

    res.status(201).json(course);
  } catch (err) {
    next(err);
  }
});`,
        },
        {
          slideRef: 'Slides 17–18',
          heading: '8. Updating (findByIdAndUpdate) & Deleting (findByIdAndDelete)',
          body: 'When updating with `Course.findByIdAndUpdate(id, data, options)`, **always pass `{ new: true, runValidators: true }`** — otherwise Mongoose returns the *old* pre-update document and skips schema validation!',
          code: `// PUT /api/courses/:id — Find -> Check Ownership -> Update with options
router.put('/:id', protect, async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }
    if (course.user.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Not authorised to update this course' });
    }

    const updated = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,           // Return the UPDATED document (default false returns OLD!)
      runValidators: true, // Enforce min/max/required schema validators on update!
    });
    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/courses/:id — Find -> Check Ownership -> Delete
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ error: 'Course not found' });
    if (course.user.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Not authorised to delete' });
    }
    await Course.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Course deleted successfully' });
  } catch (err) {
    next(err);
  }
});`,
          callout: {
            type: 'warning',
            title: 'findByIdAndUpdate Defaults Trap',
            text: 'By default in Mongoose, findByIdAndUpdate() returns the OLD document BEFORE the update AND disables schema validators! Always pass { new: true, runValidators: true }.',
          },
        },
        {
          slideRef: 'Slide 19',
          heading: '9. Mongoose CRUD Quick Reference & Chainable Query Modifiers',
          body: 'Mongoose queries can be chained with `.sort()`, `.limit()`, and `.select()` before `await` to shape database results efficiently on the server.',
          code: `// 1. Filter + Sort newest first (-1) + Limit to 10 docs
const recentSwe = await Course.find({ dept: 'SWE' })
  .sort({ createdAt: -1 })
  .limit(10);

// 2. Include ONLY specific fields:
const summary = await Course.findById(id).select('title dept credits');

// 3. Exclude internal fields with minus (-) prefix:
const clean = await Course.findById(id).select('-__v -user');

// 4. Fast server-side counting & existence checks:
const count  = await Course.countDocuments({ dept: 'SWE' });
const exists = await Course.exists({ title: 'Web App Dev' });`,
        },
        {
          slideRef: 'Slides 21–22',
          heading: '10. User Model: select: false, bcrypt pre-save Hook & Code 11000',
          body: 'Moving `bcrypt.hash()` into a Mongoose **`pre("save")` hook** guarantees passwords are hashed automatically whenever a `User` document is created or changes its password — while `select: false` hides the hash from normal queries.',
          code: `// models/User.js
const mongoose = require('mongoose');
const bcrypt   = require('bcrypt');

const userSchema = new mongoose.Schema(
  {
    name:     { type: String, required: true, trim: true },
    email:    { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 8, select: false }, // hidden by default!
    role:     { type: String, enum: ['student', 'staff', 'admin'], default: 'student' },
  },
  { timestamps: true }
);

// MUST use regular 'async function (next)' so 'this' binds to the User document!
userSchema.pre('save', async function (next) {
  // CRITICAL: skip re-hashing if user only updated name/email!
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

module.exports = mongoose.model('User', userSchema);

// In POST /register -> catch MongoDB duplicate unique email error code 11000:
// if (err.code === 11000) return res.status(400).json({ error: 'Email already registered' });

// In POST /login -> explicitly re-include hidden password field for bcrypt.compare():
// const user = await User.findOne({ email }).select('+password');`,
          bullets: [
            'Exam Trap 1: **Never use an arrow function** `async (next) =>` in `userSchema.pre("save", ...)` — arrow functions do not bind `this` to the Mongoose document!',
            'Exam Trap 2: Without `if (!this.isModified("password")) return next();`, editing a user’s `name` and calling `.save()` **double-hashes** the already-hashed password, locking the user out forever!',
            'Exam Trap 3: Because `password` has `select: false`, `POST /login` **must** chain `.select("+password")` or `user.password` will be `undefined` during `bcrypt.compare()`!',
          ],
        },
        {
          slideRef: 'Slides 24–25',
          heading: '11. Ownership Check Pattern (ObjectId.toString()) & 404 Before 403',
          body: 'To stop User B from editing or deleting User A’s courses, store `user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }` on creation and verify ownership on `PUT`/`DELETE`.',
          code: `// Step 1: Fetch document FIRST (check 404 before 403!)
const course = await Course.findById(req.params.id);
if (!course) {
  return res.status(404).json({ error: 'Course not found' });
}

// Step 2: Compare Mongoose ObjectId (.toString()!) against JWT string id
if (course.user.toString() !== req.user.id) {
  return res.status(403).json({ error: 'Forbidden: you do not own this resource' });
}`,
          callout: {
            type: 'warning',
            title: 'Two Critical Exam Traps: .toString() & 404-Before-403',
            text: '1) course.user is a Mongoose ObjectId object whereas req.user.id (decoded from JWT) is a string — comparing course.user !== req.user.id WITHOUT .toString() is ALWAYS true and blocks even the rightful owner! 2) Always check !course (404) BEFORE ownership (403) so you never leak private document existence.',
          },
        },
        {
          slideRef: 'Slide 26',
          heading: '12. Refactoring In-Memory Arrays (L11) to Persistent MongoDB (L14)',
          body: 'Notice how clean your Express architecture remains when upgrading from Lecture 11’s volatile array to Lecture 14’s persistent cloud database: URLs, status codes, and Postman tests stay identical while volatile array ops become `await Course.*` calls.',
          table: {
            columns: ['Operation', 'Lecture 11 (In-Memory Array)', 'Lecture 14 (Persistent Mongoose)'],
            rows: [
              ['**Read all**', '`res.json(courses)`', '`await Course.find(filter)`'],
              ['**Read one**', '`courses.find(c => c.id === parseInt(id))`', '`await Course.findById(req.params.id)`'],
              ['**Create**', '`courses.push({ id: nextId++, ... })`', '`await Course.create({ ...data, user: req.user.id })`'],
              ['**Update**', '`courses[index] = { ... }`', '`await Course.findByIdAndUpdate(id, body, { new: true, runValidators: true })`'],
              ['**Delete**', '`courses = courses.filter(c => c.id !== id)`', '`await Course.findByIdAndDelete(req.params.id)`'],
            ],
          },
        },
        {
          slideRef: 'Slides 27, 29–31',
          heading: '13. End-to-End Postman + Atlas Verification Workflow',
          body: 'Verify your full MERN backend across all 8 steps in Postman while inspecting live documents in the **MongoDB Atlas → Browse Collections** dashboard.',
          bullets: [
            '**Steps 1–4:** run `npm run dev` *(confirm `MongoDB Atlas connected`)* → `POST /api/auth/register` *(inspect hashed `users` doc in Atlas)* → `POST /api/auth/login` *(copy JWT)* → `POST /api/courses` with Bearer token *(inspect `_id`, `user`, `createdAt` in `courses`)*.',
            '**Steps 5–8:** `GET /api/courses` → `PUT /api/courses/:id` as owner (`200`) → register/login a **second user** and attempt `PUT`/`DELETE` on User 1’s course to confirm **`403 Forbidden`** → `DELETE /api/courses/:id` as User 1 (`200`).',
          ],
        },
      ],
      summary: [
        '**MongoDB Atlas & `connectDB()`:** provision an `M0` cluster, DB user, and IP whitelist, store `MONGO_URI` in `.env`, connect before serving requests, and call `process.exit(1)` on connection failure.',
        '**Schemas & Models:** `mongoose.model("Course", courseSchema)` maps singular `"Course"` to the lowercase plural **`courses`** collection and enforces `required`, `trim`, `uppercase`, `default`, `min`/`max`, and `timestamps: true`.',
        '**Async CRUD:** use `find()`, `findById()`, `create()`, `findByIdAndUpdate(id, data, { new: true, runValidators: true })`, and `findByIdAndDelete(id)`.',
        '**`User` `pre("save")` hook:** use a regular `function`, check `if (!this.isModified("password")) return next()`, set `select: false` on `password`, re-select `.select("+password")` on login, and handle `err.code === 11000` on duplicate email.',
        '**Ownership & `404` vs `403`:** check `!course` (`404 Not Found`) *before* comparing `course.user.toString() !== req.user.id` (`403 Forbidden`).',
      ],
      quiz: [
        {
          id: 'nl14-q1',
          question: 'When you compile const Category = mongoose.model("Category", categorySchema), what collection name does Mongoose create in MongoDB Atlas?',
          options: [
            'Category',
            'categories',
            'categorys_table',
            'CategoryCollection',
          ],
          answerIndex: 1,
          explanation:
            'Mongoose lowercases and pluralizes the singular model name passed to mongoose.model() ("Course" -> "courses", "Category" -> "categories").',
        },
        {
          id: 'nl14-q2',
          question: 'Why should you ALWAYS pass { new: true, runValidators: true } as the third argument to Course.findByIdAndUpdate(id, req.body, ...)?',
          options: [
            'Without it, Mongoose deletes the document and inserts a brand-new copy with a different _id instead',
            'By default, findByIdAndUpdate returns the stale pre-update document AND skips schema validators like min/max',
            'Without it, MongoDB Atlas stores a second version of the document and charges for the extra storage',
            'It converts the ObjectId into an integer so the updated document can be found again with findById',
          ],
          answerIndex: 1,
          explanation:
            'new: true returns the freshly updated document to the client, and runValidators: true enforces schema validation rules on update.',
        },
        {
          id: 'nl14-q3',
          question: 'In models/User.js, password has select: false and a pre("save") bcrypt hook. Which TWO details are required so login and profile updates work properly?',
          options: [
            'Check this.isModified("password") in pre("save"), AND use .select("+password") at login',
            'Use an arrow function () => in pre("save") so this works, AND delete the password field after login',
            'Call bcrypt.hashSync() inside GET /courses, AND set select: true so the hash is always returned',
            'Catch err.code === 404 on duplicate emails, AND hash the password again inside every update route',
          ],
          answerIndex: 0,
          explanation:
            'isModified("password") prevents re-hashing an existing hash on non-password saves, and .select("+password") includes the hidden hash when verifying login credentials.',
        },
        {
          id: 'nl14-q4',
          question: 'Why does if (course.user !== req.user.id) ALWAYS fail ownership checks even for the user who created the course?',
          options: [
            'course.user is an ObjectId, not a string',
            'JWT tokens remove user IDs from req.user',
            'MongoDB changes _id on every GET request',
            '!== can\'t compare strings in Node.js',
          ],
          answerIndex: 0,
          explanation:
            'Strict inequality between an Object instance (ObjectId) and a primitive string is always true; convert course.user.toString() first.',
        },
        {
          "id": "nl14-q5",
          "question": "What does await Course.findById(id) resolve to when no document has that (valid) id?",
          "options": [
            "null, so the route must check if (!course) and return a 404 itself",
            "It throws a 404 error, which Express sends automatically",
            "An empty array [], so the route must check its length",
            "undefined, after Mongoose prints a warning to the console"
          ],
          "answerIndex": 0,
          "explanation":
            "findById and findOne resolve to null when nothing matches (find() resolves to []). Express doesn't know the document is missing, so you must return res.status(404) yourself."
        }
      ],
    },
    // =========================================================================
    // LECTURE 15 — NodeJS_L15_FullStack.pdf (31 Slides)
    // =========================================================================
    {
      id: 'node-l15',
      labId: 'lab-node-l15',
      number: 'Lecture 15',
      totalSlides: 31,
      title: 'Full-Stack Integration & Deployment',
      subtitle:
        'The complete MERN picture, an authFetch() utility with a global 401 handler, Vite environment variables, a Chart.js study-hours chart, deploying to Render & Vercel, production CORS, and the post-deploy checklist',
      sections: [
        {
          slideRef: 'Slides 4–5',
          heading: '1. The Complete MERN Picture — React (Vercel) → Express (Render) → MongoDB (Atlas)',
          body:
            'A full-stack MERN app is three layers that each have **one clear job**. The **React** frontend (hosted on Vercel) owns the UI, the logged-in user and the JWT inside `AuthContext`. The **Express** backend (hosted on Render) checks CORS, verifies the token with `protect`, and runs the routes. **MongoDB Atlas** stores the documents, reached through Mongoose models.',
          table: {
            columns: ['Layer', 'Hosted on', 'Responsibility', 'Key pieces'],
            rows: [
              ['React (frontend)', '**Vercel**', 'Pages, state, the logged-in user and token', '`AuthContext`, `authFetch()`, Dashboard, Courses'],
              ['Express (backend)', '**Render**', 'CORS, authentication, business routes', '`cors({ origin })`, `protect`, `/api/auth`, `/api/courses`'],
              ['MongoDB (database)', '**Atlas**', 'Persistent storage', 'Mongoose models `User`, `Course`; `find`, `create`, `update`'],
            ],
          },
          callout: {
            type: 'insight',
            title: 'What travels between the layers',
            text: 'React → Express: an HTTP request with `fetch` + `Authorization: Bearer <token>`. Express → MongoDB: a Mongoose query. MongoDB → Express → React: documents, sent back as JSON.',
          },
        },
        {
          slideRef: 'Slide 6',
          heading: '2. Full-Stack Data Flow — One Request, Start to Finish',
          body:
            'Follow one click on **“Add Course”** through every layer. The request goes down the stack (steps 1–4) and the response comes back up in reverse.',
          bullets: [
            '**Request 1 — React:** the user clicks “Add Course”; the component calls `authFetch("/api/courses", { method: "POST", ... })`.',
            '**Request 2 — authFetch():** sends the HTTP request with the JWT in the `Authorization: Bearer` header.',
            '**Request 3 — Express:** the `protect` middleware verifies the JWT and attaches `req.user`.',
            '**Request 4 — Mongoose:** `Course.create({ ..., user: req.user.id })` writes the document to Atlas.',
            '**Response:** Mongoose returns the document → Express sends `201` + JSON → `authFetch()` resolves the promise → React updates state and re-renders.',
          ],
        },
        {
          slideRef: 'Slide 8',
          heading: '3. authFetch() — Injecting the Bearer Token Automatically',
          body:
            'Instead of writing `Authorization: Bearer ${token}` in every `fetch()` call, `authFetch()` is a **wrapper** that builds the full URL from the API base, adds `Content-Type` and the `Authorization` header for you, and handles `401` in **one** place. Every API call in the app goes through it — uniform and **DRY**.',
          code:
            "// src/utils/authFetch.js\nconst BASE_URL = import.meta.env.VITE_API_URL; // e.g. http://localhost:3000\n\nexport const createAuthFetch = (token, logout, navigate) => {\n  return async (endpoint, options = {}) => {\n    // 1. Build the full URL\n    const url = `${BASE_URL}${endpoint}`;\n\n    // 2. Merge headers: always add Authorization + Content-Type\n    const headers = {\n      'Content-Type': 'application/json',\n      ...(token ? { Authorization: `Bearer ${token}` } : {}),\n      ...(options.headers || {}),\n    };\n\n    const response = await fetch(url, { ...options, headers });\n\n    // 3. Global 401 handler: token expired or invalid\n    if (response.status === 401) {\n      logout();          // clear AuthContext + localStorage\n      navigate('/login'); // redirect to the login page\n      return;            // stop processing (callers check `if (res)`)\n    }\n\n    return response;     // 200 / 201 / 400 / ... returned normally\n  };\n};",
          callout: {
            type: 'tip',
            title: 'Why a factory (createAuthFetch)?',
            text: 'authFetch needs the current token plus logout() and navigate(), which live in React. The factory receives them once (inside AuthProvider) and returns a ready-to-use function.',
          },
        },
        {
          slideRef: 'Slide 9',
          heading: '4. Sharing authFetch Through AuthContext & Using It in a Page',
          body:
            '`AuthProvider` keeps `token` and `user` in state (initialised from `localStorage`, so a refresh keeps you logged in), creates `authFetch` with `createAuthFetch(token, logout, navigate)`, and shares it through the context value. Any page then reads it with `const { authFetch } = useAuth()`.',
          code:
            "// src/context/AuthContext.jsx\nimport { createContext, useContext, useState } from 'react';\nimport { useNavigate } from 'react-router-dom';\nimport { createAuthFetch } from '../utils/authFetch';\n\nconst AuthContext = createContext();\n\nexport function AuthProvider({ children }) {\n  const [token, setToken] = useState(() => localStorage.getItem('token'));\n  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'));\n  const navigate = useNavigate();\n\n  const login = (tok, u) => {\n    setToken(tok); setUser(u);\n    localStorage.setItem('token', tok);\n    localStorage.setItem('user', JSON.stringify(u));\n  };\n  const logout = () => {\n    setToken(null); setUser(null);\n    localStorage.removeItem('token');\n    localStorage.removeItem('user');\n  };\n\n  const authFetch = createAuthFetch(token, logout, navigate);\n\n  return (\n    <AuthContext.Provider value={{ user, token, login, logout, authFetch }}>\n      {children}\n    </AuthContext.Provider>\n  );\n}\n\nexport const useAuth = () => useContext(AuthContext);\n\n// src/pages/CoursesPage.jsx — using it\nconst { authFetch } = useAuth();\nuseEffect(() => {\n  const load = async () => {\n    const res = await authFetch('/api/courses');\n    if (res) setCourses(await res.json()); // res is undefined after a 401\n  };\n  load();\n}, []);",
          callout: {
            type: 'warning',
            title: 'AuthProvider must sit inside <BrowserRouter>',
            text: 'AuthProvider calls useNavigate(), and router hooks only work inside a router — so App.jsx renders <BrowserRouter><AuthProvider>…</AuthProvider></BrowserRouter> (Slide 26).',
          },
        },
        {
          slideRef: 'Slide 10',
          heading: '5. The Global 401 Handler — Expired Token Flow',
          body:
            'JWTs **expire** (for example after 7 days). Without a handler the user just sees broken pages whose data never loads, and every component would need its own `401` check. Because **every** request goes through `authFetch()`, one check catches them all: `logout()` clears the context and `localStorage`, `navigate("/login")` redirects, and the user logs in again to get a fresh token.',
          bullets: [
            '`authFetch("/api/courses")` → Express answers **`401 Unauthorized`** (token expired).',
            '`logout()` → clears `token`, `user` and `localStorage`.',
            '`navigate("/login")` → the user logs in again and receives a new token.',
            '`return;` stops processing — callers write `if (res) { ... }` before reading the body.',
          ],
        },
        {
          slideRef: 'Slide 12',
          heading: '6. Vite Environment Variables — VITE_API_URL',
          body:
            'Vite exposes environment variables to the browser under **`import.meta.env`** (always as strings). Only variables that start with **`VITE_`** are exposed — anything else is never sent to the browser, which prevents accidentally leaking server secrets. Vite injects the values **at build time**, so the same code calls `localhost` in development and the live API in production.',
          code:
            '# frontend/.env (development)\nVITE_API_URL=http://localhost:3000\n\n# frontend/.env.production\nVITE_API_URL=https://webcourse-api.onrender.com\n\n// src/utils/authFetch.js\nconst BASE_URL = import.meta.env.VITE_API_URL;\n// development: "http://localhost:3000"\n// production:  "https://webcourse-api.onrender.com"',
          callout: {
            type: 'warning',
            title: 'The VITE_ prefix is mandatory',
            text: 'Without the VITE_ prefix the variable is undefined in the browser. Restart `npm run dev` after editing .env — Vite reads it only when it starts. Never put secrets (JWT_SECRET, MONGO_URI) in the frontend .env: everything VITE_ ends up inside the public bundle.',
          },
        },
        {
          slideRef: 'Slide 14',
          heading: '7. Chart.js Step 1 — Installing react-chartjs-2 & Registering Components',
          body:
            '**react-chartjs-2** gives you React components (`<Bar />`, `<Line />`, ...) for **Chart.js**, the most popular charting library. Before drawing any chart you must **register** the pieces it needs with `ChartJS.register(...)` — this enables tree-shaking, so only the chart parts you use end up in the bundle.',
          code:
            "$ npm install react-chartjs-2 chart.js\n\n// src/components/StudyHoursChart.jsx\nimport { Bar } from 'react-chartjs-2';\nimport {\n  Chart as ChartJS,\n  CategoryScale, // X-axis labels (categories)\n  LinearScale,   // Y-axis numbers\n  BarElement,    // the actual bars\n  Title,         // chart title\n  Tooltip,       // hover tooltips\n  Legend,        // legend (dataset labels)\n} from 'chart.js';\n\n// Register ALL required components ONCE (top level of the module)\nChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);",
        },
        {
          slideRef: 'Slides 15–16',
          heading: '8. Chart.js Steps 2–3 — The data Object, options & Rendering <Bar />',
          body:
            'The `data` prop has **`labels`** (the X-axis categories) and **`datasets`** (one object per data series, each with a `label`, a `data` array holding **one value per label**, and style properties). The `options` prop controls behaviour: `responsive`, the legend position, the title, and axis settings.',
          code:
            "const studyData = {\n  labels: ['WEB 101', 'SWE 321', 'CS 401', 'MATH 201', 'ENGL 101'], // X-axis\n  datasets: [\n    {\n      label: 'Study Hours per Week',\n      data: [12, 8, 10, 6, 4],              // one number per label\n      backgroundColor: 'rgba(54, 162, 235, 0.7)',\n      borderWidth: 1,\n    },\n  ],\n};\n\nconst options = {\n  responsive: true,                         // resize with the container\n  plugins: {\n    legend: { position: 'top' },\n    title: { display: true, text: 'Study Hours per Subject (FR8)' },\n  },\n  scales: {\n    y: { beginAtZero: true, title: { display: true, text: 'Hours / Week' } },\n    x: { title: { display: true, text: 'Subject' } },\n  },\n};\n\nexport default function StudyHoursChart() {\n  return (\n    <div style={{ maxWidth: '600px', margin: '0 auto' }}>\n      <Bar data={studyData} options={options} />\n    </div>\n  );\n}",
        },
        {
          slideRef: 'Slide 17',
          heading: '9. Chart.js Step 4 — Live Data From the API',
          body:
            'Replace the static numbers with real data: fetch `GET /api/schedule/hours` through `authFetch()` inside `useEffect`, then **transform** the API array into the Chart.js shape with `.map()`. Calling `setChartData(...)` triggers a re-render that draws the chart; show a loading message while `chartData` is still `null`.',
          code:
            "// API returns: [{ subject: 'WEB 101', hours: 12 }, { subject: 'SWE 321', hours: 8 }, ...]\nexport default function StudyHoursChart() {\n  const { authFetch } = useAuth();\n  const [chartData, setChartData] = useState(null);\n\n  useEffect(() => {\n    const load = async () => {\n      const res = await authFetch('/api/schedule/hours');\n      if (!res) return;\n      const records = await res.json();\n      // Transform API data into the Chart.js shape\n      setChartData({\n        labels: records.map((r) => r.subject),\n        datasets: [{\n          label: 'Study Hours / Week',\n          data: records.map((r) => r.hours),\n          backgroundColor: 'rgba(54, 162, 235, 0.7)',\n        }],\n      });\n    };\n    load();\n  }, []);\n\n  if (!chartData) return <p>Loading chart...</p>;\n  return <Bar data={chartData} options={options} />;\n}",
        },
        {
          slideRef: 'Slide 19',
          heading: '10. Deploying the Express Backend to Render',
          body:
            '**Render** builds and deploys Node.js apps straight from GitHub. It provides HTTPS, environment variables and **auto-deploy on every push** — the standard choice for an Express API.',
          bullets: [
            'Sign up at **render.com** (free tier) → **New Web Service** → connect your GitHub repository.',
            'Root Directory: `backend/` · Build Command: `npm install` · Start Command: `npm start`.',
            'Environment tab: add `MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`, `PORT=10000` (and `FRONTEND_URL`, Slide 21).',
            'Result: a live API such as `https://webcourse-api.onrender.com`, connected to MongoDB Atlas through `MONGO_URI`.',
          ],
          code:
            'MONGO_URI=mongodb+srv://...\nJWT_SECRET=webcourse-super-secret-key\nNODE_ENV=production\nPORT=10000',
        },
        {
          slideRef: 'Slide 20',
          heading: '11. Deploying the Vite React Frontend to Vercel',
          body:
            '**Vercel** is the recommended host for Vite React apps: it auto-detects Vite, runs `npm run build`, and serves the static files from a global CDN. Environment variables set in the Vercel dashboard are **injected at build time**.',
          bullets: [
            'Sign up at **vercel.com** → **Add New Project** → import your GitHub repository.',
            'Root Directory: `frontend/` — Vercel detects the Vite framework automatically.',
            'Environment Variables: `VITE_API_URL=https://webcourse-api.onrender.com` (your Render URL).',
            'Click **Deploy** → Vercel runs `npm run build` → live app such as `https://webcourse-app.vercel.app`.',
          ],
        },
        {
          slideRef: 'Slide 21',
          heading: '12. CORS in Production — Allow the Vercel Origin',
          body:
            'In production the browser calls your API from the Vercel domain, so the backend must allow **that** origin. Keep the origin in an environment variable, `FRONTEND_URL`: `http://localhost:5173` in development (`.env`), `https://webcourse-app.vercel.app` in production (Render dashboard).',
          code:
            "const cors = require('cors');\n\napp.use(cors({\n  origin: process.env.FRONTEND_URL,\n  // 'https://webcourse-app.vercel.app' in prod\n  // 'http://localhost:5173'         in dev\n  credentials: true,\n}));",
          callout: {
            type: 'warning',
            title: 'Redeploy after changing an environment variable',
            text: 'CORS must be the first middleware, before all routes. With the wrong origin every browser fetch fails with a CORS error — even though the API works fine in Postman. On Render, changing an env variable does NOT redeploy automatically: click Manual Deploy, then test from the live Vercel URL.',
          },
        },
        {
          slideRef: 'Slide 22',
          heading: '13. The Post-Deploy Checklist & Common Production Bugs',
          body:
            'Check the **backend** first: Render build logs should show `MongoDB Atlas connected` and `Server running on port ...`, then test the live API in Postman (`register → 201`, `login → 200 { token }`, `GET /api/courses` with the Bearer token → `200`). Then check the **frontend** with DevTools → Network open: register (201), log in (JWT in the response), create a course (201), open the Dashboard (chart renders), refresh (data persists from Atlas), log out (redirected to `/login`).',
          table: {
            columns: ['Symptom in production', 'Likely cause', 'Fix'],
            rows: [
              ['Browser says **CORS blocked**', '`FRONTEND_URL` on Render does not match the Vercel URL', 'Set the exact origin, then Manual Deploy'],
              ['**401 on every call**', '`VITE_API_URL` is wrong (or the token is not sent)', 'Fix the Vercel env variable and redeploy'],
              ['**404 when refreshing** a page like `/courses`', 'Vercel looks for a real file at that path (SPA routing)', 'Add a `vercel.json` rewrite rule that sends all paths to `index.html`'],
            ],
          },
        },
        {
          slideRef: 'Slides 24–25',
          heading: '14. Full Wiring — Dashboard & Courses Pages',
          body:
            'Both pages follow the same pattern: get `authFetch` (and `user`) from `useAuth()`, load data in `useEffect`, derive values during render, and update state immutably after a successful `POST`.',
          code:
            "// src/pages/Dashboard.jsx — derived summary from /api/courses\nconst { user, authFetch } = useAuth();\nconst [summary, setSummary] = useState(null);\nuseEffect(() => {\n  const load = async () => {\n    const res = await authFetch('/api/courses');\n    if (!res) return;\n    const courses = await res.json();\n    setSummary({\n      totalCourses: courses.length,\n      totalCredits: courses.reduce((sum, c) => sum + c.credits, 0),\n    });\n  };\n  load();\n}, []);\n// <h1>Welcome, {user?.name}</h1> ... {summary && <p>Total credits: {summary.totalCredits}</p>} ... <StudyHoursChart />\n\n// src/pages/CoursesPage.jsx — create a course\nconst handleAdd = async (e) => {\n  e.preventDefault();\n  const res = await authFetch('/api/courses', { method: 'POST', body: JSON.stringify(form) });\n  if (res && res.ok) {\n    const newCourse = await res.json();\n    setCourses((prev) => [...prev, newCourse]);   // immutable add\n    setForm({ title: '', dept: '', credits: 3 }); // reset the form\n  }\n};",
        },
        {
          slideRef: 'Slide 26',
          heading: '15. App Routing & the Final Frontend Folder Structure',
          body:
            '`App.jsx` wraps everything in `<BrowserRouter>` then `<AuthProvider>`. `/login` and `/register` are public; the Dashboard, Courses and Schedule pages are wrapped in `<PrivateRoute>`.',
          code:
            "// src/App.jsx\n<BrowserRouter>\n  <AuthProvider>\n    <Routes>\n      {/* Public routes */}\n      <Route path=\"/login\" element={<LoginPage />} />\n      <Route path=\"/register\" element={<RegisterPage />} />\n      {/* Protected routes */}\n      <Route path=\"/\" element={<PrivateRoute><Dashboard /></PrivateRoute>} />\n      <Route path=\"/courses\" element={<PrivateRoute><CoursesPage /></PrivateRoute>} />\n      <Route path=\"/schedule\" element={<PrivateRoute><SchedulePage /></PrivateRoute>} />\n    </Routes>\n  </AuthProvider>\n</BrowserRouter>\n\n/* frontend/\n     src/\n       context/AuthContext.jsx\n       utils/authFetch.js\n       components/PrivateRoute.jsx, StudyHoursChart.jsx, Navbar.jsx\n       pages/LoginPage.jsx, RegisterPage.jsx, Dashboard.jsx, CoursesPage.jsx, SchedulePage.jsx\n       App.jsx, main.jsx\n     .env          <- VITE_API_URL (local)\n     .gitignore    <- .env */",
        },
        {
          slideRef: 'Slides 27 & 29',
          heading: '16. The Complete Project FR Map (FR1–FR9) & Concept Map',
          body:
            'The course project is complete when every functional requirement is wired end to end.',
          table: {
            columns: ['FR', 'Requirement', 'Layer'],
            rows: [
              ['FR1', 'User registration', 'Auth'],
              ['FR2', 'User login & JWT', 'Auth'],
              ['FR3', 'Logout + global 401 handler', 'Auth'],
              ['FR4', '`AuthContext` + `authFetch()`', 'Auth'],
              ['FR5', 'Courses CRUD', 'Data'],
              ['FR6', 'Ownership check (403)', 'Data'],
              ['FR7', 'Schedule / timetable', 'Data'],
              ['FR8', 'Study-hours chart (Chart.js)', 'Data'],
              ['FR9', 'Full deployment: Vercel (React) + Render (Express) + Atlas (MongoDB)', 'Deploy'],
            ],
          },
        },
      ],
      summary: [
        '**The MERN layers:** React (Vercel) → Express (Render) → Mongoose → MongoDB Atlas — each layer has one clear responsibility.',
        '**`authFetch()`** wraps `fetch()` to add `Authorization: Bearer {token}` automatically, so no component writes that header by hand.',
        '**Global 401 handler:** inside `authFetch`, a `401` calls `logout()` and `navigate("/login")` — expired tokens are handled in one place.',
        '**Vite env variables** must start with `VITE_` to reach the browser as `import.meta.env.VITE_API_URL`; they are injected at build time.',
        '**react-chartjs-2:** install → import → `ChartJS.register(...)` → build `{ labels, datasets }` → `<Bar data={...} options={...} />`; map API arrays into that shape for live data.',
        '**Deploy:** backend to Render (GitHub, `MONGO_URI`, `JWT_SECRET`, `FRONTEND_URL`), frontend to Vercel (`VITE_API_URL` = the Render URL).',
        '**Production CORS:** set the backend origin to the Vercel URL via `FRONTEND_URL`, then trigger a manual redeploy on Render.',
        '**Post-deploy:** test the API with Postman, then the live app with DevTools → Network (register, login, create, chart, refresh, logout).',
      ],
      quiz: [
        {
          id: 'nl15-q1',
          question: 'What is the main purpose of an authFetch() wrapper in the React frontend?',
          options: [
            'To store the JWT in a cookie instead of localStorage',
            'To add the Authorization: Bearer header (and Content-Type) to every API call and handle 401 in one place',
            'To make fetch() requests synchronous',
            'To replace Express routes on the frontend',
          ],
          answerIndex: 1,
          explanation:
            'authFetch builds the URL from the API base, injects the Bearer token automatically, and runs the global 401 check — so no component repeats that code.',
        },
        {
          id: 'nl15-q2',
          question: 'Inside authFetch, the API answers 401 Unauthorized because the token expired. What should happen?',
          options: [
            'Retry the same request forever until it succeeds',
            'Show the raw JSON error in an alert and keep the old token',
            'Call logout() to clear the token and user, then navigate("/login")',
            'Silently return an empty array to the component',
          ],
          answerIndex: 2,
          explanation:
            'The global 401 handler clears AuthContext and localStorage, redirects to /login, and returns early; the user logs in again to get a fresh token.',
        },
        {
          id: 'nl15-q3',
          question: 'A Vite frontend .env file contains API_URL=http://localhost:3000. Why is import.meta.env.API_URL undefined in the browser?',
          options: [
            'Vite only exposes variables whose names start with VITE_',
            'Environment variables only work in production builds',
            '.env files must be inside src/',
            'import.meta.env only works in Node.js',
          ],
          answerIndex: 0,
          explanation:
            'Only VITE_-prefixed variables are exposed to client code (as import.meta.env.VITE_API_URL). The rule stops server secrets from leaking into the public bundle. Restart Vite after editing .env.',
        },
        {
          id: 'nl15-q4',
          question: 'Why must a react-chartjs-2 bar chart call ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)?',
          options: [
            'To connect the chart to the Express API',
            'Chart.js only includes the pieces you register (tree-shaking), so the scales, bars, title, tooltip and legend must be registered before <Bar /> can draw',
            'To make the chart responsive',
            'Registration converts the data object into JSON',
          ],
          answerIndex: 1,
          explanation:
            'Chart.js is tree-shakeable: CategoryScale draws the X-axis labels, LinearScale the Y-axis numbers, BarElement the bars, and Title/Tooltip/Legend the UI. Register them once at the top of the module.',
        },
        {
          id: 'nl15-q5',
          question: 'The deployed app works in Postman, but every fetch from https://webcourse-app.vercel.app is “blocked by CORS”. What is the fix?',
          options: [
            'Remove the protect middleware',
            'Change VITE_API_URL to http://localhost:3000',
            'Set FRONTEND_URL on Render to the exact Vercel URL used by cors({ origin }), then trigger a manual redeploy',
            'Move the React app to Render',
          ],
          answerIndex: 2,
          explanation:
            'Browsers enforce CORS (Postman does not). The backend must allow the Vercel origin, read from process.env.FRONTEND_URL — and Render needs a manual deploy after an env-variable change.',
        },
      ],
    },
  ],

  // ===========================================================================
  // DEDICATED PRACTICAL LABS (1 Multi-Task Lab per Lecture: Labs 1–5 / L10–L14)
  // ===========================================================================
  labs: require('./labs/nodejs'), // story, steps and starter/solution files live in labs/nodejs/

  // ===========================================================================
  // CHEAT SHEET, EXAM TRAPS & MODULE QUIZ
  // ===========================================================================
  quickTable: {
    title: 'Complete Node.js, Express, JWT & Mongoose Reference Matrix (All 5 Decks · 166 Slides)',
    columns: ['API / Pattern', 'Deck & Slide', 'Engineering Purpose & Exam Rule'],
    rows: [
      ['`fs.readFile()` vs `fs.readFileSync()`', 'L10 · Slides 10–11', 'Non-blocking Event Loop callback vs thread-blocking sync I/O *(never block inside routes!)*'],
      ['`module.exports` / `require()`', 'L10 · Slides 13–16', 'CommonJS module system (`./` required for local files; cached as singleton on first load)'],
      ['`npm start` vs `npm run dev`', 'L10 · Slides 21–24', '`start`/`test` omit `run` (`node index.js`); custom `dev` requires `npm run dev` (`nodemon`)'],
      ['`require("dotenv").config()`', 'L10 · Slides 26–28', 'Line 1 of `index.js`: loads `.env` into `process.env` *(keep `.env` & `node_modules/` in `.gitignore`!)*'],
      ['REST Plural Nouns + HTTP Verbs', 'L11 · Slides 9–10', '`GET` (`200`), `POST` (`201`), `PUT` (`200`), `DELETE` (`200`/`204`) on `/api/courses` *(never `/getCourses`)*'],
      ['`req.params` / `req.query` / `req.body`', 'L11 · Slides 12–15', '`:id` path string *(use `parseInt`)* / `?dept=SWE` filter / JSON body *(requires `express.json()`)*'],
      ['`express.Router()` + `app.use(prefix, r)`', 'L11 · Slides 24–26', 'Modular route mini-app: `/api/courses` mount + `/:id` router path = `/api/courses/:id`'],
      ['`(req, res, next)` & `next(err)`', 'L12 · Slides 5–8, 22', '`next()` advances pipeline; `next(err)` skips all normal middlewares straight to `errorHandler`'],
      ['`cors({ origin: process.env.FRONTEND_URL })`', 'L12 · Slides 13–15', 'Adds `Access-Control-Allow-Origin` so browsers allow cross-origin React `fetch` *(Postman ignores CORS)*'],
      ['6-Step `index.js` Pipeline Order', 'L12 · Slides 24–26', '`1. cors` → `2. express.json` → `3. logger` → `4. routes` → `5. 404` → `6. errorHandler(err, req, res, next)`'],
      ['`401 Unauthorized` vs `403 Forbidden`', 'L13 · Slide 5', '`401` = AuthN failure *(missing/expired login)*; `403` = AuthZ failure *(logged in, lacks permission)*'],
      ['`bcrypt.hash(pw, 10)` & `bcrypt.compare()`', 'L13 · Slides 8–9', 'One-way salted password hashing (~100ms at 10 rounds) & constant-time login verification'],
      ['`jwt.sign()` & `jwt.verify()`', 'L13 · Slides 11–15', 'Signs/verifies `header.payload.signature` *(payload is Base64, NOT encrypted — never store passwords!)*'],
      ['`Authorization: Bearer <token>` (`protect`)', 'L13 · Slides 21–25', 'Checks `startsWith("Bearer ")`, splits `split(" ")[1]`, verifies JWT, and sets `req.user = decoded`'],
      ['`mongoose.model("Course", schema)`', 'L14 · Slides 11–13', 'Compiles schema & maps singular `"Course"` to lowercase plural **`courses`** collection in Atlas'],
      ['`findByIdAndUpdate(id, data, opts)`', 'L14 · Slides 17–19', 'Always pass `{ new: true, runValidators: true }` to return updated doc and enforce schema rules'],
      ['`userSchema.pre("save", async function)`', 'L14 · Slides 21–22', 'Check `if (!this.isModified("password")) return next()` + chain `.select("+password")` in `/login`'],
      ['`course.user.toString() !== req.user.id`', 'L14 · Slides 24–25', 'Check `!course` (`404`) FIRST, then convert `ObjectId` via `.toString()` before checking ownership (`403`)'],
    ],
  },
  examTraps: [
    'Even `setTimeout(fn, 0)` runs AFTER synchronous code because the Event Loop waits until the Call Stack is completely empty.',
    'Writing `npm dev` fails — custom npm scripts require `npm run dev` (only built-in aliases like `npm start` and `npm test` omit `run`).',
    'Never commit `node_modules/` or `.env` to Git; commit `package.json` and a safe placeholder `.env.example` instead.',
    '`req.params.id` is ALWAYS a string (`"42"`) — comparing `c.id === req.params.id` against numeric IDs returns `false` without `parseInt()` / `Number()`.',
    'Forgetting `app.use(express.json())` before routes (or omitting `Content-Type: application/json` in Postman) leaves `req.body` as `undefined`.',
    'If an Express middleware neither calls `next()` nor sends a response (`res.json`/`res.send`), the client request hangs until timeout.',
    'Express detects global error handlers strictly by `fn.length === 4`: removing unused `next` from `(err, req, res, next)` breaks error catching completely!',
    'Postman and `curl` are NEVER blocked by CORS because the Same-Origin Policy is enforced exclusively by web browsers.',
    'JWT headers and payloads are Base64Url-encoded, NOT encrypted — anyone can decode them at `jwt.io`, so NEVER put passwords or secrets inside a JWT payload.',
    'Confusing `401` and `403`: missing/expired token is `401 Unauthorized` (AuthN); valid token belonging to the wrong user/role is `403 Forbidden` (AuthZ).',
    'In `userSchema.pre("save")`, NEVER use an arrow function (loses `this`), ALWAYS guard with `this.isModified("password")`, and chain `.select("+password")` in `/login`.',
    'In Mongoose ownership checks, check `!doc` (`404`) BEFORE ownership (`403`), and ALWAYS call `doc.user.toString() !== req.user.id` because `doc.user` is an `ObjectId` object!',
  ],
  moduleQuiz: [
    {
      id: 'nm-1',
      question: 'Which object or module is available in Node.js backends (Lecture 10) but does NOT exist in sandboxed Browser JavaScript?',
      options: [
        'window.document',
        'fs and process.env',
        'localStorage',
        'alert() and confirm()',
      ],
      answerIndex: 1,
      explanation:
        'Node.js runs directly on the server OS with fs, http, path, and process.env, whereas window, document, alert, and localStorage are browser-only Web APIs.',
    },
    {
      "id": "nm-2",
      "question": "How do you protect ONLY the DELETE route with a protect middleware?",
      "options": [
        "router.delete(\"/:id\", deleteCourse(protect));",
        "router.delete(\"/:id\", protect, deleteCourse);",
        "app.use(protect); at the top of index.js",
        "protect.delete(\"/:id\");"
      ],
      "answerIndex": 1,
      "explanation":
        "Express accepts several handler functions per route and runs them in order, so a middleware can guard individual routes."
    },
    {
      id: 'nm-3',
      question: 'In Lecture 12, what happens when an async Mongoose route catches an unexpected database exception and calls next(err)?',
      options: [
        'Express runs the next normal GET route in the file',
        'Express skips to the 4-parameter error handler',
        'Express automatically retries the MongoDB query three times',
        'The browser disables CORS',
      ],
      answerIndex: 1,
      explanation:
        'Passing any truthy argument to next(err) switches Express onto the error track, bypassing normal handlers and invoking the 4-argument global error middleware.',
    },
    {
      "id": "nm-4",
      "question": "In await bcrypt.hash(password, 10), what does the 10 mean?",
      "options": [
        "The maximum password length in characters",
        "The salt rounds (cost factor) of the hash",
        "The minutes before the stored hash expires",
        "The number of hashes kept for each user"
      ],
      "answerIndex": 1,
      "explanation":
        "Each extra round doubles the work. 10–12 is a common balance between security and login speed."
    },
    {
      "id": "nm-5",
      "question": "Which Mongoose call returns every course that matches a filter object?",
      "options": [
        "Course.findById(filter)",
        "Course.countDocuments(filter)",
        "Course.find(filter)",
        "Course.create(filter)"
      ],
      "answerIndex": 2,
      "explanation": "find(filter) returns an array of matching documents; findById looks up a single document by its _id (Lecture 14)."
    },
    {
      "id": "nm-6",
      "question": "Which statement about unique: true in a Mongoose schema is TRUE?",
      "options": [
        "It trims whitespace and lowercases the value",
        "It creates a unique index (duplicates fail with 11000)",
        "It is a validator that throws a ValidationError",
        "It makes the field required, like required: true"
      ],
      "answerIndex": 1,
      "explanation":
        "Because unique is an index, a duplicate email shows up as a duplicate-key error (code 11000) that the route should turn into a friendly 400 or 409 response."
    },
    {
      "id": "nm-7",
      "question": "Which header does a client use to send a JWT to a protected route?",
      "options": [
        "Content-Type: jwt <token>",
        "Cookie: authorization=<token>",
        "X-Token: Bearer <token>",
        "Authorization: Bearer <token>"
      ],
      "answerIndex": 3,
      "explanation": "The protect middleware reads Authorization: Bearer <token> and verifies the token (Lecture 13)."
    },
    {
      "id": "nm-8",
      "question": "Why is node_modules listed in .gitignore?",
      "options": [
        "It contains your passwords and API keys from .env",
        "It is very large and can be rebuilt at any time with npm install",
        "npm refuses to install packages unless it is ignored",
        "Git can't store JavaScript files that are minified"
      ],
      "answerIndex": 1,
      "explanation":
        "package.json and package-lock.json are enough to recreate node_modules. Secrets belong in .env, which should also be ignored."
    },
    {
      "id": "nm-9",
      "question": "What is the difference between dependencies and devDependencies?",
      "options": [
        "They are the same; npm just uses two names",
        "devDependencies are only needed during development",
        "dependencies are only used for running tests",
        "devDependencies are always installed globally"
      ],
      "answerIndex": 1,
      "explanation":
        "Install dev-only tools with npm install --save-dev so production installs can skip them."
    },
    {
      "id": "nm-10",
      "question": "What does res.json(data) do in Express?",
      "options": [
        "Parses the request body",
        "Saves the data to MongoDB",
        "Sends data as a JSON response",
        "Logs the data to the console"
      ],
      "answerIndex": 2,
      "explanation":
        "res.json() is the standard way to send API responses and is often chained after res.status(code)."
    },
    {
      "id": "nm-11",
      "question": "For GET /api/courses?dept=SWE, where does Express put the value \"SWE\"?",
      "options": [
        "req.params.dept",
        "req.query.dept",
        "req.body.dept",
        "req.headers.dept"
      ],
      "answerIndex": 1,
      "explanation": "Query-string pairs after ? are parsed into req.query; :id path segments go to req.params (Lecture 11, Slide 14)."
    },
    {
      "id": "nm-12",
      "question": "Which HTTP method is conventionally used to partially update an existing record?",
      "options": [
        "PATCH",
        "GET",
        "DELETE",
        "POST"
      ],
      "answerIndex": 0,
      "explanation":
        "REST maps GET to read, POST to create, PUT/PATCH to update, and DELETE to remove."
    },
    {
      "id": "nm-13",
      "question": "What does app.listen(PORT, () => console.log(\"Running\")) do?",
      "options": [
        "It starts the HTTP server on that port and runs the callback once the server is listening",
        "It connects the app to MongoDB using the PORT value and logs Running",
        "It registers a GET / route that responds with the text Running",
        "It restarts the server automatically whenever a file in the project changes"
      ],
      "answerIndex": 0,
      "explanation":
        "app.listen() is usually the last line of index.js. Restarting on file changes is nodemon's job, not Express's."
    },
    {
      "id": "nm-14",
      "question": "What is the morgan package used for?",
      "options": [
        "Hashing passwords",
        "Handling CORS",
        "Logging HTTP requests",
        "Connecting to MongoDB"
      ],
      "answerIndex": 2,
      "explanation":
        "morgan is ready-made request-logging middleware, a production replacement for a hand-written logger."
    },
    {
      "id": "nm-15",
      "question": "Which configuration lets ONLY the React dev server at http://localhost:5173 call the API?",
      "options": [
        "app.use(cors({ origin: \"*\" }));",
        "res.header(\"Allow-Origin\", \"React\");",
        "app.use(cors()); // no options",
        "app.use(cors({ origin: \"http://localhost:5173\" }))"
      ],
      "answerIndex": 3,
      "explanation":
        "Passing a specific origin whitelists it. cors() with no options allows every origin."
    },
    {
      "id": "nm-16",
      "question": "A request to a protected route has no Authorization header at all. Which status should be returned?",
      "options": [
        "500 Internal Server Error",
        "401 Unauthorized",
        "404 Not Found",
        "403 Forbidden"
      ],
      "answerIndex": 1,
      "explanation":
        "401 means \"not authenticated\". 403 means authenticated but not allowed."
    },
    {
      "id": "nm-17",
      "question": "What does jwt.verify(token, secret) do when the token's exp time has passed?",
      "options": [
        "It deletes the user account",
        "It renews the token automatically",
        "It returns the payload as usual",
        "It throws a TokenExpiredError"
      ],
      "answerIndex": 3,
      "explanation":
        "Wrap jwt.verify in try/catch. Both expired and tampered tokens throw errors."
    },
    {
      "id": "nm-18",
      "question": "What does jwt.sign(payload, secret, { expiresIn: \"1d\" }) do?",
      "options": [
        "It signs a token that expires one day after it is issued",
        "It deletes the user account automatically one day after login",
        "It makes the token valid only on the first day of each month",
        "It encrypts the payload so it can't be read for one whole day"
      ],
      "answerIndex": 0,
      "explanation":
        "Short lifetimes limit the damage if a token is stolen, because jwt.verify() rejects it once exp has passed."
    },
    {
      "id": "nm-19",
      "question": "What happens when Course.create({}) is called and the schema marks title as required: true?",
      "options": [
        "It saves title as null",
        "Mongoose rejects with a ValidationError",
        "It saves an empty document",
        "MongoDB fixes the document automatically"
      ],
      "answerIndex": 1,
      "explanation":
        "Schema validators run before the write. Catch ValidationError and return 400 Bad Request with the message."
    },
    {
      "id": "nm-20",
      "question": "What does the { timestamps: true } schema option do?",
      "options": [
        "It records the time of every query run against the model",
        "It deletes documents automatically after a set amount of time",
        "It automatically adds and maintains createdAt and updatedAt fields",
        "It adds a time-based index on _id to make queries faster"
      ],
      "answerIndex": 2,
      "explanation":
        "Mongoose sets createdAt on insert and updates updatedAt on every save or update."
    }
  ],
};
