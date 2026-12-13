// backend/data/curriculum/react.js — Complete React Module (Lectures 1–9: Every Slide Covered + 9 Dedicated Labs)

module.exports = {
  "slug": "react",
  "title": "React Single Page Applications (v19 & Router v6)",
  "shortLabel": "React",
  "accent": "#0891b2",
  "lecturesLabel": "Lectures 14–22 (All 9 Decks · 338 Slides)",
  "summary": "Master all 9 React decks slide-by-slide: declarative UIs, Virtual DOM reconciliation, ES6 modules, Vite, JSX rules, conditional rendering, lists & stable keys, props & children, callback props, useState & functional updaters, lifting state & immutable arrays, controlled forms & validation, useEffect + async fetch + cleanup, Context API, and React Router v6.",
  "highlights": [
    "Virtual DOM, Vite, JSX & components with props",
    "useState, lifting state up & immutable updates",
    "Controlled forms, validation & useEffect data fetching",
    "Context API & React Router v6 navigation"
  ],
  "lectures": [
    {
      "id": "react-l1",
      "labId": "lab-react-l1",
      "number": "Lecture 1",
      "title": "React Introduction, Virtual DOM, ES Modules & Vite",
      "subtitle": "What React is, history from 2011 to v19, declarative vs imperative UI, Virtual DOM reconciliation, ES6 named/default exports, Vite setup, JSX fundamentals, and SPA vs MPA architecture",
      "totalSlides": 38,
      "estimatedTime": "45 min",
      "sections": [
        {
          "slideRef": "Slides 1–6",
          "heading": "1. What Is React & Evolution Timeline (2011 to React 19)",
          "body": "**React** *(also written `React.js` or `ReactJS`)* is an open-source **JavaScript library** created by **Jordan Walke**, a software engineer at Facebook, for building fast, interactive user interfaces. Unlike full MVC frameworks, React focuses strictly on the **View layer** *(the \"V\" in MVC)* and powers applications at Facebook, Instagram, Netflix, Airbnb, WhatsApp, and X/Twitter.",
          "table": {
            "columns": [
              "Year",
              "Milestone",
              "Significance"
            ],
            "rows": [
              [
                "2011",
                "Facebook Newsfeed",
                "Jordan Walke deploys the first internal prototype at Facebook"
              ],
              [
                "2013",
                "Open-Sourced (v0.3.0)",
                "Publicly released at JSConf US in May 2013 (the slide, quoting W3Schools, says July 2013)"
              ],
              [
                "2015",
                "React Native",
                "Brings the React component model to native iOS & Android apps"
              ],
              [
                "2016",
                "React Fiber",
                "Core reconciliation engine rewrite for incremental rendering performance"
              ],
              [
                "2018–2019",
                "React Hooks (v16.8)",
                "Announced in 2018 (the year on the slide) and released in v16.8 in February 2019 — `useState` and `useEffect` let function components own state"
              ],
              [
                "2022",
                "React 18",
                "Adds Concurrent Rendering and automatic state batching"
              ],
              [
                "2024",
                "React 19",
                "Latest stable release (December 2024) with modern compiler & actions"
              ]
            ]
          },
          "callout": {
            "type": "insight",
            "title": "Library vs. Full Framework",
            "text": "W3Schools notes that while React is casually called a front-end framework, it is technically a UI library responsible solely for rendering the View layer — you pair it with tools like Vite and React Router as needed."
          }
        },
        {
          "slideRef": "Slides 7–8",
          "heading": "2. Why React? Vanilla DOM vs. Component Architecture",
          "body": "In **Vanilla JavaScript**, growing UIs become fragile because state is scattered across globals and every data change requires manual, error-prone DOM lookups. **React** splits the interface into independent, reusable **components** that own their state and let React synchronize the DOM automatically.",
          "code": "// VANILLA JS — You tell the browser HOW to update step-by-step:\n// HTML: <p id=\"msg\">Hello</p> <button id=\"btn\">Click</button>\nlet count = 0;\nconst msg = document.getElementById('msg');\nconst btn = document.getElementById('btn');\nbtn.addEventListener('click', () => {\n  count++;\n  msg.textContent = 'Clicked ' + count + ' times'; // manual DOM patch!\n});\n\n// REACT — You describe WHAT the UI should look like for current state:\nimport { useState } from 'react';\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <>\n      <p>Clicked {count} times</p>\n      <button onClick={() => setCount(count + 1)}>Click</button>\n    </>\n  );\n}",
          "bullets": [
            "Vanilla JS pitfalls at scale: manually tracking which DOM node to touch when state changes is slow, repetitive, and lacks a standard reuse model.",
            "Component advantage: write a self-contained UI piece once (`<Counter />`) and drop multiple isolated instances anywhere in your app."
          ]
        },
        {
          "slideRef": "Slides 10–11",
          "heading": "3. Declarative vs. Imperative Programming",
          "body": "**Imperative programming** is like giving *turn-by-turn driving directions* — you script every step (`createElement`, `textContent`, `appendChild`, plus removing stale nodes later). **Declarative programming** is like giving a GPS your *destination* — you declare what the UI should look like for a given `user` or `isActive` value, and React figures out how to mutate the DOM.",
          "code": "// IMPERATIVE: Step-by-step DOM instructions\nfunction showWelcome(user) {\n  const el = document.createElement('h2');\n  el.textContent = 'Welcome, ' + user;\n  el.style.color = 'green';\n  document.getElementById('app').appendChild(el);\n  // What if 'user' changes? You must manually remove old 'el' and append a new one!\n}\n\n// DECLARATIVE: Describe the target UI outcome\nfunction Welcome({ user }) {\n  return <h2 style={{ color: 'green' }}>Welcome, {user}</h2>;\n  // When 'user' changes, React updates the DOM text node automatically!\n}",
          "table": {
            "columns": [
              "Aspect",
              "Imperative (Vanilla DOM)",
              "Declarative (React JSX)"
            ],
            "rows": [
              [
                "Mental Model",
                "Specify HOW to mutate the UI step by step",
                "Specify WHAT the final UI should look like"
              ],
              [
                "Analogy",
                "Turn-by-turn street directions",
                "Entering a destination into GPS"
              ],
              [
                "DOM Updates",
                "Manual (`createElement`, `classList`, `removeChild`)",
                "Automatic when props or state change"
              ]
            ]
          },
          "callout": {
            "type": "tip",
            "title": "React's Core Contract",
            "text": "Update the state — React updates the DOM. In idiomatic React code, you never touch document.getElementById or mutate DOM nodes by hand."
          }
        },
        {
          "slideRef": "Slides 13–14",
          "heading": "4. Inside the Virtual DOM vs. Real Browser DOM",
          "body": "Manipulating the browser’s **Real DOM** directly is expensive because every change can trigger **layout recalculation (reflow)** and **pixel repainting**. Instead, React maintains a **Virtual DOM** — a lightweight *JavaScript object tree in memory* mirroring the real DOM — and applies changes there first.",
          "table": {
            "columns": [
              "Feature",
              "Real Browser DOM",
              "React Virtual DOM"
            ],
            "rows": [
              [
                "Update Speed",
                "Slow — triggers layout reflow & repaint",
                "Fast — pure JavaScript object in memory"
              ],
              [
                "Location",
                "Inside the browser rendering engine",
                "In JavaScript heap memory only"
              ],
              [
                "When Updated",
                "Immediately on every imperative call",
                "Only when component state or props change"
              ],
              [
                "Scope of Update",
                "Often re-renders entire subtrees",
                "Patches ONLY the specific diffed nodes"
              ],
              [
                "Side Effects",
                "Expensive layout recalculation & paint",
                "None — plain JS object comparison"
              ],
              [
                "Developer Control",
                "Manual (`document.getElementById`)",
                "Fully automated by React"
              ]
            ]
          }
        },
        {
          "slideRef": "Slide 15",
          "heading": "5. How Virtual DOM Reconciliation & Diffing Work",
          "body": "**Reconciliation** is React’s 4-step algorithm for keeping the browser DOM synchronized with application state while performing the **minimum possible real DOM operations**.",
          "bullets": [
            "Step 1 — Initial Render: React renders your component tree into an in-memory **Virtual DOM tree** and paints the initial Real DOM.",
            "Step 2 — State Change: When state updates, React generates a brand-new **Virtual DOM tree** representing the updated UI.",
            "Step 3 — Diff Algorithm: React compares *(diffs)* the new Virtual DOM tree against the previous Virtual DOM snapshot.",
            "Step 4 — Patch Real DOM: React calculates the minimal patch and updates **only** the changed nodes in the Real DOM."
          ],
          "callout": {
            "type": "insight",
            "title": "500-Item List Benchmark",
            "text": "Imagine a list of 500 <li> items where just ONE item’s text changes. Reconciliation pinpoints that single changed node and updates only that one <li> in the browser DOM — leaving the other 499 untouched."
          }
        },
        {
          "slideRef": "Slides 17–18",
          "heading": "6. Organizing Code with ES6 Named & Default Exports",
          "body": "Without modules, cramming code into one file leads to global variable collisions and unmaintainable spaghetti. **ES6 Modules** give every `.js` or `.jsx` file its own **isolated scope**; only explicitly exported identifiers are visible outside via `import` and `export`.",
          "code": "// 1. NAMED EXPORTS — person.js (0, 1, or MANY per file)\nexport const name = 'Jesse';\nexport const age = 40;\n// (Or export together at bottom: export { name, age };)\n\n// Must import using EXACT exported names inside curly braces { }:\nimport { name, age } from './person.js';\n\n// 2. DEFAULT EXPORT — message.js (AT MOST ONE per file!)\nconst message = () => 'Hello from message.js!';\nexport default message;\n\n// Import WITHOUT curly braces, using ANY local identifier you like:\nimport myMsg from './message.js';",
          "table": {
            "columns": [
              "Export Type",
              "Max Per File",
              "Import Braces `{ }`?",
              "Can Rename Directly on Import?"
            ],
            "rows": [
              [
                "Named Export (`export const x`)",
                "Unlimited",
                "Yes — `import { x } from ...`",
                "No — must match exact name (unless using `as`)"
              ],
              [
                "Default Export (`export default App`)",
                "Only ONE",
                "No — `import App from ...`",
                "Yes — importer chooses any local name"
              ]
            ]
          }
        },
        {
          "slideRef": "Slide 19",
          "heading": "7. Combining Default & Named Exports in React Components",
          "body": "By **React convention**, each component file uses **one default export** for the primary component itself and **named exports** for companion constants or utility functions.",
          "code": "// Greeting.jsx — Default component + Named helper & constant\nexport const COURSE = 'WEB 101';\n\nexport function formatName(name) {\n  return name.trim().toUpperCase();\n}\n\nfunction Greeting({ name }) {\n  return (\n    <h1>\n      Hello, {formatName(name)}! Welcome to {COURSE}.\n    </h1>\n  );\n}\nexport default Greeting;\n\n// App.jsx — Importing both in one or two statements:\nimport Greeting, { COURSE, formatName } from './Greeting';\n\nfunction App() {\n  return (\n    <div>\n      <Greeting name=\"ahmed\" />\n      <p>Course: {COURSE}</p>\n      <p>{formatName('sara')}</p>\n    </div>\n  );\n}\nexport default App;",
          "bullets": [
            "Browser output: renders `Hello, AHMED! Welcome to Web Development.`, `Course: WEB 101`, and `SARA`.",
            "Exam Trap: Wrapping a default export in braces (`import { Greeting } from \"./Greeting\"`) fails unless `Greeting` was also exported as a named export!"
          ]
        },
        {
          "slideRef": "Slides 21–22",
          "heading": "8. Modern React Tooling with Vite & Dev Server Workflow",
          "body": "Once **Node.js (v18+)** is installed *(verify with `node -v` and `npm -v`)*, **Vite** is the modern build tool recommended for new React projects, replacing the slow, deprecated Webpack-based *Create React App (CRA)*.",
          "code": "# Step 1: Scaffold a new React project with Vite\nnpx create-vite my-react-app --template react\n\n# Step 2: Enter project folder and install npm packages\ncd my-react-app\nnpm install\n\n# Step 3: Launch the local development server (HMR enabled)\nnpm run dev\n# -> VITE v6.x ready in ~217 ms at http://localhost:5173/",
          "table": {
            "columns": [
              "Tool",
              "Status",
              "Role & Characteristics"
            ],
            "rows": [
              [
                "Create React App (CRA)",
                "Deprecated",
                "Legacy Webpack bundler; slow cold server start and heavy builds"
              ],
              [
                "Vite",
                "Recommended",
                "Uses native browser ES modules for instant startup & ultra-fast HMR"
              ],
              [
                "Next.js",
                "Advanced",
                "Full-stack React framework with server-side rendering & routing"
              ]
            ]
          },
          "callout": {
            "type": "tip",
            "title": "Hot Module Replacement (HMR)",
            "text": "With Vite running at http://localhost:5173, saving any .jsx file injects your code changes directly into the live browser tab in milliseconds without losing current state."
          }
        },
        {
          "slideRef": "Slide 23",
          "heading": "9. Anatomy of a Vite + React Project (`index.html`, `main.jsx`, `App.jsx`)",
          "body": "A freshly scaffolded Vite project separates static public assets, React source components inside `src/`, and top-level build configuration.",
          "code": "// Project Folder Layout:\n// my-react-app/\n// ├── node_modules/     <- Installed npm dependencies\n// ├── public/           <- Static files served as-is (vite.svg)\n// ├── src/\n// │   ├── assets/       <- Imported images/icons (react.svg)\n// │   ├── App.css       <- Styles for App component\n// │   ├── App.jsx       <- Top-level React component you edit\n// │   ├── index.css     <- Global stylesheet\n// │   └── main.jsx      <- JS entry point mounting React into #root\n// ├── index.html        <- Single HTML shell containing <div id=\"root\">\n// ├── package.json      <- Scripts & dependency manifest\n// └── vite.config.js    <- Vite bundler configuration\n\n// src/main.jsx:\nimport { StrictMode } from 'react';\nimport { createRoot } from 'react-dom/client';\nimport App from './App.jsx';\n\ncreateRoot(document.getElementById('root')).render(\n  <StrictMode>\n    <App />\n  </StrictMode>\n);",
          "bullets": [
            "`index.html` is the **only HTML file** in the project and contains an empty `<div id=\"root\"></div>` mount container.",
            "`<StrictMode>` is a development-only helper wrapper that warns about unsafe lifecycles and impure renders."
          ]
        },
        {
          "slideRef": "Slides 25–26",
          "heading": "10. JSX Compilation & The Three Core Syntax Rules",
          "body": "**JSX (JavaScript XML)** lets you write HTML-like markup directly inside JavaScript. Browsers **never** execute raw JSX — Vite/Babel compiles every JSX tag into plain `React.createElement(type, props, ...children)` calls before the code runs.",
          "code": "// JSX syntactic sugar:\nconst title = <h1>Hello</h1>;\n// Compiles via Vite / Babel into plain JS:\nconst compiled = React.createElement('h1', {}, 'Hello');\n\n// RULE 1: Return ONE top-level root element (use <div> or Fragment <>...</>)\n// WRONG: return (<h1>Title</h1> <p>Paragraph</p>); // SyntaxError!\nreturn (\n  <>\n    {/* RULE 2: Self-close ALL void tags (<img />, <br />, <input />) */}\n    <img src=\"logo.png\" alt=\"logo\" />\n    <br />\n    {/* RULE 3: Use className instead of reserved JS keyword 'class' */}\n    <div className=\"card\">Content</div>\n  </>\n);",
          "callout": {
            "type": "warning",
            "title": "Why Fragments <>...</> Beat Extra <div> Wrappers",
            "text": "Fragments (<>...</>) satisfy JSX’s single-root rule without injecting an unnecessary extra <div> node into the real browser DOM (keeping CSS Flexbox/Grid layouts clean)."
          }
        },
        {
          "slideRef": "Slides 27–28",
          "heading": "11. Embedding JavaScript Expressions `{}` & First Functional Component",
          "body": "A **functional component** is a plain JavaScript function whose name starts with a **capital letter (PascalCase)** and returns JSX. Inside JSX, curly braces `{ }` evaluate any valid **JavaScript expression** and render its result.",
          "code": "function StudentCard() {\n  const name = 'Ahmed';\n  const gpa = 3.8;\n  const year = new Date().getFullYear();\n  const isHonor = gpa >= 3.7;\n\n  return (\n    <div className=\"card\">\n      {/* JSX comments use curly braces + block comment syntax */}\n      <h2>{name}</h2>\n      <p>GPA: {gpa}</p>\n      <p>Year: {year}</p>\n      <p>Status: {isHonor ? 'Honor Roll' : 'Regular'}</p>\n      <p>Score: {gpa * 25}%</p>\n    </div>\n  );\n}\nexport default StudentCard;",
          "bullets": [
            "Valid inside `{ }`: variables (`{name}`), math (`{gpa * 25}`), ternaries (`{isHonor ? \"A\" : \"B\"}`), and function/method calls (`{new Date().toDateString()}`).",
            "NEVER place raw statements (`if`, `for`, `while`, `let x = 1`) directly inside `{ }` — statements do not evaluate to a value!",
            "Four Component Rules: **PascalCase name** (`StudentCard`), **single root JSX element**, **`export default`** for reuse, and render as `<StudentCard />`."
          ]
        },
        {
          "slideRef": "Slides 29 & 35–36",
          "heading": "12. Composing Component Trees (`Header`, `Footer`, `CourseCard`)",
          "body": "Complex React UIs are built by **composing** small, focused components inside parent components, forming a hierarchical **component tree** rooted at `<App />`.",
          "code": "// src/components/CourseCard.jsx\nexport const DEPT = 'Software Engineering'; // named export\n\nfunction CourseCard({ code, title, credits }) {\n  const isCore = credits >= 3;\n  return (\n    <div className=\"card\">\n      <h2>{code}: {title}</h2>\n      <p>Credits: {credits}</p>\n      <p>Type: {isCore ? 'Core' : 'Elective'}</p>\n      <p>Dept: {DEPT}</p>\n    </div>\n  );\n}\nexport default CourseCard; // default export\n\n// src/App.jsx — Composing Header, CourseCards, and Footer:\nimport Header from './Header';\nimport Footer from './Footer';\nimport CourseCard, { DEPT } from './components/CourseCard';\n\nfunction App() {\n  return (\n    <div>\n      <Header />\n      <main>\n        <h1>Dept. of {DEPT}</h1>\n        <CourseCard code=\"WEB101\" title=\"Web App Dev\" credits={3} />\n        <CourseCard code=\"SWE401\" title=\"Software Design\" credits={2} />\n      </main>\n      <Footer />\n    </div>\n  );\n}\nexport default App;",
          "bullets": [
            "Component tree hierarchy: `<App />` sits at the root and renders `<Header />`, `<main>` *(with two `<CourseCard />` instances)*, and `<Footer />`.",
            "`WEB101` (`credits={3}`) renders `Type: Core`, while `SWE401` (`credits={2}`) renders `Type: Elective` from the exact same component template."
          ]
        },
        {
          "slideRef": "Slides 31–33",
          "heading": "13. Single Page Applications (SPA) vs. Multi-Page Applications (MPA)",
          "body": "A **Single Page Application (SPA)** loads **one single HTML shell** (`index.html`) from the server on the initial visit and dynamically swaps components via JavaScript as users navigate — delivering a fluid, desktop-like experience *(e.g., Gmail, Netflix, LinkedIn, Airbnb)*.",
          "code": "<!-- index.html — The ONLY HTML document fetched from the server -->\n<!DOCTYPE html>\n<html>\n  <head><title>My SPA</title></head>\n  <body>\n    <!-- Starts empty; React injects and updates the entire UI here -->\n    <div id=\"root\"></div>\n    <script type=\"module\" src=\"/src/main.jsx\"></script>\n  </body>\n</html>",
          "table": {
            "columns": [
              "Dimension",
              "Multi-Page Application (MPA)",
              "Single Page Application (SPA)"
            ],
            "rows": [
              [
                "Page Loads",
                "Full browser reload on every link click",
                "Loaded ONCE; JavaScript swaps views seamlessly"
              ],
              [
                "Navigation Speed",
                "Slower — re-fetches HTML/CSS/JS each page",
                "Instant after initial JS bundle download"
              ],
              [
                "Server Role",
                "Renders complete HTML per route",
                "Serves one HTML shell + JSON API endpoints"
              ],
              [
                "Routing",
                "Server-side URL handling",
                "Client-side routing in browser (React Router)"
              ]
            ]
          }
        }
      ],
      "summary": [
        "**React** *(created by Jordan Walke at Facebook, open-sourced 2013, now v19)* is a declarative **UI library** focused exclusively on the **View layer**.",
        "**Virtual DOM reconciliation** diffs the new in-memory Virtual DOM tree against the previous snapshot and patches **only changed nodes** in the Real DOM.",
        "Use **one default export** per component file (`import App from \"./App\"`) and **named exports** with curly braces (`import { DEPT } from \"./CourseCard\"`) for constants/helpers.",
        "**Vite** uses native ES modules for instant startup (`http://localhost:5173`) and **Hot Module Replacement (HMR)**, mounting `<App />` into `<div id=\"root\">` via `main.jsx`.",
        "**Functional components** must use **PascalCase**, return **one root element** *(or `<>...</>` Fragment)*, close all tags (`<img />`), use `className`, and embed **expressions** *(never `if`/`for`)* in `{ }`.",
        "An **SPA** loads `index.html` once and handles subsequent view transitions in JavaScript without full browser page reloads."
      ],
      "quiz": [
        {
          "id": "rl1-q1",
          "question": "What is the correct 4-step sequence of React Virtual DOM reconciliation when state changes?",
          "options": [
            "Reload index.html -> Parse CSS -> Clear the entire Real DOM -> Re-mount the whole App",
            "Initial Virtual DOM -> New Virtual DOM on state change -> Diff the trees -> Patch changed nodes",
            "Mutate Real DOM directly -> Copy Real DOM into Virtual DOM -> Save the tree to localStorage",
            "Compile JSX in the browser -> Rebuild every component -> Repaint the entire document body"
          ],
          "answerIndex": 1,
          "explanation": "React creates a new Virtual DOM tree in memory when state changes, diffs it against the previous Virtual DOM tree, and applies the minimal patch to the Real DOM."
        },
        {
          "id": "rl1-q2",
          "question": "File CourseCard.jsx has `export const DEPT = \"SWE\";` and `export default CourseCard;`. Which import statement in App.jsx is valid?",
          "options": [
            "import { CourseCard }, DEPT from \"./CourseCard\";",
            "import CourseCard, { DEPT } from \"./CourseCard\";",
            "import { CourseCard, DEPT } from \"./CourseCard\";",
            "import CourseCard, DEPT from \"./CourseCard\";"
          ],
          "answerIndex": 1,
          "explanation": "Default exports are imported without curly braces, whereas named exports must be wrapped in curly braces `{ DEPT }` matching their exact exported name."
        },
        {
          "id": "rl1-q3",
          "question": "Which code snippet violates a core JSX or React component rule?",
          "options": [
            "function Header() { return <header className=\"top\"><h1>WEB 101</h1></header>; }",
            "function Avatar() { return <><img src=\"a.png\" alt=\"user\" /><br /></>; }",
            "function studentCard() { return <h1>Title</h1><p>Subtitle</p>; }",
            "function Score({ gpa }) { return <p>{gpa >= 3.7 ? \"Honor\" : \"Regular\"}</p>; }"
          ],
          "answerIndex": 2,
          "explanation": "`studentCard` violates two rules at once: component names MUST start with a capital letter (`StudentCard`), and JSX must return a single top-level root element or Fragment `<>...</>`."
        },
        {
          "id": "rl1-q4",
          "question": "How does a React Single Page Application (SPA) differ from a traditional Multi-Page Application (MPA)?",
          "options": [
            "An SPA can contain only one React component, while an MPA can have as many as it needs",
            "An SPA fetches a brand-new HTML file from the server on every click, just like an MPA does",
            "An SPA loads one index.html shell once and dynamically swaps components via JavaScript without full page reloads",
            "An SPA runs JSX natively in the browser, so it needs no build tool such as Vite or Babel"
          ],
          "answerIndex": 2,
          "explanation": "In an SPA, the server sends `index.html` (`<div id=\"root\">`) once, and client-side JavaScript swaps React components dynamically for fast, reload-free navigation."
        },
        {
          "id": "rl1-q5",
          "question": "Which command do the slides use to scaffold a new React project with Vite?",
          "options": [
            "npx react-start my-react-app --vite",
            "npm install create-vite --template react",
            "npx create-vite my-react-app --template react",
            "node vite.js init my-react-app --react"
          ],
          "answerIndex": 2,
          "explanation": "Lecture 1, Slide 22: npx create-vite my-react-app --template react creates the project. Then cd into the folder, run npm install, and start the dev server with npm run dev."
        }
      ]
    },
    {
      "id": "react-l2",
      "labId": "lab-react-l2",
      "number": "Lecture 2",
      "title": "JSX Syntax, Conditional Rendering, Lists & Empty States",
      "subtitle": "JSX vs HTML rules, style objects, { } expression constraints, ? : vs && (and the 0 && trap), array.map(), key reconciliation, filter() + map() chains, and empty state UX",
      "totalSlides": 38,
      "estimatedTime": "45 min",
      "sections": [
        {
          "slideRef": "Slides 1–6",
          "heading": "1. JSX Under the Hood & Complete JSX vs. HTML Comparison",
          "body": "While you *can* build elements manually with `React.createElement(\"h1\", {}, \"I do not use JSX!\")`, virtually every production codebase uses **JSX** for clarity. Because JSX compiles directly into **JavaScript**, every difference from raw HTML is a strict syntax rule enforced at compile time.",
          "table": {
            "columns": [
              "Feature",
              "Standard HTML",
              "React JSX",
              "Technical Reason"
            ],
            "rows": [
              [
                "CSS class",
                "class=\"card\"",
                "className=\"card\"",
                "`class` is a reserved keyword in JavaScript"
              ],
              [
                "Label target",
                "for=\"email\"",
                "htmlFor=\"email\"",
                "`for` is a reserved keyword (`for` loops) in JS"
              ],
              [
                "Void / self-close tags",
                "<br>, <img src=\"x\">",
                "<br />, <img src=\"x\" />",
                "JSX follows strict XML tag-closing rules"
              ],
              [
                "Inline styles",
                "style=\"color:red\"",
                "style={{ color: 'red' }}",
                "JSX passes styles as camelCase JS objects"
              ],
              [
                "Comments",
                "<!-- comment -->",
                "{/* comment */}",
                "JSX embeds JS block comments inside `{ }`"
              ],
              [
                "Boolean attributes",
                "disabled",
                "disabled or disabled={true}",
                "JSX explicitly binds boolean expressions"
              ],
              [
                "Event handlers",
                "onclick=\"fn()\"",
                "onClick={fn}",
                "camelCase attribute + JS function reference"
              ],
              [
                "Root element",
                "Multiple roots allowed",
                "Single root required",
                "A function call can return only one root value"
              ]
            ]
          },
          "callout": {
            "type": "warning",
            "title": "JSX Is NOT HTML!",
            "text": "Copying raw HTML snippets into a React component without converting class -> className, for -> htmlFor, style=\"...\" -> style={{...}}, and closing <input /> / <img /> tags will trigger immediate compiler or console errors."
          }
        },
        {
          "slideRef": "Slides 7–8",
          "heading": "2. Essential JSX Attributes: `className`, `htmlFor` & Self-Closing Tags",
          "body": "When Vite/Babel compiles your component, `className` and `htmlFor` map to the standard DOM properties (`element.className` and `label.htmlFor`) and output clean `class` and `for` attributes in the browser DOM.",
          "code": "function LoginForm() {\n  return (\n    <form className=\"card highlight\">\n      {/* htmlFor links the <label> to <input id=\"email\" /> */}\n      <label htmlFor=\"email\">Email:</label>\n      <input type=\"email\" id=\"email\" />\n\n      {/* Every void element MUST end with /> */}\n      <br />\n      <hr />\n      <img src=\"logo.png\" alt=\"Campus Logo\" />\n    </form>\n  );\n}",
          "bullets": [
            "Clicking `<label htmlFor=\"email\">` focuses `<input id=\"email\" />`, improving both usability and screen-reader accessibility.",
            "Leaving any tag unclosed in JSX (`<input type=\"text\">` or `<br>`) throws a compile-time **JSX syntax error**."
          ]
        },
        {
          "slideRef": "Slide 9",
          "heading": "3. Inline Styles in JSX: Double Braces `style={{}}` & `camelCase`",
          "body": "HTML accepts inline styles as a CSS string (`style=\"font-size: 24px\"`), whereas JSX expects a **JavaScript object**. The **outer braces** `{ }` enter JSX expression mode, and the **inner braces** `{ }` define the JavaScript style object with **camelCase** CSS property names.",
          "code": "// Option A: Inline object literal (note double {{ }})\nfunction Heading() {\n  return (\n    <h1\n      style={{\n        color: 'blue',\n        fontSize: '24px',        // CSS font-size -> camelCase fontSize\n        backgroundColor: '#eee', // CSS background-color -> backgroundColor\n        marginTop: '10px',\n      }}\n    >\n      Hello WEB 101\n    </h1>\n  );\n}\n\n// Option B: Pre-defined style object variable (single { } around variable!)\nconst titleStyle = { color: 'navy', fontSize: '28px', fontWeight: 'bold' };\nfunction PageTitle() {\n  return <h1 style={titleStyle}>WEB 101</h1>;\n}",
          "bullets": [
            "Hyphenated CSS properties become **camelCase** because `background-color` would be parsed as subtraction (`background - color`) in JavaScript!",
            "String values like `\"24px\"` or `\"#eee\"` must be quoted inside the style object."
          ]
        },
        {
          "slideRef": "Slides 11–12",
          "heading": "4. The `{ }` Expression Rule & Dynamic Attribute Values",
          "body": "Curly braces `{ }` work both **between JSX tags** and **as attribute values**. When passing a JavaScript expression to an attribute, **do NOT wrap `{ }` in quotes** — quotes turn it into a literal string instead of evaluating your variable!",
          "code": "function UserAvatar() {\n  const user = {\n    name: 'Sara Ahmed',\n    avatar: 'sara.jpg',\n    isOnline: true,\n    size: 80,\n  };\n\n  return (\n    <div>\n      <img\n        src={user.avatar}\n        alt={`${user.name}'s avatar`}\n        width={user.size}\n        height={user.size}\n        className={user.isOnline ? 'avatar-online' : 'avatar-offline'}\n      />\n      <p className=\"username\">{user.name}</p>\n      <span>{user.isOnline ? 'Online' : 'Offline'}</span>\n    </div>\n  );\n}",
          "callout": {
            "type": "warning",
            "title": "Quotes vs. Curly Braces in Attributes",
            "text": "Write src={user.avatar} (evaluates to \"sara.jpg\"), NEVER src=\"{user.avatar}\" (literally looks for a file named \"{user.avatar}\"!). Also remember: if/else blocks, for/while loops, and const/let declarations are statements and CANNOT sit inside { }."
          }
        },
        {
          "slideRef": "Slides 14–15",
          "heading": "5. Conditional Rendering: Early `if/else` & Ternary Operator `? :`",
          "body": "Because `if/else` is a *statement* rather than an *expression*, it cannot appear inside `{ }` in JSX. Instead, either use an **`if` statement before `return`** to choose whole JSX blocks, or embed the **ternary operator** `condition ? <A /> : <B />` inline when choosing between **two outcomes**.",
          "code": "// Approach 1: Standard if/else BEFORE return\nfunction Greeting({ isLoggedIn }) {\n  if (isLoggedIn) {\n    return <h1>Welcome back!</h1>;\n  }\n  return <h1>Please sign in.</h1>;\n}\n\n// Approach 2: Inline ternary operator (? :) inside JSX\nfunction MadeGoal() { return <h1>Goal!</h1>; }\nfunction MissedGoal() { return <h1>Missed!</h1>; }\n\nfunction Goal({ isGoal }) {\n  return (\n    <>\n      {isGoal ? <MadeGoal /> : <MissedGoal />}\n      <button>{isGoal ? 'Celebrate' : 'Try Again'}</button>\n    </>\n  );\n}",
          "bullets": [
            "The ternary operator works seamlessly for **strings**, **CSS classes**, **attributes**, or **entire child components**."
          ]
        },
        {
          "slideRef": "Slides 16–17",
          "heading": "6. Logical `&&` Short-Circuiting & The `0 &&` Falsy Number Trap",
          "body": "When you want to render an element **if a condition is true, or render nothing at all** otherwise, use the logical **`&&` operator**: `condition && <Element />`. When the left side is `false`, `null`, or `undefined`, React renders nothing.",
          "code": "function Inbox({ messages }) {\n  return (\n    <div>\n      <h1>Inbox</h1>\n      {/* SAFE: boolean comparison (messages.length > 0) */}\n      {messages.length > 0 && (\n        <span className=\"badge\">{messages.length} unread</span>\n      )}\n\n      {/* BUGGY TRAP: if messages = [], messages.length is 0 -> renders \"0\" on screen! */}\n      {/* {messages.length && <span className=\"badge\">Unread</span>} */}\n    </div>\n  );\n}",
          "table": {
            "columns": [
              "Pattern",
              "When to Choose It",
              "Non-Inline Alternative"
            ],
            "rows": [
              [
                "`condition ? <A /> : <B />`",
                "Two mutually exclusive UI branches (if / else)",
                "`if / else` before `return`"
              ],
              [
                "`booleanCond && <A />`",
                "Show one element or render nothing at all",
                "Early `if (!cond) return null;`"
              ]
            ]
          },
          "callout": {
            "type": "warning",
            "title": "Exam Trap: The Falsy Number 0 Gotcha!",
            "text": "In JavaScript, 0 && <Badge /> evaluates to the number 0 — and React renders numbers visibly into the DOM! Always convert numeric counts to booleans: write arr.length > 0 && <List />, NEVER arr.length && <List />."
          }
        },
        {
          "slideRef": "Slides 19–20",
          "heading": "7. Rendering Lists with `array.map()` & Arrays of Objects",
          "body": "To render a collection of items dynamically, transform your data array into an array of JSX elements using **`array.map()`** inside `{ }`. Each object in your dataset maps cleanly to a `<li>`, `<tr>`, or custom component.",
          "code": "const users = [\n  { id: 1, name: 'John', age: 30 },\n  { id: 2, name: 'Jane', age: 25 },\n  { id: 3, name: 'Ahmed', age: 22 },\n];\n\nfunction UserList({ users }) {\n  return (\n    <ul>\n      {users.map((user) => (\n        <li key={user.id}>\n          {user.name} is {user.age} years old\n        </li>\n      ))}\n    </ul>\n  );\n}",
          "bullets": [
            "`map()` visits every element in `users`, returns a `<li key={user.id}>` for each, and React renders the resulting JSX array inside `<ul>`."
          ]
        },
        {
          "slideRef": "Slides 22–24",
          "heading": "8. Why React Keys Matter & Choosing Stable Unique IDs",
          "body": "**Keys** let React track the identity of each list item across renders. Without keys *(e.g. removing `\"BMW\"` from `[\"Ford\", \"BMW\", \"Audi\"]`)*, positions shift (`pos 0, 1, 2`) and React re-renders **every item** while logging `Warning: Each child in a list should have a unique \"key\" prop.` With stable keys (`key=1, 2, 3`), React removes **only `key=2`** and leaves siblings untouched.",
          "code": "const courses = [\n  { id: 'WEB101', title: 'Web App Dev' },\n  { id: 'SWE401', title: 'SW Design' },\n  { id: 'CS101', title: 'Intro to CS' },\n];\n\n// BEST: Stable unique database / domain ID\ncourses.map((c) => <li key={c.id}>{c.title}</li>);\n\n// LAST RESORT ONLY (static list that NEVER reorders, inserts, or deletes):\nconst fruits = ['apple', 'banana', 'cherry'];\nfruits.map((fruit, index) => <li key={index}>{fruit}</li>);",
          "bullets": [
            "Keys must be **unique among siblings** *(two separate `<ul>` lists may share IDs, but siblings in the same list cannot)*.",
            "**NEVER** use `Math.random()` as a key — it generates brand-new keys every render, destroying DOM state and focus on every update!",
            "Avoid array `index` keys whenever items can be added, deleted, filtered, or sorted."
          ],
          "callout": {
            "type": "insight",
            "title": "key Is Reserved by React — NOT Passed in props!",
            "text": "React consumes key internally for reconciliation; your child component CANNOT read props.key (it is undefined). If the child needs the ID, pass both: <CourseItem key={c.id} id={c.id} />."
          }
        },
        {
          "slideRef": "Slides 26–27",
          "heading": "9. Selecting Subsets Immutably: Chaining `filter()` + `map()`",
          "body": "JavaScript’s **`array.filter()`** returns a **new array** containing only elements where your predicate returns `true` — *never modifying the original array*. Chaining `.filter().map()` lets you narrow down records and immediately convert matches into JSX.",
          "code": "const students = [\n  { id: 1, name: 'Ahmed', gpa: 3.8, dept: 'SWE' },\n  { id: 2, name: 'Sara', gpa: 2.9, dept: 'CS' },\n  { id: 3, name: 'Khalid', gpa: 3.5, dept: 'SWE' },\n  { id: 4, name: 'Noura', gpa: 2.4, dept: 'IS' },\n  { id: 5, name: 'Ali', gpa: 3.2, dept: 'SWE' },\n];\n\nfunction SWEStudentList() {\n  return (\n    <div>\n      <h2>SWE Students (GPA &gt;= 3.0)</h2>\n      <ul>\n        {students\n          .filter((s) => s.dept === 'SWE' && s.gpa >= 3.0)\n          .map((s) => (\n            <li key={s.id}>\n              {s.name} — GPA: {s.gpa}\n            </li>\n          ))}\n      </ul>\n    </div>\n  );\n}",
          "bullets": [
            "Execution pipeline: `5 students` -> `.filter(...)` keeps `3 matches` *(Ahmed, Khalid, Ali)* -> `.map(...)` produces `3 <li>` elements."
          ]
        },
        {
          "slideRef": "Slide 28",
          "heading": "10. Inline Method Chains vs. Separate Variables for Clarity",
          "body": "Both **inline chaining** inside JSX and **intermediate variables** before `return` produce identical UI output. Choose intermediate variables whenever filter conditions grow complex or when you also need `filtered.length` for counts and empty-state checks!",
          "code": "function HonorList({ students }) {\n  // Step 1: Filter into a named variable (reusable for count + empty check!)\n  const honorStudents = students.filter((s) => s.gpa >= 3.7);\n\n  // Step 2: Map matches to JSX elements\n  const listItems = honorStudents.map((s) => (\n    <li key={s.id}>\n      {s.name} — {s.gpa}\n    </li>\n  ));\n\n  // Step 3: Render cleanly\n  return (\n    <div>\n      <p>Honor count: {honorStudents.length}</p>\n      <ul>{listItems}</ul>\n    </div>\n  );\n}"
        },
        {
          "slideRef": "Slides 30–31",
          "heading": "11. Designing Empty States: Why Blank Screens Break UX",
          "body": "An **empty state** occurs when an array or filtered query has **zero items** *(e.g. a fresh to-do list, zero search matches, an empty shopping cart, or read notifications)*. Leaving a blank area confuses users — always explain *why* the list is empty and, ideally, suggest a **next action**.",
          "code": "function Garage({ cars }) {\n  return (\n    <>\n      <h1>Garage</h1>\n      {cars.length > 0 ? (\n        <ul>\n          {cars.map((c) => (\n            <li key={c}>{c}</li>\n          ))}\n        </ul>\n      ) : (\n        <p className=\"empty-msg\">No cars yet. Add one!</p>\n      )}\n    </>\n  );\n}",
          "bullets": [
            "UX progression: **Bad** *(blank white space)* -> **Good** *(\"No items yet.\")* -> **Best** *(\"No items yet. Add one!\" with action button)*.",
            "Prefer a single `items.length > 0 ? <List /> : <EmptyMessage />` ternary over two separate `&&` checks."
          ]
        },
        {
          "slideRef": "Slides 32–33",
          "heading": "12. Practical Empty & Loading State Patterns (`CourseList`)",
          "body": "In real applications, combine **filter context**, **item counts** (`Showing 0 of 3 courses`), and **loading states** so users always know whether data is still arriving or genuinely empty.",
          "code": "const allCourses = [\n  { id: 1, title: 'Web App Dev', dept: 'SWE', credits: 3 },\n  { id: 2, title: 'AI Basics', dept: 'CS', credits: 2 },\n  { id: 3, title: 'SW Design', dept: 'SWE', credits: 3 },\n];\n\nfunction CourseList({ dept, isLoading = false }) {\n  const filtered = allCourses.filter((c) => c.dept === dept);\n\n  if (isLoading) return <p>Loading courses...</p>;\n\n  return (\n    <div className=\"course-list\">\n      <h2>Courses — Dept: {dept}</h2>\n      {filtered.length > 0 ? (\n        <ul>\n          {filtered.map((c) => (\n            <li key={c.id}>\n              <strong>{c.title}</strong> ({c.credits} cr)\n            </li>\n          ))}\n        </ul>\n      ) : (\n        <p className=\"empty\">\n          No courses found for department <em>{dept}</em>.\n        </p>\n      )}\n      <p>Showing {filtered.length} of {allCourses.length} courses.</p>\n    </div>\n  );\n}",
          "bullets": [
            "With `dept=\"SWE\"`, displays 2 courses (`Showing 2 of 3 courses.`). With `dept=\"IS\"`, displays `No courses found for department IS.` and `Showing 0 of 3 courses.`."
          ]
        },
        {
          "slideRef": "Slides 35–36",
          "heading": "13. Putting It All Together: `StudentDashboard` Case Study",
          "body": "This complete example unites all six core Lecture 2 techniques: **`filter()`**, **empty-state ternary**, **`map()` with `key={s.id}`**, **`className`**, **dynamic ternary class**, and **inline `&&` badge rendering**.",
          "code": "const students = [\n  { id: 1, name: 'Ahmed', gpa: 3.8, active: true },\n  { id: 2, name: 'Sara', gpa: 2.9, active: false },\n  { id: 3, name: 'Khalid', gpa: 3.5, active: true },\n  { id: 4, name: 'Noura', gpa: 2.4, active: true },\n];\n\nfunction StudentDashboard({ minGpa }) {\n  // 1. Filter: only active students meeting minGpa\n  const qualified = students.filter((s) => s.active && s.gpa >= minGpa);\n\n  return (\n    <div className=\"dashboard\">\n      <h1>Student Dashboard</h1>\n      <p>Filter: GPA &gt;= {minGpa}</p>\n\n      {/* 2. Empty state handling */}\n      {qualified.length === 0 ? (\n        <p className=\"empty\">No students match this filter.</p>\n      ) : (\n        <ul>\n          {/* 3. map() with stable unique key={s.id} */}\n          {qualified.map((s) => (\n            <li\n              key={s.id}\n              className={s.gpa >= 3.7 ? 'honor' : 'regular'}\n            >\n              {s.name} — GPA: {s.gpa}\n              {/* 4. Safe boolean && badge */}\n              {s.gpa >= 3.7 && <span> ★ Honor Roll</span>}\n            </li>\n          ))}\n        </ul>\n      )}\n    </div>\n  );\n}",
          "bullets": [
            "`<StudentDashboard minGpa={3.0} />` renders **Ahmed** *(with `★ Honor Roll`)* and **Khalid** *(Sara is inactive; Noura is below 3.0)*.",
            "`<StudentDashboard minGpa={4.0} />` gracefully renders `No students match this filter.`."
          ]
        }
      ],
      "summary": [
        "JSX compiles to JavaScript: use `className`, `htmlFor`, self-closing void tags (`<input />`), `{/* comments */}`, and camelCase style objects `style={{ fontSize: \"16px\" }}`.",
        "Embed valid JS **expressions** inside `{ }` without quotes on attributes (`src={user.avatar}`), never raw `if` or `for` statements.",
        "Use `cond ? <A /> : <B />` for two-branch UI and `boolCond && <Badge />` to show/hide — **always** write `arr.length > 0 && ...` so `0` is never printed to the screen!",
        "Render lists with `array.map()` and provide a **stable, unique `key={item.id}`** *(remember: `key` is reserved by React and is NOT accessible via `props.key`)*.",
        "Chain `.filter().map()` *(or store `filtered` in a variable)* and always provide a clear **empty-state message** when `filtered.length === 0`."
      ],
      "quiz": [
        {
          "id": "rl2-q1",
          "question": "What is rendered in the browser if `notifications = []` and your JSX contains `{notifications.length && <span>New!</span>}`?",
          "options": [
            "Nothing at all (empty DOM)",
            "The digit 0 appears on screen",
            "<span>New!</span> anyway",
            "React throws a ReferenceError"
          ],
          "answerIndex": 1,
          "explanation": "When `notifications` is empty, `notifications.length` is `0`. `0 && <span>...</span>` short-circuits to `0`, and React renders numbers directly in the DOM! Use `notifications.length > 0 && ...` instead."
        },
        {
          "id": "rl2-q2",
          "question": "Which JSX element applies inline styles and label association with valid syntax?",
          "options": [
            "<label for=\"gpa\" style=\"background-color: #eee; font-size: 14px\">GPA</label>",
            "<label htmlFor=\"gpa\" style={{ backgroundColor: \"#eee\", fontSize: \"14px\" }}>GPA</label>",
            "<label htmlFor=\"gpa\" style={ background-color: \"#eee\", font-size: \"14px\" }>GPA</label>",
            "<label class=\"lbl\" style=\"{{ backgroundColor: #eee, fontSize: 14px }}\">GPA</label>"
          ],
          "answerIndex": 1,
          "explanation": "JSX uses `htmlFor` instead of `for` and passes inline styles as a JavaScript object (`style={{ ... }}`) with camelCased CSS property names like `backgroundColor` and `fontSize`."
        },
        {
          "id": "rl2-q3",
          "question": "Which statement about the `key` attribute in `courses.map(c => <CourseRow key={c.id} course={c} />)` is TRUE?",
          "options": [
            "Inside CourseRow, you can read the key through props.key just like any other prop",
            "key={Math.random()} improves performance by forcing React to create fresh DOM nodes",
            "A stable c.id lets React update only changed items, and key isn't passed as a prop",
            "Keys must be unique across the entire HTML document, exactly like the id attribute"
          ],
          "answerIndex": 2,
          "explanation": "Keys only need to be unique among siblings, should use stable data IDs (`c.id`), and are consumed by React internally rather than forwarded as a prop."
        },
        {
          "id": "rl2-q4",
          "question": "Why is `students.filter(s => s.gpa >= 3.0)` safe to call directly on React data arrays during rendering?",
          "options": [
            "filter() mutates the original array in place to save memory",
            "filter() returns a brand-new array without modifying the original array",
            "filter() automatically sorts the items by their key prop",
            "filter() converts each object into an HTML string for JSX"
          ],
          "answerIndex": 1,
          "explanation": "`Array.prototype.filter()` is non-mutating: it returns a new array containing matching items and leaves the source array untouched."
        },
        {
          "id": "rl2-q5",
          "question": "How do you write a comment inside JSX markup?",
          "options": [
            "// This is a comment",
            "{/* This is a comment */}",
            "# This is a comment",
            "<!-- This is a comment -->"
          ],
          "answerIndex": 1,
          "explanation": "Inside JSX, comments must be JavaScript block comments wrapped in curly braces. HTML comments are not valid JSX, and a bare // would be rendered as text."
        }
      ]
    },
    {
      "id": "react-l3",
      "labId": "lab-react-l3",
      "number": "Lecture 3",
      "title": "Components, Props, children, Events & Folder Structure",
      "subtitle": "Functional component rules, all prop data types, destructuring & defaults, ...rest, read-only props, children wrapper pattern, synthetic events, callback props, and project structure",
      "totalSlides": 40,
      "estimatedTime": "45 min",
      "sections": [
        {
          "slideRef": "Slides 1–6",
          "heading": "1. Functional Components & The Five Core Component Rules",
          "body": "A **React functional component** is a JavaScript function *(declared with `function` or arrow `const Comp = () => ...`)* that accepts `props` and returns JSX describing the UI. You can instantiate the **same component multiple times** with different data.",
          "code": "// Function declaration or arrow function — identical behavior:\nfunction Car(props) {\n  return <h2>I am a {props.brand}!</h2>;\n}\n\n// Reusing the same component 3 times inside a parent:\nfunction Garage() {\n  return (\n    <>\n      <h1>Who lives in my Garage?</h1>\n      <Car brand=\"Ford\" />\n      <Car brand=\"BMW\" />\n      <Car brand=\"Audi\" />\n    </>\n  );\n}\nexport default Garage;",
          "bullets": [
            "**Rule 1 — Capitalized Name (PascalCase):** `function Car()`, **never** `function car()` *(lowercase `<car />` is treated as an unknown HTML tag!)*.",
            "**Rule 2 — Returns JSX (or `null`):** must return renderable React elements or `null` to render nothing.",
            "**Rule 3 — Single Top-Level Root:** wrap sibling tags in a container element (`<div>`) or Fragment (`<>...</>`).",
            "**Rule 4 — Pure with Respect to Props:** given the same props, always return the same JSX output without mutating props.",
            "**Rule 5 — Export for Reuse:** export the component (`export default Car`) so other modules can import it."
          ]
        },
        {
          "slideRef": "Slides 8–9",
          "heading": "2. Passing Props Across All JavaScript Data Types",
          "body": "**Props** *(short for properties)* are passed to components like HTML attributes and arrive bundled inside a single JavaScript object (`props`). **String literals** use quotes, while **every other JavaScript type** *(numbers, booleans, arrays, objects, variables, functions)* is wrapped in curly braces `{ }`.",
          "code": "function Car(props) {\n  return (\n    <div>\n      <h2>{props.brand} {props.model}</h2>\n      <p>Color: {props.color}</p>\n      <p>Year: {props.year}</p>\n      <p>Price: ${props.price}</p>\n      <p>Electric: {props.isElectric ? 'Yes' : 'No'}</p>\n    </div>\n  );\n}\n\nfunction App() {\n  return (\n    <Car\n      brand=\"Tesla\"\n      model=\"Model S\"\n      color=\"red\"\n      year={2024}\n      price={89000}\n      isElectric={true}\n    />\n  );\n}",
          "table": {
            "columns": [
              "Data Type",
              "JSX Prop Syntax",
              "Example Value Received"
            ],
            "rows": [
              [
                "String",
                "brand=\"Ford\"",
                "\"Ford\""
              ],
              [
                "Number",
                "year={2024}",
                "2024 (number, not string!)"
              ],
              [
                "Boolean",
                "isElectric={true}",
                "true"
              ],
              [
                "Variable",
                "name={studentName}",
                "Evaluated variable value"
              ],
              [
                "Object",
                "car={{ make: \"BMW\", yr: 2025 }}",
                "{ make: \"BMW\", yr: 2025 }"
              ],
              [
                "Array",
                "items={[\"WEB101\", \"SWE401\"]}",
                "[\"WEB101\", \"SWE401\"]"
              ],
              [
                "Function",
                "onClick={handleClick}",
                "Function reference"
              ]
            ]
          }
        },
        {
          "slideRef": "Slides 11–13",
          "heading": "3. Props Destructuring, Default Values & Rest Props (`...rest`)",
          "body": "Instead of repeating `props.name` and `props.gpa` everywhere, **destructure props directly in the parameter signature**. You can assign **default values** with `=` for optional props, and collect any remaining unspecified attributes using the **rest operator (`...rest`)**.",
          "code": "// 1. Destructuring + multiple default prop values:\nfunction StudentCard({\n  name,\n  gpa = 0.0,\n  dept = 'Undeclared',\n  year = 1,\n}) {\n  return (\n    <div>\n      <h3>{name}</h3>\n      <p>GPA: {gpa} | Dept: {dept} | Year: {year}</p>\n    </div>\n  );\n}\n// Minimal call — defaults fill in gpa=0, dept=\"Undeclared\", year=1:\n// <StudentCard name=\"Ahmed\" />\n\n// 2. Rest operator (...rest) — captures all extra props in an object:\nfunction CustomInput({ label, ...rest }) {\n  // Forwards placeholder, type, disabled, onChange, etc. straight to <input />!\n  return (\n    <label>\n      {label}\n      <input {...rest} />\n    </label>\n  );\n}",
          "callout": {
            "type": "tip",
            "title": "Why Parameter Destructuring + ...rest Shines",
            "text": "Signature destructuring makes a component’s expected props immediately visible on line 1, while ...rest is ideal for reusable UI wrappers (buttons, inputs) that forward standard HTML attributes without listing dozens of props manually."
          }
        },
        {
          "slideRef": "Slides 15–16",
          "heading": "4. Read-Only Props & Unidirectional Data Flow",
          "body": "**Props are strictly read-only (immutable)** from the child component’s perspective! Data in React flows **one way — downward (`parent -> child`)** from `<App />` down through `<Main />`, `<CourseList />`, and `<CourseCard />`.",
          "code": "// WRONG — Never reassign or mutate an incoming prop!\nfunction BrokenCar({ brand }) {\n  brand = 'Changed!'; // ERROR / breaks component purity!\n  return <h2>{brand}</h2>;\n}\n\n// CORRECT — Keep props read-only; use useState if local data must change:\nimport { useState } from 'react';\n\nfunction PaintableCar({ brand }) {\n  const [color, setColor] = useState('blue');\n  return (\n    <div>\n      <h2>{color} {brand}</h2>\n      <button onClick={() => setColor('red')}>Paint Red</button>\n    </div>\n  );\n}",
          "bullets": [
            "Why read-only? Keeps components **pure** *(same inputs -> same output)*, prevents hidden side effects in parent data, and enables fast reconciliation.",
            "Rule of thumb: **Props** come from the parent *(read-only)*; **State** lives inside the component *(mutable via setter)*.",
            "Downward props + upward callbacks: children **never** push props upward; instead, parents pass **callback functions** down as props."
          ]
        },
        {
          "slideRef": "Slides 18–19",
          "heading": "5. Wrapper Composition with the Special `children` Prop",
          "body": "`children` is a built-in React prop that automatically receives **whatever JSX, text, or components are placed between a component’s opening and closing tags** (`<Card>...</Card>`). You can freely combine `children` with regular props like `title` or `onClick`.",
          "code": "// Generic layout wrapper combining a regular prop (title) + children:\nfunction Section({ title, children }) {\n  return (\n    <section className=\"card\">\n      <h2 style={{ borderBottom: '2px solid #61dafb' }}>{title}</h2>\n      <div className=\"section-body\">{children}</div>\n    </section>\n  );\n}\n\n// Reusable Button using children as its label content:\nfunction Button({ onClick, children }) {\n  return (\n    <button onClick={onClick} style={{ padding: '8px 16px' }}>\n      {children}\n    </button>\n  );\n}\n\n// Usage in App:\nfunction App() {\n  return (\n    <Section title=\"WEB 101\">\n      <p>Welcome to React!</p>\n      <Button onClick={() => alert('Hi!')}>Say Hello</Button>\n    </Section>\n  );\n}",
          "bullets": [
            "Classic `children` use cases: **Cards**, **Modals**, **Panels**, **Sidebars**, **Page Layouts**, and **Buttons** with icon + text labels."
          ]
        },
        {
          "slideRef": "Slide 21",
          "heading": "6. React Synthetic Events vs. Native HTML Events",
          "body": "React wraps browser DOM events in cross-browser **SyntheticEvents** that share the same capabilities (`e.target`, `e.preventDefault()`, `e.type`) while using **camelCase** attribute names and **function references** instead of HTML strings.",
          "table": {
            "columns": [
              "HTML Attribute",
              "React JSX Prop",
              "When It Fires",
              "Typical UI Element"
            ],
            "rows": [
              [
                "onclick=\"fn()\"",
                "onClick={fn}",
                "User clicks mouse / taps",
                "Buttons, action links, toggles"
              ],
              [
                "onchange=\"fn()\"",
                "onChange={fn}",
                "Input value changes on keystroke/select",
                "Text inputs, `<select>`, checkboxes"
              ],
              [
                "onsubmit=\"fn()\"",
                "onSubmit={fn}",
                "Form is submitted (Enter or submit button)",
                "Login, search, registration `<form>`"
              ],
              [
                "onmouseover=\"fn()\"",
                "onMouseOver={fn}",
                "Pointer enters element",
                "Tooltips, hover previews"
              ],
              [
                "onkeydown=\"fn()\"",
                "onKeyDown={fn}",
                "Keyboard key pressed",
                "Keyboard shortcuts (Escape, Enter)"
              ],
              [
                "onfocus=\"fn()\"",
                "onFocus={fn}",
                "Input receives focus",
                "Form validation / field hints"
              ]
            ]
          }
        },
        {
          "slideRef": "Slide 22",
          "heading": "7. Mastering `onClick`: Function References, Arguments & Event Objects",
          "body": "Always pass a **function reference** (`onClick={shoot}`) to event props. When you need to pass **custom arguments** or also inspect the **`event` object**, wrap the call inside an inline **arrow function**.",
          "code": "function Football() {\n  // 1. No arguments — pass function reference directly:\n  const shootSimple = () => alert('Great Shot!');\n\n  // 2. Custom argument + React event object:\n  const shootWithArgs = (msg, event) => {\n    alert(`${msg} (triggered by ${event.type})`); // \"Goal! (triggered by click)\"\n  };\n\n  return (\n    <div>\n      <button onClick={shootSimple}>Simple Shot</button>\n      <button onClick={(event) => shootWithArgs('Goal!', event)}>\n        Curved Shot\n      </button>\n    </div>\n  );\n}",
          "callout": {
            "type": "warning",
            "title": "Exam Trap: onClick={shoot} vs. onClick={shoot()}",
            "text": "Writing onClick={shoot()} executes shoot() IMMEDIATELY while the component renders (before the user ever clicks — and can trigger an infinite re-render loop if it sets state!). Pass onClick={shoot} or onClick={() => shoot(\"Goal!\")}."
          }
        },
        {
          "slideRef": "Slides 23–24",
          "heading": "8. Handling Input & Form Events (`onChange` & `onSubmit`)",
          "body": "In React forms, `onChange` fires on **every keystroke**, delivering the latest text via `e.target.value` so `useState` stays the single source of truth. On `<form onSubmit={handleSubmit}>`, **always** call `e.preventDefault()` first!",
          "code": "import { useState } from 'react';\n\nfunction LoginForm() {\n  const [email, setEmail] = useState('');\n  const [password, setPassword] = useState('');\n\n  function handleSubmit(e) {\n    e.preventDefault(); // CRITICAL: stops full browser page reload!\n    alert(`Logging in as ${email}`);\n  }\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <label>\n        Email:\n        <input\n          type=\"email\"\n          value={email}\n          onChange={(e) => setEmail(e.target.value)}\n        />\n      </label>\n      <label>\n        Password:\n        <input\n          type=\"password\"\n          value={password}\n          onChange={(e) => setPassword(e.target.value)}\n        />\n      </label>\n      <button type=\"submit\">Log In</button>\n      <p>Live typing preview: <b>{email}</b></p>\n    </form>\n  );\n}",
          "bullets": [
            "Controlled input cycle: **User types** -> `onChange` fires -> `setEmail(e.target.value)` -> **Component re-renders** with updated `value={email}`.",
            "Without `e.preventDefault()` inside `handleSubmit`, the browser performs a native HTTP reload and **wipes all React state**!"
          ]
        },
        {
          "slideRef": "Slides 26–27",
          "heading": "9. The Callback Props Pattern: Child-to-Parent Communication",
          "body": "Because props only flow **downward**, how does a child notify its parent that a button was clicked or data was entered? The **Callback Props Pattern**: the parent defines a handler function, passes it down as a prop *(named `on + Action`, e.g. `onShoot`, `onDelete`)*, and the child invokes it with arguments when the user acts.",
          "code": "import { useState } from 'react';\n\n// Child: receives callback prop 'onShoot' and sends \"Goal!\" UP when clicked\nfunction ShootButton({ onShoot }) {\n  return (\n    <button onClick={() => onShoot('Goal!')}>\n      Take the Shot!\n    </button>\n  );\n}\n\n// Parent: owns state and passes 'handleShoot' DOWN as prop\nfunction Football() {\n  const [message, setMessage] = useState('Waiting...');\n\n  const handleShoot = (result) => {\n    setMessage(result);\n  };\n\n  return (\n    <div>\n      <p>{message}</p>\n      <ShootButton onShoot={handleShoot} />\n    </div>\n  );\n}",
          "bullets": [
            "Before click: displays `Waiting...`. After click: `ShootButton` calls `onShoot(\"Goal!\")` -> `handleShoot` updates `Football` state -> displays `Goal!`."
          ]
        },
        {
          "slideRef": "Slides 28–29",
          "heading": "10. Callback Props in Practice: List Deletion & Reusable Form Inputs",
          "body": "Two everyday applications of callback props are **deleting an item from a parent’s array** (`onDelete(student.id)`) and building **reusable controlled input components** (`TextInput`) where the parent owns all form state.",
          "code": "import { useState } from 'react';\n\n// Example A — Child row calling parent's delete callback with its ID:\nfunction StudentItem({ student, onDelete }) {\n  return (\n    <li>\n      {student.name} — GPA: {student.gpa}\n      <button onClick={() => onDelete(student.id)}>Delete</button>\n    </li>\n  );\n}\n\n// Example B — Reusable TextInput forwarding clean string value up:\nfunction TextInput({ label, value, onChange }) {\n  return (\n    <div>\n      <label>{label}</label>\n      <input\n        type=\"text\"\n        value={value}\n        onChange={(e) => onChange(e.target.value)}\n      />\n    </div>\n  );\n}\n\nfunction RegistrationForm() {\n  const [name, setName] = useState('');\n  const [email, setEmail] = useState('');\n\n  const handleSubmit = (e) => {\n    e.preventDefault();\n    alert(`Registered: ${name} (${email})`);\n  };\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <TextInput label=\"Name:\" value={name} onChange={setName} />\n      <TextInput label=\"Email:\" value={email} onChange={setEmail} />\n      <button type=\"submit\">Register</button>\n    </form>\n  );\n}"
        },
        {
          "slideRef": "Slides 31–32",
          "heading": "11. Splitting Components into Standalone `.jsx` Modules",
          "body": "Keeping every component inside `App.jsx` quickly leads to unmanageable files, poor reusability, and Git merge conflicts. In professional React codebases, **each component lives in its own PascalCase `.jsx` file** (`src/components/Car.jsx`).",
          "code": "// src/components/Car.jsx — Standalone component module\nexport const CAR_COLORS = ['blue', 'black', 'white'];\n\nfunction Car({ brand, color = 'blue' }) {\n  return (\n    <div className=\"car-card\">\n      <h2>My {color} {brand}</h2>\n    </div>\n  );\n}\nexport default Car;\n\n// src/App.jsx — Importing via relative path (Vite resolves .jsx automatically)\nimport Car, { CAR_COLORS } from './components/Car';\n\nfunction App() {\n  return (\n    <>\n      <h1>My Garage ({CAR_COLORS.length} colors)</h1>\n      <Car brand=\"Ford\" />\n      <Car brand=\"BMW\" color=\"black\" />\n      <Car brand=\"Audi\" color=\"white\" />\n    </>\n  );\n}\nexport default App;"
        },
        {
          "slideRef": "Slide 33",
          "heading": "12. Recommended React Folder Structure",
          "body": "Organizing `src/` by responsibility makes components easy to locate, test, and share across a software engineering team.",
          "code": "webcourse-app/\n├── public/\n├── src/\n│   ├── components/\n│   │   ├── common/      <- Button.jsx, Card.jsx, Input.jsx\n│   │   └── layout/      <- Header.jsx, Footer.jsx, Sidebar.jsx\n│   ├── pages/           <- Home.jsx, Courses.jsx, Students.jsx\n│   ├── utils/           <- helpers.js, constants.js (pure JS, no JSX)\n│   ├── App.jsx          <- Top-level component & routing\n│   └── main.jsx         <- Entry point mounting <App /> into #root\n├── index.html\n└── package.json",
          "table": {
            "columns": [
              "Folder / File",
              "Responsibility"
            ],
            "rows": [
              [
                "`src/components/common/`",
                "Small, atomic, domain-agnostic UI widgets (`Button`, `Card`, `Input`)"
              ],
              [
                "`src/components/layout/`",
                "Persistent structural chrome (`Header`, `Footer`, `Sidebar`)"
              ],
              [
                "`src/pages/`",
                "Full route/screen views composed from smaller components (`Courses.jsx`)"
              ],
              [
                "`src/utils/`",
                "Pure JavaScript helper functions & constants *(no JSX markup)*"
              ],
              [
                "`src/App.jsx` & `main.jsx`",
                "Root application shell (`App.jsx`) and DOM mount point (`main.jsx`)"
              ]
            ]
          }
        },
        {
          "slideRef": "Slides 35–37",
          "heading": "13. Putting It All Together: Multi-Layer Course Enrolment Architecture",
          "body": "Watch how **regular props flow downward** *(solid arrows: `CoursesPage -> CourseCard -> Button`)* while **callback props travel upward** *(dashed arrows: `Button -> CourseCard -> CoursesPage`)* across three cleanly separated files.",
          "code": "// 1. src/components/common/Button.jsx\nexport function Button({ label, onClick, variant = 'primary' }) {\n  return (\n    <button className={`btn btn-${variant}`} onClick={onClick}>\n      {label}\n    </button>\n  );\n}\n\n// 2. src/components/CourseCard.jsx\nfunction CourseCard({ course, onEnrol }) {\n  return (\n    <div className=\"card\">\n      <h3>{course.title}</h3>\n      <p>Credits: {course.credits}</p>\n      <Button label=\"Enrol\" onClick={() => onEnrol(course.id)} />\n    </div>\n  );\n}\n\n// 3. src/pages/Courses.jsx\nimport { useState } from 'react';\n\nconst courses = [\n  { id: 1, title: 'Web App Dev', credits: 3 },\n  { id: 2, title: 'SW Design', credits: 3 },\n  { id: 3, title: 'AI Basics', credits: 2 },\n];\n\nexport default function CoursesPage() {\n  const [enrolled, setEnrolled] = useState([]);\n\n  const handleEnrol = (id) => {\n    if (!enrolled.includes(id)) {\n      setEnrolled([...enrolled, id]);\n    }\n  };\n\n  return (\n    <div>\n      <h1>Courses</h1>\n      {courses.map((c) => (\n        <CourseCard key={c.id} course={c} onEnrol={handleEnrol} />\n      ))}\n      <p>Enrolled in {enrolled.length} course(s).</p>\n    </div>\n  );\n}"
        }
      ],
      "summary": [
        "**Functional components** must start with a **capital letter**, return **one root JSX element** *(or `null`)*, never mutate incoming props, and be exported for reuse.",
        "Destructure props with defaults (`function Card({ role = \"Guest\", ...rest })`) — strings use quotes, while numbers, booleans, objects, arrays, and functions use `{ }`.",
        "**Props are read-only** and flow strictly **top-down (`parent -> child`)**; `children` captures arbitrary JSX nested between `<Wrapper>...</Wrapper>` tags.",
        "React events use **camelCase** (`onClick`, `onChange`, `onSubmit`), take **function references** (`onClick={fn}`, never `onClick={fn()}`), and require `e.preventDefault()` on form submit.",
        "Use **Callback Props** (`onDelete`, `onEnrol`) so child components notify parents of user events, and organize code into `components/common`, `components/layout`, `pages`, and `utils`."
      ],
      "quiz": [
        {
          "id": "rl3-q1",
          "question": "What happens if you write `<button onClick={handleDelete(item.id)}>Delete</button>` inside JSX?",
          "options": [
            "handleDelete(item.id) waits until the user double-clicks the button before running",
            "handleDelete(item.id) executes immediately during rendering instead of waiting for a click!",
            "React automatically wraps it in an arrow function, so it only runs on click",
            "JSX refuses to compile it, because event handlers can't take any parameters"
          ],
          "answerIndex": 1,
          "explanation": "Parentheses invoke the function right away while evaluating JSX! Always pass an arrow wrapper when passing arguments: `onClick={() => handleDelete(item.id)}`."
        },
        {
          "id": "rl3-q2",
          "question": "Given `function Banner({ title, theme = \"light\", children })`, what does `children` contain in `<Banner title=\"News\"><p>Exam Tuesday</p></Banner>`?",
          "options": [
            "Undefined, because children was not passed as children={...}",
            "The string \"News\"",
            "The nested JSX element <p>Exam Tuesday</p>",
            "An object { title: \"News\", theme: \"light\" }"
          ],
          "answerIndex": 2,
          "explanation": "React automatically populates `props.children` with whatever content sits between `<Banner>` and `</Banner>`, while `theme` falls back to its default `\"light\"`."
        },
        {
          "id": "rl3-q3",
          "question": "In React’s unidirectional data flow, how should a child component trigger an update to state owned by its parent?",
          "options": [
            "Push the new item directly into props.items inside the child component",
            "Call a callback function prop (such as onDelete or onEnrol) that the parent passed down",
            "Import the parent component into the child and overwrite its variables",
            "Change the DOM text directly, then call window.location.reload()"
          ],
          "answerIndex": 1,
          "explanation": "Props flow downward and are read-only; children communicate upward by invoking callback functions (`onAction`) supplied via props from the parent."
        },
        {
          "id": "rl3-q4",
          "question": "Why must `e.preventDefault()` be called inside a `<form onSubmit={handleSubmit}>` handler in a React SPA?",
          "options": [
            "To stop the full-page reload that would wipe React state",
            "To enable CSS styles on <button type=\"submit\">",
            "Because e.target.value is empty unless preventDefault() runs first",
            "To unlock read-only props for mutation"
          ],
          "answerIndex": 0,
          "explanation": "Native HTML form submission reloads the page; `e.preventDefault()` keeps control inside JavaScript so React state is preserved."
        },
        {
          "id": "rl3-q5",
          "question": "How do you pass the number 3 (not the string \"3\") as a credits prop?",
          "options": [
            "<CourseCard credits=3 />",
            "<CourseCard credits=\"3\" />",
            "<CourseCard {credits: 3} />",
            "<CourseCard credits={3} />"
          ],
          "answerIndex": 3,
          "explanation": "Quoted attribute values are always strings. Curly braces pass any JavaScript value: numbers, booleans, arrays, objects, or functions."
        }
      ]
    },
    {
      "id": "react-l4",
      "labId": "lab-react-l4",
      "number": "Lecture 4",
      "title": "Reactive State Management with the useState Hook",
      "subtitle": "Why local let variables fail, useState syntax & render snapshots, functional updaters (prev => ...), immutability & reference equality, objects/arrays in state, Hooks rules, props vs state, and derived values",
      "totalSlides": 39,
      "estimatedTime": "45 min",
      "sections": [
        {
          "slideRef": "Slides 1–6",
          "heading": "1. Why Local `let` Variables Fail to Drive Reactive UIs",
          "body": "Beginners often try updating a plain local variable (`let count = 0; count = count + 1;`) inside an `onClick` handler. While `console.log(count)` prints `1, 2, 3`, **the screen stays frozen at `0`** for two fundamental reasons:",
          "code": "function BrokenCounter() {\n  let count = 0; // Reset to 0 every single time BrokenCounter() runs!\n\n  function handleClick() {\n    count = count + 1;\n    console.log(count); // Logs 1, 2, 3 in console...\n  }\n\n  // ...but React never knows to re-render, so the screen ALWAYS shows 0!\n  return (\n    <div>\n      <h1>Count: {count}</h1>\n      <button onClick={handleClick}>Increment</button>\n    </div>\n  );\n}",
          "bullets": [
            "**Problem 1 — No Re-Render Trigger:** mutating a local variable does not notify React that anything changed, so React never re-renders the UI.",
            "**Problem 2 — Local Variables Reset Every Render:** even if another re-render occurred, React calls `BrokenCounter()` from scratch and re-runs `let count = 0`, wiping out the previous value!",
            "**Solution (`useState`):** stores state **outside** the function in React’s internal memory *(persisting across renders)* AND **schedules a re-render** whenever its setter is called."
          ]
        },
        {
          "slideRef": "Slides 8–9",
          "heading": "2. `useState` Syntax, Array Destructuring & Setter Naming",
          "body": "`useState` is imported as a **named export** from `\"react\"`. Calling `useState(initialValue)` returns a **2-element array**: `[currentValue, setterFunction]`, which we unpack via **array destructuring** using the `[thing, setThing]` naming convention.",
          "code": "import { useState } from 'react';\n\nfunction FavoriteColor() {\n  // [currentStateValue, setterFunction] = useState(initialState)\n  const [color, setColor] = useState('red');\n\n  return (\n    <>\n      <h1>My favorite color is {color}!</h1>\n      <button onClick={() => setColor('blue')}>Blue</button>\n      <button onClick={() => setColor('red')}>Red</button>\n      <button onClick={() => setColor('pink')}>Pink</button>\n    </>\n  );\n}",
          "bullets": [
            "Standard naming pairs: `[count, setCount]`, `[isOpen, setIsOpen]`, `[user, setUser]`, `[items, setItems]`.",
            "Initial render displays `My favorite color is red!`; clicking **Blue** calls `setColor(\"blue\")` and updates the heading to `My favorite color is blue!`."
          ]
        },
        {
          "slideRef": "Slides 11–12",
          "heading": "3. The State Update Cycle, Snapshots & Counter Trace",
          "body": "Each render sees its own **immutable snapshot** of state — calling `setCount(count + 1)` does **not** mutate `count` mid-function! Instead, it schedules a **new render** where `Counter()` executes again and receives the updated `count` from React.",
          "code": "import { useState } from 'react';\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <div>\n      <h1>Count: {count}</h1>\n      <button onClick={() => setCount(count + 1)}>+ Increment</button>\n      <button onClick={() => setCount(count - 1)}>- Decrement</button>\n      <button onClick={() => setCount(0)}>Reset</button>\n    </div>\n  );\n}",
          "bullets": [
            "**6-Step Update Cycle:** User Event -> Call Setter (`setCount(1)`) -> React Schedules Re-render -> `Counter()` Called Again (`count` is now `1`) -> New Virtual DOM Diffed -> Minimal Real DOM Patch.",
            "**Automatic Batching:** React groups multiple state updates triggered inside the same event handler into a **single re-render** for speed."
          ]
        },
        {
          "slideRef": "Slide 13",
          "heading": "4. The Functional Updater Pattern (`prev => prev + 1`)",
          "body": "Whenever the **next state depends on the previous state**, pass an **updater function** (`prev => ...`) to the setter instead of using the current render’s snapshot variable. React queues updater functions in order so each receives the guaranteed latest value!",
          "code": "// STALE BATCHING TRAP — Direct snapshot value:\nfunction addTwoBroken() {\n  // If count is 0 in this render snapshot, BOTH lines pass 0 + 1:\n  setCount(count + 1); // sets queued state to 1\n  setCount(count + 1); // ALSO sets queued state to 1 -> increments by ONLY 1!\n}\n\n// SAFE FUNCTIONAL UPDATER — Always receives latest queued state:\nfunction addTwoSafe() {\n  setCount((prev) => prev + 1); // 0 -> 1\n  setCount((prev) => prev + 1); // 1 -> 2 -> accurately increments by 2!\n}",
          "callout": {
            "type": "warning",
            "title": "High-Yield Exam Question: Calling setCount Twice in One Handler",
            "text": "If count = 0, calling setCount(count + 1) twice results in count = 1 on the next render because count is fixed at 0 inside the current render snapshot. Calling setCount(prev => prev + 1) twice results in count = 2!"
          }
        },
        {
          "slideRef": "Slides 15–16",
          "heading": "5. The Golden Rule: Never Mutate State Directly (Reference Equality)",
          "body": "React uses `Object.is` **reference equality** (`oldRef === newRef`) to check whether state changed. If you mutate an existing object or array in place (`state.count = 2` or `items.push(x)`) and pass the **same memory address (`0x1A`)** back to the setter, React concludes nothing changed and **silently skips re-rendering**!",
          "code": "const [user, setUser] = useState({ name: 'Ahmed', gpa: 3.8 });\nconst [items, setItems] = useState(['Book']);\n\n// WRONG — Direct mutation keeps memory reference 0x1A unchanged!\nuser.name = 'Sara';     // No re-render!\nitems.push('Laptop');   // No re-render!\n\n// CORRECT — Create a brand-new reference (0x2B) and pass to setter:\nsetUser({ ...user, name: 'Sara' });\nsetItems([...items, 'Laptop']);",
          "table": {
            "columns": [
              "Step",
              "Direct Mutation (BROKEN)",
              "Immutable Setter Update (CORRECT)"
            ],
            "rows": [
              [
                "Initial State",
                "`{ count: 1 }` at address `0x1A`",
                "`{ count: 1 }` at address `0x1A`"
              ],
              [
                "Update Code",
                "`state.count = 2; setState(state)`",
                "`setState({ ...state, count: 2 })`"
              ],
              [
                "Address Check",
                "Same ref `0x1A === 0x1A` -> **Skip render!**",
                "New ref `0x2B !== 0x1A` -> **Schedule render!**"
              ],
              [
                "Screen Result",
                "UI stays stuck showing stale value",
                "UI updates cleanly to `2`"
              ]
            ]
          }
        },
        {
          "slideRef": "Slides 18–19",
          "heading": "6. Primitive State Patterns: Strings, Numbers & Boolean Toggles",
          "body": "`useState` tracks any JavaScript type. For **boolean flags** *(dark mode, modals, dropdowns, password visibility)*, the idiomatic toggle pattern is `setIsDark(prev => !prev)`.",
          "code": "import { useState } from 'react';\n\nfunction DarkModeToggle() {\n  const [isDark, setIsDark] = useState(false);\n\n  return (\n    <div\n      style={{\n        background: isDark ? '#1a1a2e' : '#ffffff',\n        color: isDark ? '#ffffff' : '#000000',\n        padding: '20px',\n      }}\n    >\n      <h2>{isDark ? 'Dark Mode' : 'Light Mode'}</h2>\n      <button onClick={() => setIsDark((prev) => !prev)}>\n        Toggle Mode\n      </button>\n    </div>\n  );\n}"
        },
        {
          "slideRef": "Slide 20",
          "heading": "7. Object State Updates with Shallow Spread (`{ ...obj }`)",
          "body": "When state is an **object**, updating a single field without copying the existing fields wipes out the rest of the object! Always **spread the existing object first** (`...student`) and then override the changed key.",
          "code": "import { useState } from 'react';\n\nfunction StudentProfile() {\n  const [student, setStudent] = useState({\n    name: 'Ahmed',\n    gpa: 3.8,\n    dept: 'SWE',\n  });\n\n  const changeName = () => {\n    setStudent({\n      ...student,   // preserves gpa: 3.8 and dept: 'SWE'\n      name: 'Sara', // overrides ONLY name\n    });\n  };\n\n  return (\n    <div>\n      <p>Name: {student.name} | GPA: {student.gpa} | Dept: {student.dept}</p>\n      <button onClick={changeName}>Change Name</button>\n    </div>\n  );\n}"
        },
        {
          "slideRef": "Slides 21–22",
          "heading": "8. Array State & Updating Objects Inside Arrays (`map` + Spread)",
          "body": "Manage state arrays with non-mutating operations: **spread** (`[...todos, newTodo]`) to add, **`filter()`** to remove, and **`map()` + object spread** to update a specific object inside an array.",
          "code": "import { useState } from 'react';\n\nfunction StudentGpaEditor() {\n  const [students, setStudents] = useState([\n    { id: 1, name: 'Ahmed', gpa: 3.5 },\n    { id: 2, name: 'Sara', gpa: 3.8 },\n    { id: 3, name: 'Khalid', gpa: 3.2 },\n  ]);\n\n  // ADD: spread existing items + append new object\n  const addStudent = (name) => {\n    setStudents([...students, { id: Date.now(), name, gpa: 4.0 }]);\n  };\n\n  // REMOVE: keep every student whose id !== targetId\n  const removeStudent = (targetId) => {\n    setStudents(students.filter((s) => s.id !== targetId));\n  };\n\n  // UPDATE OBJECT IN ARRAY: map() + clone ONLY matching student via spread\n  const updateGpa = (targetId, newGpa) => {\n    setStudents(\n      students.map((s) =>\n        s.id === targetId ? { ...s, gpa: newGpa } : s\n      )\n    );\n  };\n\n  return (\n    <ul>\n      {students.map((s) => (\n        <li key={s.id}>\n          {s.name} ({s.gpa})\n          <button onClick={() => updateGpa(s.id, 4.0)}>Set 4.0</button>\n          <button onClick={() => removeStudent(s.id)}>X</button>\n        </li>\n      ))}\n    </ul>\n  );\n}",
          "table": {
            "columns": [
              "Array Action",
              "Immutable Pattern (USE)",
              "Mutating Method (FORBIDDEN)"
            ],
            "rows": [
              [
                "Add item",
                "`[...arr, newItem]`",
                "`arr.push(newItem)`"
              ],
              [
                "Remove item",
                "`arr.filter(x => x.id !== id)`",
                "`arr.splice(idx, 1)`"
              ],
              [
                "Update item",
                "`arr.map(x => x.id === id ? { ...x, ...patch } : x)`",
                "`arr[idx].gpa = 4.0`"
              ]
            ]
          }
        },
        {
          "slideRef": "Slides 24–26",
          "heading": "9. Multiple `useState` Calls vs. Single Object State & Rules of Hooks",
          "body": "A component can call `useState` **as many times as needed** for independent values *(note that checkboxes read `e.target.checked` rather than `e.target.value`)*. Because React tracks Hooks by their **exact call order** on every render, Hooks must **only** be called at the **top level** of your component.",
          "code": "import { useState } from 'react';\n\nfunction RegistrationForm() {\n  // Top-level independent states (NEVER inside if, for, or nested functions!)\n  const [name, setName] = useState('');\n  const [email, setEmail] = useState('');\n  const [agree, setAgree] = useState(false);\n\n  function handleSubmit(e) {\n    e.preventDefault();\n    if (!agree) return alert('Please accept the terms!');\n    alert(`Registered: ${name} (${email})`);\n  }\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input value={name} onChange={(e) => setName(e.target.value)} placeholder=\"Full name\" />\n      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder=\"Email\" />\n      <label>\n        <input\n          type=\"checkbox\"\n          checked={agree}\n          onChange={(e) => setAgree(e.target.checked)}\n        />\n        I accept the terms\n      </label>\n      <button type=\"submit\">Register</button>\n    </form>\n  );\n}",
          "table": {
            "columns": [
              "Aspect",
              "Multiple `useState` Variables",
              "Single Object `useState({...})`"
            ],
            "rows": [
              [
                "Updating one field",
                "Simple (`setColor(\"blue\")`)",
                "Requires spread (`setCar({ ...car, color: \"blue\" })`)"
              ],
              [
                "Best suited for",
                "Independent / unrelated values",
                "Cohesive fields that change together (coordinates, form object)"
              ]
            ]
          },
          "callout": {
            "type": "warning",
            "title": "Rules of Hooks: Call Order Must Never Change!",
            "text": "Never place useState inside an if block, loop, or event handler. React matches each Hook to its stored state cell purely by declaration order (Hook #1, Hook #2, Hook #3); skipping one conditionally corrupts every subsequent Hook and crashes React."
          }
        },
        {
          "slideRef": "Slides 28–29",
          "heading": "10. Props vs. State: Ownership, Mutability & Decision Guide",
          "body": "Think of **props** as a *photograph* handed down from the parent *(the child reads it, never alters it)*, and **state** as the component’s *personal memory* *(remembered across renders and updated via its setter)*.",
          "table": {
            "columns": [
              "Feature",
              "Props",
              "State"
            ],
            "rows": [
              [
                "Who owns it?",
                "Parent component",
                "The component itself"
              ],
              [
                "Who can change it?",
                "Parent only (read-only to child)",
                "The component via its `set...` setter"
              ],
              [
                "How is it declared?",
                "Passed as JSX attributes",
                "Declared inside component with `useState`"
              ],
              [
                "Triggers re-render when...",
                "Parent re-renders with new prop values",
                "Component calls its `setState` setter"
              ],
              [
                "Primary purpose",
                "Configure & customize child components",
                "Track interactive data that changes over time"
              ],
              [
                "Mental analogy",
                "Function parameter / photograph",
                "Component memory across renders"
              ]
            ]
          }
        },
        {
          "slideRef": "Slides 30–31",
          "heading": "11. Isolated Instance State & Seeding Initial State from Props",
          "body": "State is **strictly local to each rendered component instance**: rendering three `<Counter />` tags creates three completely independent `count` memories. You can also seed `useState(initialText)` from a prop — prefix the prop with `initial` to signal that later prop changes will **not** overwrite internal state.",
          "code": "import { useState } from 'react';\n\n// 1. Each <Counter /> instance maintains its own isolated count:\nfunction Counter({ label }) {\n  const [count, setCount] = useState(0);\n  return (\n    <div>\n      <span>{label}: {count} </span>\n      <button onClick={() => setCount((prev) => prev + 1)}>+1</button>\n    </div>\n  );\n}\n// <Counter label=\"Apples\" /> <Counter label=\"Bananas\" /> -> independent!\n\n// 2. Seeding starting state from an 'initialText' prop:\nfunction EditableLabel({ initialText }) {\n  // initialText is read ONLY on the very first render!\n  const [text, setText] = useState(initialText);\n  const [editing, setEditing] = useState(false);\n\n  return editing ? (\n    <input\n      value={text}\n      onChange={(e) => setText(e.target.value)}\n      onBlur={() => setEditing(false)}\n      autoFocus\n    />\n  ) : (\n    <span onClick={() => setEditing(true)}>{text} (click to edit)</span>\n  );\n}"
        },
        {
          "slideRef": "Slides 33–35",
          "heading": "12. Derived Values: Computing State On-the-Fly Without Redundancy",
          "body": "**Derived values** are quantities that can be calculated directly from existing state or props *(such as cart totals, item counts, grade averages, min/max scores, or pass rates)*. **Never store derived values in separate `useState` hooks** — compute them as plain variables during render so they can never drift out of sync!",
          "code": "import { useState } from 'react';\n\nfunction ShoppingCartAndGrades() {\n  const [items, setItems] = useState([\n    { id: 1, name: 'React Book', price: 45, qty: 2 },\n    { id: 2, name: 'Laptop Stand', price: 30, qty: 1 },\n    { id: 3, name: 'USB Hub', price: 20, qty: 3 },\n  ]);\n\n  // ALL DERIVED ON EVERY RENDER — zero redundant useState calls!\n  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);     // $180\n  const itemCount = items.reduce((sum, i) => sum + i.qty, 0);           // 6 items\n  const hasItems = items.length > 0;                                    // true\n\n  return (\n    <div>\n      <h2>Cart ({itemCount} items)</h2>\n      {hasItems\n        ? items.map((i) => (\n            <p key={i.id}>{i.name}: ${i.price} x {i.qty}</p>\n          ))\n        : <p>Your cart is empty.</p>}\n      <h3>Total: ${total}</h3>\n    </div>\n  );\n}",
          "callout": {
            "type": "tip",
            "title": "Golden Rule for Derived State",
            "text": "Before adding const [total, setTotal] = useState(0) or const [average, setAverage] = useState(0), ask: \"Can I compute this from items or scores during render?\" If yes, make it a plain const variable!"
          }
        },
        {
          "slideRef": "Slide 37",
          "heading": "13. Putting It All Together: `CourseManager` Complete Example",
          "body": "This synthesis component combines **multiple independent states** (`courses` + `filter`), **derived values** (`displayed` + `totalCredits`), and **immutable `map` + spread updates** (`toggleActive`).",
          "code": "import { useState } from 'react';\n\nfunction CourseManager() {\n  const [courses, setCourses] = useState([\n    { id: 1, title: 'Web App Dev', credits: 3, active: true },\n    { id: 2, title: 'SW Design', credits: 3, active: false },\n    { id: 3, title: 'AI Basics', credits: 2, active: true },\n  ]);\n  const [filter, setFilter] = useState('all'); // 'all' | 'active'\n\n  // Derived values — automatically stay in sync when courses or filter changes!\n  const displayed =\n    filter === 'active' ? courses.filter((c) => c.active) : courses;\n  const totalCredits = displayed.reduce((sum, c) => sum + c.credits, 0);\n\n  // Immutable toggle of one object inside the courses array:\n  const toggleActive = (id) => {\n    setCourses(\n      courses.map((c) => (c.id === id ? { ...c, active: !c.active } : c))\n    );\n  };\n\n  return (\n    <div>\n      <h2>Courses ({totalCredits} credits shown)</h2>\n      <button onClick={() => setFilter('all')}>All</button>\n      <button onClick={() => setFilter('active')}>Active Only</button>\n      <ul>\n        {displayed.map((c) => (\n          <li key={c.id} style={{ color: c.active ? 'green' : 'gray' }}>\n            {c.title} ({c.credits} cr){' '}\n            <button onClick={() => toggleActive(c.id)}>Toggle</button>\n          </li>\n        ))}\n      </ul>\n    </div>\n  );\n}"
        }
      ],
      "summary": [
        "Plain local variables (`let count = 0`) reset on every render and never trigger UI updates; **`useState`** persists state in React memory and schedules re-renders.",
        "Use **functional updaters** (`setCount(prev => prev + 1)` and `setIsDark(prev => !prev)`) whenever new state depends on previous state so batched calls never read stale snapshots.",
        "**Never mutate state directly** (`obj.x = 1`, `arr.push(x)`) — React checks reference equality (`===`), so always pass a brand-new object/array (`{ ...obj }`, `[...arr, x]`, `.filter()`, `.map()`).",
        "Call Hooks **only at the top level** of functional components *(never inside `if` or loops)*; each rendered component instance owns completely **isolated state**.",
        "Never store **derived values** *(totals, counts, averages, filtered views)* in `useState` — compute them as regular `const` variables during render."
      ],
      "quiz": [
        {
          "id": "rl4-q1",
          "question": "Inside a click handler where `count` is currently `0`, you run `setCount(count + 1); setCount(count + 1);`. What will `count` be on the next render, and how do you fix it to add 2?",
          "options": [
            "count becomes 2 already; no fix needed",
            "count becomes 1; fix with setCount(prev => prev + 1) twice",
            "count stays 0 because React ignores duplicate setter calls",
            "React throws a BatchingError at runtime"
          ],
          "answerIndex": 1,
          "explanation": "`count` is a constant snapshot (`0`) for the duration of that render, so both `setCount(0 + 1)` set queued state to `1`. Using `setCount(prev => prev + 1)` chains `0 -> 1 -> 2`."
        },
        {
          "id": "rl4-q2",
          "question": "Why does `items.push(newItem); setItems(items);` fail to update the React UI?",
          "options": [
            "Array.prototype.push() deletes existing elements in strict mode",
            "The array reference is unchanged, so React skips the re-render",
            "useState does not support arrays in React 19",
            "setItems can only be called inside useEffect"
          ],
          "answerIndex": 1,
          "explanation": "React compares `oldState === newState` by reference. Mutating `items` in place keeps the same memory address (`0x1A`), so React assumes nothing changed. Use `setItems([...items, newItem])`."
        },
        {
          "id": "rl4-q3",
          "question": "Which snippet violates the React Rules of Hooks?",
          "options": [
            "Calling four separate useState hooks at the top of one component",
            "if (isLoggedIn) { const [profile, setProfile] = useState(null); }",
            "const total = cart.reduce((s, item) => s + item.price, 0);",
            "const [student, setStudent] = useState({ name: \"Ahmed\", gpa: 3.8 });"
          ],
          "answerIndex": 1,
          "explanation": "Hooks rely on a fixed declaration order across every render. Calling `useState` inside an `if` condition changes the Hook call order when `isLoggedIn` flips, corrupting React’s state slots."
        },
        {
          "id": "rl4-q4",
          "question": "A ShoppingCart component stores `items` (`[{ id, price, qty }]`) in state. How should the cart’s `totalPrice` be managed?",
          "options": [
            "Store const [totalPrice, setTotalPrice] = useState(0) and update it in every handler that changes items",
            "Compute const totalPrice = items.reduce((sum, i) => sum + i.price * i.qty, 0) directly during render as a derived value",
            "Mutate items.totalPrice = ... inside each onClick so the total is saved on the array itself",
            "Calculate the total once in useEffect on mount and pass it upward to the parent through props.key"
          ],
          "answerIndex": 1,
          "explanation": "Values computable from existing state (`items`) are derived values — computing them during render guarantees `totalPrice` is 100% synchronized without redundant state."
        },
        {
          "id": "rl4-q5",
          "question": "Why doesn't let count = 0; with count++ inside a click handler update the screen?",
          "options": [
            "React only displays variables declared with const",
            "The browser blocks updates inside event handlers",
            "Local variables don't trigger re-renders",
            "let variables can't be changed inside a function"
          ],
          "answerIndex": 2,
          "explanation": "Only state setters (like setCount) schedule a re-render, and only state is preserved between renders. Local variables are recreated each time the component function runs."
        }
      ]
    },
    {
      "id": "react-l5",
      "labId": "lab-react-l5",
      "number": "Lecture 5",
      "title": "Lifting State Up, Sibling Data Flow & Immutability Mastery",
      "subtitle": "Lifting state up (3-step pattern), FAQ Accordion refactor, sibling communication via shared parent, callback prop conventions, complete immutability cheatsheet, and Course Registration architecture",
      "totalSlides": 38,
      "estimatedTime": "45 min",
      "sections": [
        {
          "slideRef": "Slides 1–6",
          "heading": "1. Lifting State Up & The 3-Step Single-Source-of-Truth Pattern",
          "body": "When **two or more components need to reflect or coordinate the exact same changing data**, duplicating `useState` inside each sibling inevitably causes them to drift out of sync. In React, you solve this by **lifting state up** to their **closest common ancestor** so there is a **single source of truth**.",
          "bullets": [
            "**Step 1 — Remove state from children:** delete the duplicated local `useState` hooks inside the child components.",
            "**Step 2 — Add state to the common parent:** declare the shared `useState` inside the closest parent that renders both children.",
            "**Step 3 — Pass state & callbacks down:** pass current data down via **regular props** and state-updating functions down via **callback props**."
          ],
          "callout": {
            "type": "insight",
            "title": "Single Source of Truth Principle",
            "text": "For every piece of mutable state in a React application, exactly ONE component owns it in useState. Every other component that needs to display or trigger changes to it receives props and callbacks from that owner."
          }
        },
        {
          "slideRef": "Slides 7–9",
          "heading": "2. Lifting State in Action: Refactoring an FAQ `Accordion`",
          "body": "*Before lifting*, each `<Panel />` owns `const [isOpen, setIsOpen] = useState(false)`, so **both FAQ panels can open simultaneously** because neither knows about the other. *After lifting*, `<Accordion />` owns `activeIndex` (`0` or `1`) and passes `isOpen` + `onShow` down — guaranteeing **at most one panel is open at a time**!",
          "code": "import { useState } from 'react';\n\n// BEFORE LIFTING (uncoordinated): each Panel had its own local isOpen state!\n// AFTER LIFTING: Panel is a controlled child — zero local useState:\nfunction Panel({ title, children, isOpen, onShow }) {\n  return (\n    <div style={{ border: '1px solid #ccc', margin: '8px', padding: '8px' }}>\n      <h3>{title}</h3>\n      {isOpen ? (\n        <p>{children}</p>\n      ) : (\n        <button onClick={onShow}>Show</button>\n      )}\n    </div>\n  );\n}\n\n// Common Parent owns the single source of truth (activeIndex):\nfunction Accordion() {\n  const [activeIndex, setActiveIndex] = useState(0);\n\n  return (\n    <>\n      <h2>FAQ</h2>\n      <Panel\n        title=\"What is React?\"\n        isOpen={activeIndex === 0}\n        onShow={() => setActiveIndex(0)}\n      >\n        A JavaScript library for building declarative UIs.\n      </Panel>\n      <Panel\n        title=\"What is useState?\"\n        isOpen={activeIndex === 1}\n        onShow={() => setActiveIndex(1)}\n      >\n        A React Hook that persists state across renders.\n      </Panel>\n    </>\n  );\n}"
        },
        {
          "slideRef": "Slides 11–13",
          "heading": "3. Sibling Communication via Shared Parent (`SearchBar` + `CourseList`)",
          "body": "**Sibling components never talk directly to one another!** Instead, the common parent acts as the **middleman**: **Sibling A (`SearchBar`)** sends user input *upward* via a callback prop (`onSearch`), the **Parent (`CoursePage`)** updates `query` state and computes `filtered`, and **Sibling B (`CourseList`)** receives the updated array *downward* via props.",
          "code": "import { useState } from 'react';\n\n// Sibling A — Sends user keystrokes UP via onSearch callback:\nfunction SearchBar({ query, onSearch }) {\n  return (\n    <input\n      placeholder=\"Search courses...\"\n      value={query}\n      onChange={(e) => onSearch(e.target.value)}\n    />\n  );\n}\n\n// Sibling B — Receives filtered courses DOWN via props:\nfunction CourseList({ courses }) {\n  return (\n    <ul>\n      {courses.map((c) => (\n        <li key={c.id}>{c.title}</li>\n      ))}\n    </ul>\n  );\n}\n\n// Parent Middleman — Owns 'query' state & coordinates both siblings:\nfunction CoursePage() {\n  const [query, setQuery] = useState('');\n  const allCourses = [\n    { id: 1, title: 'Web App Dev' },\n    { id: 2, title: 'SW Design' },\n    { id: 3, title: 'AI and ML' },\n  ];\n\n  const filtered = allCourses.filter((c) =>\n    c.title.toLowerCase().includes(query.toLowerCase())\n  );\n\n  return (\n    <div>\n      <SearchBar query={query} onSearch={setQuery} />\n      <CourseList courses={filtered} />\n    </div>\n  );\n}",
          "bullets": [
            "**7-Step Execution Trace when typing `\"AI\"`:** (1) User types `\"AI\"` in `SearchBar` -> (2) `onChange` calls `onSearch(\"AI\")` -> (3) `CoursePage` runs `setQuery(\"AI\")` -> (4) `CoursePage` re-renders -> (5) `filtered` computes 1 match (`AI and ML`) -> (6) `SearchBar` re-renders with `value=\"AI\"` -> (7) `CourseList` re-renders with the 1-item array."
          ]
        },
        {
          "slideRef": "Slide 15",
          "heading": "4. Callback Props Conventions: `onEvent` Props vs. `handleEvent` Handlers",
          "body": "Callback props enable **bidirectional communication** inside React’s **unidirectional data-flow** architecture. Follow the industry naming split: name the **prop interface `on + Event`** and name the **parent’s implementation function `handle + Event`**.",
          "table": {
            "columns": [
              "UI Scenario",
              "Parent Passes Prop (`on...`)",
              "Parent Function (`handle...`)",
              "Child Invokes When..."
            ],
            "rows": [
              [
                "Search input",
                "`onSearch={handleSearch}`",
                "`handleSearch(text)`",
                "User types in search box"
              ],
              [
                "Delete list item",
                "`onDelete={handleDelete}`",
                "`handleDelete(id)`",
                "User clicks Delete / X button"
              ],
              [
                "Toggle completion",
                "`onToggle={handleToggle}`",
                "`handleToggle(id)`",
                "User clicks checkbox / Toggle"
              ],
              [
                "Form submission",
                "`onSubmit={handleSubmit}`",
                "`handleSubmit(formData)`",
                "User submits child form"
              ],
              [
                "Row selection",
                "`onSelect={handleSelect}`",
                "`handleSelect(id)`",
                "User clicks a table row"
              ],
              [
                "Star rating",
                "`onRate={handleRate}`",
                "`handleRate(stars)`",
                "User clicks a star icon"
              ]
            ]
          }
        },
        {
          "slideRef": "Slides 16–17",
          "heading": "5. Multi-Callback Coordination: The `GradeManager` Case Study",
          "body": "A single child row often exposes **multiple user actions** *(such as toggling pass/fail status AND deleting a student)*. Each action gets its own clean callback prop (`onTogglePass` and `onDelete`), while `GradeManager` owns `students[]` and all immutable update logic.",
          "code": "import { useState } from 'react';\n\nfunction StudentRow({ student, onDelete, onTogglePass }) {\n  return (\n    <tr style={{ color: student.passed ? 'green' : 'red' }}>\n      <td>{student.name}</td>\n      <td>{student.grade}</td>\n      <td>{student.passed ? 'Pass' : 'Fail'}</td>\n      <td>\n        <button onClick={() => onTogglePass(student.id)}>Toggle</button>\n        <button onClick={() => onDelete(student.id)}>Delete</button>\n      </td>\n    </tr>\n  );\n}\n\nfunction GradeManager() {\n  const [students, setStudents] = useState([\n    { id: 1, name: 'Ahmed', grade: 88, passed: true },\n    { id: 2, name: 'Sara', grade: 55, passed: false },\n    { id: 3, name: 'Khalid', grade: 72, passed: true },\n  ]);\n\n  const handleDelete = (id) =>\n    setStudents(students.filter((s) => s.id !== id));\n\n  const handleTogglePass = (id) =>\n    setStudents(\n      students.map((s) => (s.id === id ? { ...s, passed: !s.passed } : s))\n    );\n\n  return (\n    <table>\n      <tbody>\n        {students.map((s) => (\n          <StudentRow\n            key={s.id}\n            student={s}\n            onDelete={handleDelete}\n            onTogglePass={handleTogglePass}\n          />\n        ))}\n      </tbody>\n    </table>\n  );\n}"
        },
        {
          "slideRef": "Slides 19–20",
          "heading": "6. The Immutability Rule & Mutation vs. Immutable Cheatsheet",
          "body": "In JavaScript, objects and arrays are compared **by memory reference, not by content** (`{ a: 1 } === { a: 1 }` evaluates to `false`!). Treating state as **immutable** guarantees predictable re-renders, prevents subtle side effects across shared references, and makes **undo/redo** and **time-travel debugging** straightforward.",
          "code": "// WRONG — Mutating existing references (0x1A -> still 0x1A, NO re-render!):\nstudent.gpa = 4.0;\nsetStudent(student);      // Stale UI!\nlist.push(4);\nsetList(list);            // Stale UI!\n\n// CORRECT — Producing brand-new references (0x1A -> 0x2B, triggers re-render!):\nsetStudent({ ...student, gpa: 4.0 });\nsetList([...list, 4]);",
          "table": {
            "columns": [
              "State Operation",
              "Mutating — AVOID!",
              "Immutable — ALWAYS USE!"
            ],
            "rows": [
              [
                "Add to array",
                "`push()`, `unshift()`",
                "`[...arr, item]` or `[item, ...arr]`"
              ],
              [
                "Remove from array",
                "`pop()`, `shift()`, `splice()`",
                "`arr.filter(x => x.id !== id)`"
              ],
              [
                "Update item in array",
                "`arr[i] = newVal`",
                "`arr.map(x => x.id === id ? newVal : x)`"
              ],
              [
                "Reorder / sort array",
                "`arr.sort()`, `arr.reverse()`",
                "`[...arr].sort(...)` *(copy first!)*"
              ],
              [
                "Update object field",
                "`obj.key = val`",
                "`{ ...obj, key: val }`"
              ]
            ]
          }
        },
        {
          "slideRef": "Slides 22–23",
          "heading": "7. Immutable Array Additions & Removals (Append, Prepend & Filter)",
          "body": "Placement relative to `...courses` controls where new items appear: put the new item **after** `...courses` to append at the end, or **before** `...courses` to prepend at the top. For removals, **`filter()`** cleanly handles both single-ID deletion and bulk threshold cleanup.",
          "code": "// 1. ADDING ITEMS TO ARRAY STATE:\nconst addLast = () => {\n  if (!input.trim()) return;\n  setCourses([...courses, { id: Date.now(), title: input }]); // [A, B, C]\n};\n\nconst addFirst = () => {\n  if (!input.trim()) return;\n  setCourses([{ id: Date.now(), title: input }, ...courses]); // [C, A, B]\n};\n\n// 2. REMOVING ITEMS FROM ARRAY STATE:\nconst removeById = (id) => {\n  setStudents(students.filter((s) => s.id !== id));\n};\n\nconst removeFailing = () => {\n  setStudents(students.filter((s) => s.gpa >= 3.0)); // drops everyone < 3.0\n};"
        },
        {
          "slideRef": "Slide 24",
          "heading": "8. Updating Array Items Immutably with `map()` + Spread (`TodoList`)",
          "body": "When toggling or editing one item in `[A, B, C]`, `map()` walks every element: non-matching items (`A`, `C`) are returned **as-is**, while the matching item (`B`) is replaced with a **shallow clone** `{ ...todo, done: !todo.done }` (`B'`), producing `[A, B', C]`.",
          "code": "import { useState } from 'react';\n\nfunction TodoList() {\n  const [todos, setTodos] = useState([\n    { id: 1, text: 'Learn React', done: false },\n    { id: 2, text: 'Build app', done: false },\n    { id: 3, text: 'Deploy', done: false },\n  ]);\n\n  const toggleTodo = (id) => {\n    setTodos(\n      todos.map((todo) =>\n        todo.id === id ? { ...todo, done: !todo.done } : todo\n      )\n    );\n  };\n\n  return (\n    <ul>\n      {todos.map((todo) => (\n        <li\n          key={todo.id}\n          onClick={() => toggleTodo(todo.id)}\n          style={{ textDecoration: todo.done ? 'line-through' : 'none' }}\n        >\n          {todo.text}\n        </li>\n      ))}\n    </ul>\n  );\n}"
        },
        {
          "slideRef": "Slides 26–27",
          "heading": "9. Updating Object State & DRY Computed Property Handlers (`[name]: value`)",
          "body": "When updating an object with spread, **order matters**: `{ ...student, gpa: 4.0 }` works, whereas `{ gpa: 4.0, ...student }` gets overwritten by the old `student.gpa`! For multi-field forms, ES6 **computed property names (`[name]: value`)** let **one single `handleChange` function** update every input field dynamically.",
          "code": "import { useState } from 'react';\n\nfunction EditForm() {\n  const [form, setForm] = useState({\n    name: '',\n    email: '',\n    phone: '',\n    dept: 'SWE',\n  });\n\n  // ONE DRY handler updates whichever field matches input's name=\"...\"!\n  const handleChange = (e) => {\n    const { name, value } = e.target;\n    setForm({\n      ...form,\n      [name]: value, // e.g. if name === \"email\", sets email: value\n    });\n  };\n\n  return (\n    <form>\n      <input name=\"name\" value={form.name} onChange={handleChange} placeholder=\"Name\" />\n      <input name=\"email\" value={form.email} onChange={handleChange} placeholder=\"Email\" />\n      <input name=\"phone\" value={form.phone} onChange={handleChange} placeholder=\"Phone\" />\n      <p>{form.name} | {form.email} | {form.dept}</p>\n    </form>\n  );\n}",
          "callout": {
            "type": "warning",
            "title": "Spread Override Order Trap!",
            "text": "Always put ...form FIRST and your updated field AFTER: { ...form, [name]: value }. Putting [name]: value before ...form causes ...form to overwrite your new value right back to the old one!"
          }
        },
        {
          "slideRef": "Slides 28 & 32",
          "heading": "10. Deep & Multi-Field Updates: Nested Objects & `{ ...s, ...changes }`",
          "body": "Because `{ ...obj }` performs a **shallow copy** *(one level deep)*, updating a **nested object** *(like `user.address.city`)* requires spreading **every level along the changed path**. Similarly, you can patch multiple fields of an array item at once by spreading a `changes` object (`{ ...s, ...changes }`).",
          "code": "// 1. Multi-field patch on an object inside an array:\nconst updateStudent = (id, changes) => {\n  setStudents(\n    students.map((s) => (s.id === id ? { ...s, ...changes } : s))\n  );\n};\n// Usage: updateStudent(1, { gpa: 3.9, dept: 'CS' });\n\n// 2. Nested object update — spread EVERY level along the path:\nsetUser({\n  ...user,\n  address: {\n    ...user.address,\n    city: 'Riyadh',\n  },\n});",
          "bullets": [
            "Never call these 7 mutating array methods directly on state: **`push`**, **`pop`**, **`shift`**, **`unshift`**, **`splice`**, **`sort`**, **`reverse`**!"
          ]
        },
        {
          "slideRef": "Slides 30–31",
          "heading": "11. Complete Architecture: Course Registration App (`RegistrationApp`)",
          "body": "This capstone Lecture 5 architecture brings together **lifted state** (`courses[]` in `RegistrationApp`), **dual callback props** (`onEnrol` & `onDrop` on `CourseRow`), **immutable `map` + spread updates**, and **derived credit totals** (`totalCred` with zero extra state).",
          "code": "import { useState } from 'react';\n\nfunction CourseRow({ course, onEnrol, onDrop }) {\n  return (\n    <tr>\n      <td>{course.title}</td>\n      <td>{course.credits}</td>\n      <td>{course.enrolled ? 'Enrolled' : 'Available'}</td>\n      <td>\n        {course.enrolled ? (\n          <button onClick={() => onDrop(course.id)}>Drop</button>\n        ) : (\n          <button onClick={() => onEnrol(course.id)}>Enrol</button>\n        )}\n      </td>\n    </tr>\n  );\n}\n\nexport default function RegistrationApp() {\n  const [courses, setCourses] = useState([\n    { id: 1, title: 'Web App Dev', credits: 3, enrolled: false },\n    { id: 2, title: 'SW Design', credits: 3, enrolled: false },\n    { id: 3, title: 'AI Basics', credits: 2, enrolled: false },\n  ]);\n\n  const handleEnrol = (id) =>\n    setCourses(courses.map((c) => (c.id === id ? { ...c, enrolled: true } : c)));\n\n  const handleDrop = (id) =>\n    setCourses(courses.map((c) => (c.id === id ? { ...c, enrolled: false } : c)));\n\n  // Derived values — recalculated automatically on every render:\n  const enrolled = courses.filter((c) => c.enrolled);\n  const totalCred = enrolled.reduce((sum, c) => sum + c.credits, 0);\n\n  return (\n    <div>\n      <h2>Course Registration — {totalCred} credits enrolled</h2>\n      <table>\n        <tbody>\n          {courses.map((c) => (\n            <CourseRow\n              key={c.id}\n              course={c}\n              onEnrol={handleEnrol}\n              onDrop={handleDrop}\n            />\n          ))}\n        </tbody>\n      </table>\n    </div>\n  );\n}"
        },
        {
          "slideRef": "Slides 33–36",
          "heading": "12. Four Classic React State Anti-Patterns & How to Fix Them",
          "body": "Before exams and project reviews, audit your components against these **four classic React state bugs**:",
          "code": "// MISTAKE 1: Duplicating shared state in two siblings -> out of sync!\n// FIX: Lift [x, setX] up to their common Parent and pass via props.\n\n// MISTAKE 2: Mutating array state in place\n// WRONG: items.push(newItem); setItems(items);\n// FIX:   setItems([...items, newItem]);\n\n// MISTAKE 3: Storing derived values in redundant useState\n// WRONG: const [items, setItems] = useState([]); const [total, setTotal] = useState(0);\n// FIX:   const total = items.reduce((s, i) => s + i.price, 0);\n\n// MISTAKE 4: Mutating object state properties in place\n// WRONG: user.name = 'B'; setUser(user);\n// FIX:   setUser({ ...user, name: 'B' });"
        }
      ],
      "summary": [
        "**Lifting state up** moves shared state to the **closest common ancestor** in 3 steps *(remove from children -> add to parent -> pass down props + callbacks)* to establish a **single source of truth**.",
        "**Siblings communicate via their parent**: Sibling A invokes a callback prop (`onSearch`), the parent updates state, and Sibling B receives fresh props (`courses={filtered}`).",
        "Follow the naming convention: **`onEvent`** for callback prop names (`onDelete`, `onToggle`) and **`handleEvent`** for parent handler functions (`handleDelete`, `handleToggle`).",
        "Respect the **Immutability Rule**: never call `push`, `pop`, `shift`, `unshift`, `splice`, `sort`, or `reverse` on state arrays, and never mutate `obj.key = val` directly.",
        "Use `[...arr, item]` to add, `arr.filter(...)` to remove, `arr.map(x => x.id === id ? { ...x, ...patch } : x)` to update array objects, `{ ...obj, [name]: value }` for DRY forms, and nested spreads for deep objects."
      ],
      "quiz": [
        {
          "id": "rl5-q1",
          "question": "Two sibling components, `<ScoreSlider />` and `<GradeBadge />`, both need to stay synchronized around the student’s current score. What is the idiomatic React solution?",
          "options": [
            "Declare const [score, setScore] = useState(80) separately inside both ScoreSlider and GradeBadge",
            "Lift score state up to their closest common parent, passing score + onScoreChange to ScoreSlider and score to GradeBadge",
            "Have ScoreSlider read GradeBadge's DOM with document.querySelector and update its text directly",
            "Store the score in a global window.score variable so both components can read it without state"
          ],
          "answerIndex": 1,
          "explanation": "Lifting state up to the closest common parent gives both siblings a single source of truth: `ScoreSlider` sends changes up via callback, and `GradeBadge` receives the updated `score` prop."
        },
        {
          "id": "rl5-q2",
          "question": "What is wrong with `setStudent({ gpa: 4.0, ...student })` when trying to update `student.gpa` from `3.5` to `4.0`?",
          "options": [
            "Object spread can't be used inside a state setter call",
            "...student comes after gpa, so the old gpa overwrites 4.0",
            "It mutates the original student object in place",
            "gpa must be written as a computed key [gpa]: 4.0"
          ],
          "answerIndex": 1,
          "explanation": "In JavaScript object literals, later keys overwrite earlier keys! Always spread first and place overrides afterward: `setStudent({ ...student, gpa: 4.0 })`."
        },
        {
          "id": "rl5-q3",
          "question": "How do you immutably update `city` to `\"Riyadh\"` inside `const [user, setUser] = useState({ name: \"Sara\", address: { city: \"Jeddah\", zip: \"12345\" } })`?",
          "options": [
            "user.address.city = \"Riyadh\"; setUser(user); (same object, new city)",
            "setUser({ ...user, city: \"Riyadh\" }); (adds city at the top level)",
            "setUser({ ...user, address: { ...user.address, city: \"Riyadh\" } })",
            "setUser({ address: { ...user.address, city: \"Riyadh\" } }); (drops name)"
          ],
          "answerIndex": 2,
          "explanation": "Shallow spread only copies one level. To preserve both `user.name` and `user.address.zip` while creating new references along the modified path, spread both `...user` and `...user.address`."
        },
        {
          "id": "rl5-q4",
          "question": "How do you display courses sorted by credits without mutating the courses state array?",
          "options": [
            "courses.reverse().sort();",
            "setCourses(courses.sort());",
            "courses.sort((a, b) => a.credits - b.credits);",
            "[...courses].sort((a, b) => a.credits - b.credits)"
          ],
          "answerIndex": 3,
          "explanation": "sort() mutates the array it is called on, so copy it first with spread ([...arr].sort(...)). Mutating state directly breaks React's change detection."
        },
        {
          "id": "rl5-q5",
          "question": "Which update immutably changes the grade of the student with id 2 inside a students state array?",
          "options": [
            "students[1].grade = \"A\"; setStudents(students); // update in place",
            "setStudents(prev => prev.find(s => s.id === 2).grade = \"A\");",
            "setStudents([...students].push({ id: 2, grade: \"A\" }));",
            "setStudents(prev => prev.map(s => s.id === 2 ? { ...s, grade: \"A\" } : s));"
          ],
          "answerIndex": 3,
          "explanation": "map returns a new array, and the spread creates a new object only for the changed student. React sees new references and re-renders; the other options mutate state or set the wrong value."
        }
      ]
    },
    {
      "id": "react-l6",
      "labId": "lab-react-l6",
      "number": "Lecture 6",
      "title": "React Forms: Controlled Inputs, Generic Handlers & Validation",
      "subtitle": "Controlled vs uncontrolled inputs, all 8 form controls, single-object generic handleChange, e.preventDefault(), per-field validation, and state resets",
      "totalSlides": 38,
      "sections": [
        {
          "slideRef": "Slides 1–5",
          "heading": "1. Default HTML Form Reload Behaviour vs. React Form Control",
          "body": "In traditional HTML, submitting a `<form>` triggers a **full browser reload** to a server URL. Inside a React Single Page Application, a full reload **destroys all in-memory React state** and restarts the app from scratch. React solves this by intercepting submission with **`onSubmit`** and calling **`e.preventDefault()`** so JavaScript stays in full control.",
          "code": "// Plain HTML behaviour inside JSX — submits & refreshes the page!\nfunction PlainForm() {\n  return (\n    <form>\n      <label>\n        Enter your name:\n        <input type=\"text\" />\n      </label>\n      <button type=\"submit\">Submit</button>\n    </form>\n  );\n}",
          "bullets": [
            "**Default HTML flow:** User fills form → clicks Submit → browser triggers a *full HTTP reload* → **all React state is wiped**.",
            "**React flow:** Attach `onSubmit={handleSubmit}` to `<form>` and call `e.preventDefault()` on line 1 to handle validation, API requests, and UI updates in JavaScript."
          ],
          "callout": {
            "type": "warning",
            "title": "Page Reload Destroys SPA State",
            "text": "Whenever your console logs flash briefly and vanish upon clicking a Submit button, check that onSubmit calls e.preventDefault()!"
          }
        },
        {
          "slideRef": "Slide 6",
          "heading": "2. Controlled vs. Uncontrolled Inputs — Side by Side",
          "body": "An **uncontrolled input** lets the *browser DOM* track what the user typed, reading it only at submit time. A **controlled input** *(recommended in React)* binds the element to `useState` so **React state is the single source of truth** on every keystroke.",
          "code": "import { useState } from 'react';\n\n// 1. Uncontrolled input: DOM owns the value until submit\nfunction UncontrolledForm() {\n  function handleSubmit(e) {\n    e.preventDefault();\n    alert(e.target.myInput.value); // Read from DOM only at submit time\n  }\n  return (\n    <form onSubmit={handleSubmit}>\n      <input name=\"myInput\" />\n      <button type=\"submit\">Send</button>\n    </form>\n  );\n}\n\n// 2. Controlled input (Recommended): React state owns the value at every keystroke\nfunction ControlledForm() {\n  const [name, setName] = useState('');\n\n  function handleSubmit(e) {\n    e.preventDefault();\n    alert('Hello ' + name); // React state always holds the latest value\n  }\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input\n        value={name}\n        onChange={(e) => setName(e.target.value)}\n      />\n      <button type=\"submit\">Send</button>\n    </form>\n  );\n}"
        },
        {
          "slideRef": "Slide 7",
          "heading": "3. Controlled vs. Uncontrolled — Full Comparison",
          "body": "Keeping mutable input data inside React state and updating it strictly via setter functions makes **real-time validation**, *instant UI feedback*, *conditional button disabling*, and *one-line form resets* effortless.",
          "table": {
            "columns": [
              "Feature",
              "Uncontrolled Input",
              "Controlled Input (Recommended)"
            ],
            "rows": [
              [
                "Who owns the value",
                "The DOM",
                "React state (single source of truth)"
              ],
              [
                "Value access timing",
                "Only at submit",
                "Anytime (on every render & keystroke)"
              ],
              [
                "Real-time validation",
                "Difficult",
                "Easy"
              ],
              [
                "Instant UI feedback",
                "Not possible",
                "Possible (live counters, previews)"
              ],
              [
                "Reset form",
                "Manual DOM reset (.reset())",
                "Set state back to initial object"
              ],
              [
                "Conditional disable",
                "Difficult",
                "Easy (e.g. disabled={!name.trim()})"
              ],
              [
                "Code amount",
                "Less boilerplate",
                "More (but cleaner & predictable)"
              ],
              [
                "W3Schools recommendation",
                "Only for simple cases / file uploads",
                "Recommended for almost all forms"
              ]
            ]
          },
          "callout": {
            "type": "insight",
            "title": "When Is Uncontrolled Appropriate?",
            "text": "Use controlled components whenever you need validation, conditional disabling, live feedback, or clean resets. Use uncontrolled inputs primarily for <input type=\"file\" />, whose value is read-only in browsers for security."
          }
        },
        {
          "slideRef": "Slides 8 & 10",
          "heading": "4. The 3-Part Controlled Contract: Text, Email, Password & Number Inputs",
          "body": "Every controlled text-like input follows a **3-part contract**: *(1)* **`value={state}`** lets React control the display, *(2)* **`onChange={handler}`** fires on every keystroke, and *(3)* **`setState(e.target.value)`** updates state and re-renders. For **`type=\"number\"`**, remember that `e.target.value` is *always a string* — convert it explicitly with **`Number(...)`** or **`parseInt(...)`**.",
          "code": "import { useState } from 'react';\n\nfunction InputTypes() {\n  const [name, setName] = useState('');\n  const [email, setEmail] = useState('');\n  const [password, setPassword] = useState('');\n  const [age, setAge] = useState(18);\n\n  return (\n    <form>\n      <label>\n        Name:\n        <input type=\"text\" value={name} onChange={(e) => setName(e.target.value)} />\n      </label>\n      <label>\n        Email:\n        <input type=\"email\" value={email} onChange={(e) => setEmail(e.target.value)} />\n      </label>\n      <label>\n        Password:\n        <input type=\"password\" value={password} onChange={(e) => setPassword(e.target.value)} />\n      </label>\n      <label>\n        Age:\n        <input\n          type=\"number\"\n          value={age}\n          min=\"1\"\n          max=\"120\"\n          onChange={(e) => setAge(Number(e.target.value))}\n        />\n      </label>\n      <p>Live preview: {name} ({age})</p>\n    </form>\n  );\n}",
          "bullets": [
            "**Read-only trap:** Passing `value={name}` *without* an `onChange` handler locks the input as **read-only** and triggers a React console warning.",
            "**Numeric conversion:** `e.target.value` always arrives from the DOM as a `string`; wrap it in `Number(e.target.value)` before storing numeric state."
          ]
        },
        {
          "slideRef": "Slides 11–12",
          "heading": "5. Controlled <textarea> and <select> Dropdowns",
          "body": "React standardizes both `<textarea>` and `<select>` so they work **identically to `<input>`** via a `value` prop on the control element itself — eliminating HTML special cases like inner text children or `<option selected>`.",
          "code": "import { useState } from 'react';\n\nfunction DeptFeedbackForm() {\n  const [dept, setDept] = useState('SWE'); // Pre-selects \"Software Engineering\"\n  const [comments, setComments] = useState('Initial content here...');\n\n  return (\n    <form>\n      <label>\n        Pick your department:\n        {/* React puts value={dept} on <select>, NOT selected on <option> */}\n        <select value={dept} onChange={(e) => setDept(e.target.value)}>\n          <option value=\"SWE\">Software Engineering</option>\n          <option value=\"CS\">Computer Science</option>\n          <option value=\"IS\">Information Systems</option>\n        </select>\n      </label>\n\n      <label>Comments:</label>\n      {/* React uses value={comments} and allows self-closing <textarea /> */}\n      <textarea\n        value={comments}\n        onChange={(e) => setComments(e.target.value)}\n        rows={4}\n        cols={40}\n      />\n      <p>Selected: {dept} · Characters: {comments.length}</p>\n    </form>\n  );\n}",
          "table": {
            "columns": [
              "Element",
              "Plain HTML Syntax",
              "React JSX Syntax"
            ],
            "rows": [
              [
                "Textarea",
                "<textarea>text</textarea> (no self-closing)",
                "<textarea value={text} onChange={...} />"
              ],
              [
                "Select Dropdown",
                "<option value=\"SWE\" selected>",
                "<select value={dept} onChange={...}>"
              ]
            ]
          }
        },
        {
          "slideRef": "Slide 13",
          "heading": "6. Controlled Checkboxes (checked + e.target.checked)",
          "body": "Checkboxes represent **boolean** yes/no choices (`true` or `false`), so they do **not** use `value` for state binding. Instead, bind the **`checked`** prop to a boolean state variable and read **`e.target.checked`** inside `onChange`.",
          "code": "import { useState } from 'react';\n\nfunction AgreementForm() {\n  const [agreed, setAgreed] = useState(false);\n  const [subscribe, setSubscribe] = useState(true);\n\n  const handleSubmit = (e) => {\n    e.preventDefault();\n    if (!agreed) {\n      alert('Please accept the terms!');\n      return;\n    }\n    alert('Submitted! Subscribe: ' + subscribe);\n  };\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <label>\n        <input\n          type=\"checkbox\"\n          checked={agreed}\n          onChange={(e) => setAgreed(e.target.checked)}\n        />\n        I agree to the Terms and Conditions\n      </label>\n      <label>\n        <input\n          type=\"checkbox\"\n          checked={subscribe}\n          onChange={(e) => setSubscribe(e.target.checked)}\n        />\n        Subscribe to newsletter\n      </label>\n      <button type=\"submit\">Submit</button>\n    </form>\n  );\n}",
          "callout": {
            "type": "warning",
            "title": "Exam Trap: e.target.checked vs. e.target.value",
            "text": "On a checkbox without an explicit value attribute, e.target.value defaults to the string \"on\" regardless of whether the box is ticked! Always read e.target.checked (boolean)."
          }
        },
        {
          "slideRef": "Slide 14",
          "heading": "7. Controlled Radio Button Groups",
          "body": "In a radio button group, every option shares the **same `name` attribute** and the **same `onChange` handler** (which reads `e.target.value`), while **`checked`** is set to a **boolean comparison expression** (`selectedFruit === \"banana\"`) so exactly one radio button is selected at any time.",
          "code": "import { useState } from 'react';\n\nfunction FruitRadioForm() {\n  const [selectedFruit, setSelectedFruit] = useState('banana');\n\n  const handleChange = (e) => setSelectedFruit(e.target.value);\n\n  const handleSubmit = (e) => {\n    e.preventDefault();\n    alert('Favorite fruit: ' + selectedFruit);\n  };\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <p>Select your favorite fruit:</p>\n      <label>\n        <input\n          type=\"radio\"\n          name=\"fruit\"\n          value=\"apple\"\n          checked={selectedFruit === 'apple'}\n          onChange={handleChange}\n        />{' '}\n        Apple\n      </label>\n      <label>\n        <input\n          type=\"radio\"\n          name=\"fruit\"\n          value=\"banana\"\n          checked={selectedFruit === 'banana'}\n          onChange={handleChange}\n        />{' '}\n        Banana\n      </label>\n      <label>\n        <input\n          type=\"radio\"\n          name=\"fruit\"\n          value=\"cherry\"\n          checked={selectedFruit === 'cherry'}\n          onChange={handleChange}\n        />{' '}\n        Cherry\n      </label>\n      <button type=\"submit\">Submit</button>\n    </form>\n  );\n}"
        },
        {
          "slideRef": "Slide 15",
          "heading": "8. Complete Input Types Summary Table",
          "body": "Memorize how all **8 major form controls** map their JSX tag, state data type, React control prop, and event payload expression.",
          "table": {
            "columns": [
              "Input type",
              "JSX element",
              "State",
              "Control",
              "Event value"
            ],
            "rows": [
              [
                "Text",
                "<input type=\"text\">",
                "string",
                "value",
                "e.target.value"
              ],
              [
                "Email",
                "<input type=\"email\">",
                "string",
                "value",
                "e.target.value"
              ],
              [
                "Password",
                "<input type=\"password\">",
                "string",
                "value",
                "e.target.value"
              ],
              [
                "Number",
                "<input type=\"number\">",
                "number",
                "value",
                "Number(e.target.value)"
              ],
              [
                "Textarea",
                "<textarea>",
                "string",
                "value",
                "e.target.value"
              ],
              [
                "Select",
                "<select>",
                "string",
                "value",
                "e.target.value"
              ],
              [
                "Checkbox",
                "<input type=\"checkbox\">",
                "boolean",
                "checked",
                "e.target.checked"
              ],
              [
                "Radio",
                "<input type=\"radio\">",
                "string",
                "checked",
                "e.target.value"
              ]
            ]
          },
          "bullets": [
            "**Special Rule 1:** Checkbox and radio inputs use **`checked={...}`** (never `value={state}`) as their React control prop.",
            "**Special Rule 2:** Checkboxes read **`e.target.checked`** (`boolean`), whereas radio buttons read **`e.target.value`** (`string` of the chosen option).",
            "**Special Rule 3:** Number inputs convert `e.target.value` with **`Number(...)`** because DOM input values are always strings."
          ]
        },
        {
          "slideRef": "Slides 17–18",
          "heading": "9. Multi-Field Forms: Single State Object & Computed Property [name]",
          "body": "Calling `useState` ten separate times for a 10-field form quickly becomes repetitive. Instead, store all fields in **one state object** and connect every `<input>` via a **`name` attribute** matching its key in state. Inside a single `handleChange`, ES6 **computed property syntax (`[name]: value`)** updates *only* the edited key while `...values` preserves every other field.",
          "code": "import { useState } from 'react';\n\nfunction MultiFieldForm() {\n  const [inputs, setInputs] = useState({});\n\n  const handleChange = (e) => {\n    const name = e.target.name;\n    const value = e.target.value;\n    setInputs((values) => ({\n      ...values,      // Keep all existing fields intact\n      [name]: value,  // Update ONLY the key matching e.target.name\n    }));\n  };\n\n  return (\n    <form>\n      <label>\n        First name:\n        <input\n          type=\"text\"\n          name=\"firstname\"\n          value={inputs.firstname || ''}\n          onChange={handleChange}\n        />\n      </label>\n      <label>\n        Last name:\n        <input\n          type=\"text\"\n          name=\"lastname\"\n          value={inputs.lastname || ''}\n          onChange={handleChange}\n        />\n      </label>\n      <p>Values: {inputs.firstname} {inputs.lastname}</p>\n    </form>\n  );\n}",
          "callout": {
            "type": "tip",
            "title": "Why inputs.firstname || \"\"?",
            "text": "When starting with an empty object useState({}), inputs.firstname is initially undefined. Passing undefined to value={} makes React treat the input as uncontrolled, then warn when typing switches it to controlled! Providing || \"\" (or pre-populating initial keys) keeps it controlled from render #1."
          }
        },
        {
          "slideRef": "Slide 19",
          "heading": "10. Generic handleChange Supporting Checkboxes Too",
          "body": "To let **one generic `handleChange`** power text inputs, `<select>`, `<textarea>`, radio buttons, *and* checkboxes simultaneously, destructure `{ name, type, value, checked }` from `e.target` and branch with **`type === \"checkbox\" ? checked : value`**.",
          "code": "import { useState } from 'react';\n\nfunction BurgerForm() {\n  const [inputs, setInputs] = useState({});\n\n  const handleChange = (e) => {\n    const { name, type, value, checked } = e.target;\n    setInputs((prev) => ({\n      ...prev,\n      [name]: type === 'checkbox' ? checked : value,\n    }));\n  };\n\n  return (\n    <form>\n      <input\n        type=\"text\"\n        name=\"name\"\n        value={inputs.name || ''}\n        onChange={handleChange}\n        placeholder=\"Customer name\"\n      />\n      <label>\n        <input\n          type=\"checkbox\"\n          name=\"tomato\"\n          checked={inputs.tomato || false}\n          onChange={handleChange}\n        />{' '}\n        Tomato\n      </label>\n      <label>\n        <input\n          type=\"checkbox\"\n          name=\"onion\"\n          checked={inputs.onion || false}\n          onChange={handleChange}\n        />{' '}\n        Onion\n      </label>\n      <button type=\"submit\">Order</button>\n    </form>\n  );\n}"
        },
        {
          "slideRef": "Slides 21–22",
          "heading": "11. Form Submission with onSubmit & What Breaks Without preventDefault()",
          "body": "Attach `onSubmit={handleSubmit}` to the `<form>` element (rather than `onClick` on the button) so pressing **Enter** inside an input submits naturally too. Always call **`e.preventDefault()`** first so the browser does not reload the page.",
          "code": "function RegisterForm() {\n  const [inputs, setInputs] = useState({ name: '', email: '' });\n\n  const handleChange = (e) => {\n    setInputs((v) => ({ ...v, [e.target.name]: e.target.value }));\n  };\n\n  const handleSubmit = (e) => {\n    e.preventDefault(); // 1. Stop browser from reloading the page!\n    console.log('Submitted:', inputs); // 2. Read latest form state cleanly\n    alert(`Welcome, ${inputs.name}!`); // 3. Validate, call API, or reset\n  };\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input name=\"name\" value={inputs.name} onChange={handleChange} placeholder=\"Name\" />\n      <input name=\"email\" value={inputs.email} onChange={handleChange} placeholder=\"Email\" />\n      <button type=\"submit\">Register</button>\n    </form>\n  );\n}",
          "table": {
            "columns": [
              "Behaviour",
              "Without e.preventDefault()",
              "With e.preventDefault()"
            ],
            "rows": [
              [
                "Page reload",
                "Yes — all React state is lost",
                "No — SPA stays mounted"
              ],
              [
                "State access",
                "Unreliable (interrupted by navigation)",
                "Full, immediate access"
              ],
              [
                "Async API calls",
                "Aborted by page reload",
                "Works cleanly with fetch / await"
              ],
              [
                "Validation checks",
                "Cannot block invalid submission",
                "Runs before any API call"
              ]
            ]
          }
        },
        {
          "slideRef": "Slides 24–26",
          "heading": "12. Per-Field Validation Strategy & Inline Error Messages",
          "body": "Validation follows two common timings: **on-submit validation** *(check all fields when the user clicks Submit)* and **on-change validation** *(validate live as the user types, often paired with a `submitted` flag so errors appear only after the first submit attempt)*. Pair your `form` state with an **`errors` state object** populated by a pure **`validate()`** function.",
          "code": "import { useState } from 'react';\n\nfunction ValidatedRegistration() {\n  const [form, setForm] = useState({ name: '', email: '', password: '' });\n  const [errors, setErrors] = useState({});\n\n  const handleChange = (e) => {\n    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));\n  };\n\n  const validate = () => {\n    const errs = {};\n    if (!form.name.trim()) errs.name = 'Name is required.';\n    if (!form.email.includes('@')) errs.email = 'Enter a valid email.';\n    if (form.password.length < 8) errs.password = 'Min 8 characters.';\n    return errs;\n  };\n\n  const handleSubmit = (e) => {\n    e.preventDefault();\n    const errs = validate();\n    setErrors(errs);\n    // Block submission unless the errors object has ZERO keys!\n    if (Object.keys(errs).length === 0) {\n      alert('Registration successful!');\n    }\n  };\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <div>\n        <input name=\"name\" value={form.name} onChange={handleChange} placeholder=\"Full Name\" />\n        {errors.name && <span style={{ color: 'red' }}>{errors.name}</span>}\n      </div>\n      <div>\n        <input name=\"email\" value={form.email} onChange={handleChange} placeholder=\"Email\" />\n        {errors.email && <span style={{ color: 'red' }}>{errors.email}</span>}\n      </div>\n      <div>\n        <input\n          name=\"password\"\n          type=\"password\"\n          value={form.password}\n          onChange={handleChange}\n          placeholder=\"Password\"\n        />\n        {errors.password && <span style={{ color: 'red' }}>{errors.password}</span>}\n      </div>\n      <button type=\"submit\">Register</button>\n    </form>\n  );\n}",
          "bullets": [
            "**`validate()` contract:** Returns a plain `errs` object where each key matches an invalid field name (`errs.email = \"...\"`).",
            "**Submission gate:** `Object.keys(errs).length === 0` guarantees zero API calls fire while any validation error remains."
          ]
        },
        {
          "slideRef": "Slide 27",
          "heading": "13. Advanced Validation Rules & Regex Patterns",
          "body": "Beyond basic emptiness checks, production forms combine **`.trim()`**, **regular expressions** (`.test()`), **password complexity rules**, **confirm-password equality**, and **numeric range bounds** inside `validate(form)`.",
          "code": "const validate = (form) => {\n  const errs = {};\n\n  // 1. Required + minimum trimmed length\n  if (!form.name.trim()) {\n    errs.name = 'Name is required.';\n  } else if (form.name.trim().length < 2) {\n    errs.name = 'Name must be at least 2 chars.';\n  }\n\n  // 2. Email format with regular expression\n  const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\n  if (!emailRegex.test(form.email)) {\n    errs.email = 'Enter a valid email.';\n  }\n\n  // 3. Password length + uppercase complexity\n  if (form.password.length < 8) {\n    errs.password = 'Min 8 characters.';\n  } else if (!/[A-Z]/.test(form.password)) {\n    errs.password = 'Must contain an uppercase letter.';\n  }\n\n  // 4. Confirm password match\n  if (form.password !== form.confirm) {\n    errs.confirm = 'Passwords do not match.';\n  }\n\n  // 5. Numeric range & required select dropdown\n  if (form.age < 18 || form.age > 60) errs.age = 'Age must be 18–60.';\n  if (!form.dept) errs.dept = 'Please choose a department.';\n\n  return errs;\n};",
          "table": {
            "columns": [
              "Validation Check",
              "JavaScript Method / Expression"
            ],
            "rows": [
              [
                "Required text",
                "!field.trim()"
              ],
              [
                "Minimum length",
                "field.trim().length < N"
              ],
              [
                "Email format",
                "/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(field)"
              ],
              [
                "Password strength",
                "field.length >= 8 && /[A-Z]/.test(field)"
              ],
              [
                "Confirm match",
                "form.password !== form.confirm"
              ],
              [
                "Numeric range",
                "n < min || n > max"
              ]
            ]
          }
        },
        {
          "slideRef": "Slides 29–30",
          "heading": "14. Resetting Form State After Submission",
          "body": "Because React state owns every controlled input’s value, **resetting a form requires zero DOM manipulation** (no `document.querySelector` or `formEl.reset()`). Declare **`INITIAL_FORM`** as a named constant *outside* the component and call **`setForm(INITIAL_FORM)`**.",
          "code": "import { useState } from 'react';\n\n// Defined OUTSIDE component -> stable reference reusable for both init and reset!\nconst INITIAL_FORM = { name: '', email: '', dept: 'SWE', message: '' };\n\nfunction ContactForm() {\n  const [form, setForm] = useState(INITIAL_FORM);\n  const [success, setSuccess] = useState(false);\n\n  const handleChange = (e) => {\n    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));\n  };\n\n  const handleSubmit = (e) => {\n    e.preventDefault();\n    setForm(INITIAL_FORM); // One-line reset of ALL fields!\n    setSuccess(true);\n  };\n\n  if (success) {\n    return (\n      <div>\n        <p>Message sent!</p>\n        <button onClick={() => setSuccess(false)}>Send another</button>\n      </div>\n    );\n  }\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input name=\"name\" value={form.name} onChange={handleChange} placeholder=\"Full Name\" />\n      <input name=\"email\" value={form.email} onChange={handleChange} placeholder=\"Email\" />\n      <textarea name=\"message\" value={form.message} onChange={handleChange} />\n      <button type=\"submit\">Send Message</button>\n    </form>\n  );\n}",
          "callout": {
            "type": "tip",
            "title": "Reusable Initial Constant Pattern",
            "text": "Defining const INITIAL_FORM outside your component avoids recreating the object on every render and guarantees your initial render and post-submit reset never drift out of sync."
          }
        },
        {
          "slideRef": "Slides 32–35",
          "heading": "15. Complete Student Registration Form Walkthrough",
          "body": "Putting every Lecture 6 concept together — **`INITIAL`** state constant, unified checkbox-aware **`handleChange`**, regex + boolean **`validate()`**, **`e.preventDefault()`**, accessible **`htmlFor` / `id`** labels, inline error spans, and a **\"Register Another\"** reset flow.",
          "code": "import { useState } from 'react';\n\nconst INITIAL = {\n  name: '',\n  email: '',\n  password: '',\n  dept: '',\n  agree: false,\n};\n\nexport default function RegistrationForm() {\n  const [form, setForm] = useState(INITIAL);\n  const [errors, setErrors] = useState({});\n  const [submitted, setSubmitted] = useState(false);\n\n  const handleChange = (e) => {\n    const { name, value, type, checked } = e.target;\n    setForm((f) => ({\n      ...f,\n      [name]: type === 'checkbox' ? checked : value,\n    }));\n  };\n\n  const validate = () => {\n    const errs = {};\n    if (!form.name.trim()) errs.name = 'Name is required.';\n    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(form.email))\n      errs.email = 'Enter a valid email.';\n    if (form.password.length < 8)\n      errs.password = 'Password must be at least 8 characters.';\n    if (!form.dept) errs.dept = 'Please select a department.';\n    if (!form.agree) errs.agree = 'You must accept the terms.';\n    return errs;\n  };\n\n  const handleSubmit = (e) => {\n    e.preventDefault();\n    const errs = validate();\n    setErrors(errs);\n    if (Object.keys(errs).length === 0) {\n      setSubmitted(true);\n      setForm(INITIAL); // Reset all fields back to defaults\n      setErrors({});\n    }\n  };\n\n  if (submitted) {\n    return (\n      <div>\n        <h2>Registration Successful!</h2>\n        <button onClick={() => setSubmitted(false)}>Register Another</button>\n      </div>\n    );\n  }\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <div>\n        <label htmlFor=\"name\">Full Name:</label>\n        <input id=\"name\" name=\"name\" value={form.name} onChange={handleChange} />\n        {errors.name && <span style={{ color: 'red' }}>{errors.name}</span>}\n      </div>\n      <div>\n        <label htmlFor=\"email\">Email:</label>\n        <input id=\"email\" name=\"email\" type=\"email\" value={form.email} onChange={handleChange} />\n        {errors.email && <span style={{ color: 'red' }}>{errors.email}</span>}\n      </div>\n      <div>\n        <label htmlFor=\"password\">Password:</label>\n        <input id=\"password\" name=\"password\" type=\"password\" value={form.password} onChange={handleChange} />\n        {errors.password && <span style={{ color: 'red' }}>{errors.password}</span>}\n      </div>\n      <div>\n        <label htmlFor=\"dept\">Department:</label>\n        <select id=\"dept\" name=\"dept\" value={form.dept} onChange={handleChange}>\n          <option value=\"\">-- Choose --</option>\n          <option value=\"SWE\">Software Engineering</option>\n          <option value=\"CS\">Computer Science</option>\n        </select>\n        {errors.dept && <span style={{ color: 'red' }}>{errors.dept}</span>}\n      </div>\n      <div>\n        <label>\n          <input type=\"checkbox\" name=\"agree\" checked={form.agree} onChange={handleChange} />\n          I agree to the Terms\n        </label>\n        {errors.agree && <span style={{ color: 'red' }}>{errors.agree}</span>}\n      </div>\n      <button type=\"submit\">Register</button>\n    </form>\n  );\n}"
        }
      ],
      "summary": [
        "Controlled inputs make React state the single source of truth via value={state} (or checked={state}) + onChange; uncontrolled inputs leave values in the DOM until submit.",
        "Text, email, password, <textarea>, and <select> all use value={state} + e.target.value, while number inputs wrap Number(e.target.value).",
        "Checkboxes and radio buttons bind checked={...}; checkboxes read e.target.checked (boolean), whereas radio groups share a name attribute and read e.target.value.",
        "Manage multi-field forms with one state object and a generic handler: [name]: type === \"checkbox\" ? checked : value.",
        "Always call e.preventDefault() inside onSubmit, gate submission on Object.keys(errs).length === 0, and reset cleanly with setForm(INITIAL_FORM)."
      ],
      "quiz": [
        {
          "id": "rl6-q1",
          "question": "Which JSX prop and event property pair correctly controls a checkbox input in React?",
          "options": [
            "value={agreed} and e.target.value",
            "checked={agreed} and e.target.checked",
            "selected={agreed} and e.target.selected",
            "defaultChecked={agreed} and e.target.name"
          ],
          "answerIndex": 1,
          "explanation": "Checkboxes bind boolean state to checked={agreed} and read boolean changes from e.target.checked (not e.target.value)."
        },
        {
          "id": "rl6-q2",
          "question": "In React JSX, how do you pre-select \"SWE\" as the active option in a controlled <select> dropdown?",
          "options": [
            "Add the selected attribute directly: <option value=\"SWE\" selected>",
            "useState(\"SWE\") with value={dept} on the <select> element",
            "Pass defaultChecked=\"SWE\" on the <select> element itself",
            "Set document.querySelector(\"select\").value = \"SWE\" in render"
          ],
          "answerIndex": 1,
          "explanation": "React controls <select> via value={dept} on the <select> element itself rather than HTML selected attributes on <option>."
        },
        {
          "id": "rl6-q3",
          "question": "For a single generic handleChange using [e.target.name]: ... to update a multi-field form object, what must every input include?",
          "options": [
            "A name attribute that matches its key in the state object",
            "A unique ref object created with useRef for each input",
            "An id attribute that matches the input's label text",
            "Its own separate useState hook declared for that field"
          ],
          "answerIndex": 0,
          "explanation": "Computed property syntax [e.target.name] uses each input’s name=\"...\" attribute as the state object key to update."
        },
        {
          "id": "rl6-q4",
          "question": "What happens if you pass value={name} to an <input> without providing an onChange handler?",
          "options": [
            "React automatically updates the name state as the user types",
            "The input becomes locked as read-only and React logs a console warning",
            "The browser throws a SyntaxError and the component stops rendering",
            "The input behaves like a normal uncontrolled field with no warning"
          ],
          "answerIndex": 1,
          "explanation": "Because React forces the DOM input to display value={name} on every render, omitting onChange prevents typing from changing state and makes the field read-only."
        },
        {
          "id": "rl6-q5",
          "question": "Why is an input with value={email} and onChange={e => setEmail(e.target.value)} called a \"controlled\" input?",
          "options": [
            "The browser DOM keeps the value, and React only reads it when the form is submitted",
            "The field is locked, so the user can no longer type into it until the form is reset",
            "React state is the source of truth, updated on every keystroke",
            "The server validates the value on every keystroke before React updates the field"
          ],
          "answerIndex": 2,
          "explanation": "In a controlled input React owns the value. An uncontrolled input keeps its value in the DOM, and you read it later (for example with a ref)."
        }
      ]
    },
    {
      "id": "react-l7",
      "labId": "lab-react-l7",
      "number": "Lecture 7",
      "title": "useEffect, Async/Await, Fetch API & Cleanup",
      "subtitle": "Promises & try/catch/finally, two-await fetch + response.ok, 3 dependency array forms, loading/data/error states, cleanup functions, and Promise.all",
      "totalSlides": 36,
      "sections": [
        {
          "slideRef": "Slides 1–5",
          "heading": "1. Promises and async/await — Non-Blocking Asynchronous JS",
          "body": "JavaScript is **single-threaded**, meaning slow network calls cannot freeze the browser UI while waiting for a server. **`async/await`** is modern syntactic sugar over **Promises** (`.then().catch()`), letting asynchronous code read top-to-bottom like synchronous logic while remaining completely *non-blocking*.",
          "code": "// Old style: Promise chain\nfetch('https://api.example.com/data')\n  .then((response) => response.json())\n  .then((data) => console.log(data))\n  .catch((error) => console.error(error));\n\n// Modern style: async / await\nasync function getData() {\n  try {\n    const response = await fetch('https://api.example.com/data');\n    const data = await response.json();\n    console.log(data);\n  } catch (error) {\n    console.error('Failed:', error);\n  }\n}\ngetData();"
        },
        {
          "slideRef": "Slide 6",
          "heading": "2. Structured Error Handling with try / catch / finally",
          "body": "Wrap every `await` network call in **`try / catch / finally`**: **`try`** runs the risky HTTP operation, **`catch`** captures network failures or manually thrown HTTP errors, and **`finally`** executes *unconditionally* whether the request succeeded or failed — making it the ideal place to turn off a loading spinner.",
          "code": "async function fetchUser(id) {\n  try {\n    const response = await fetch(`https://api.example.com/users/${id}`);\n\n    // 404 / 500 HTTP responses do NOT throw automatically!\n    if (!response.ok) {\n      throw new Error(`HTTP error: ${response.status}`);\n    }\n\n    const data = await response.json();\n    return data;\n  } catch (error) {\n    console.error('Fetch failed:', error.message);\n    return null;\n  } finally {\n    // Runs on BOTH success and failure\n    console.log('Fetch attempt complete');\n  }\n}"
        },
        {
          "slideRef": "Slide 8",
          "heading": "3. The Fetch API & The Two-Await Pattern",
          "body": "Fetching JSON with the browser `fetch()` API always requires **two `await` expressions**: the **first `await`** waits for HTTP status and headers to arrive as a `Response` object (whose body is still an unread stream), and the **second `await`** reads and parses that stream into a JavaScript object via **`response.json()`**.",
          "code": "async function getPost() {\n  // AWAIT 1: Headers arrive; body is still a stream\n  const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');\n\n  // AWAIT 2: Read stream and parse JSON into a JS object\n  const data = await response.json();\n  console.log(data.title);\n}\n\n// WRONG — forgetting the second await:\n// const data = response.json(); // data is a pending Promise, NOT the JSON object!\n// console.log(data.title);      // undefined!",
          "callout": {
            "type": "warning",
            "title": "Missing the Second await",
            "text": "response.json() returns a Promise! If you write const data = response.json() without await, data is a Promise instance and accessing data.title evaluates to undefined."
          }
        },
        {
          "slideRef": "Slide 9",
          "heading": "4. Why You Must Check response.ok Manually",
          "body": "`fetch()` **only rejects its Promise on a network-level failure** (such as offline Wi-Fi, DNS failure, or CORS block). HTTP error responses like **404 Not Found** or **500 Internal Server Error** *resolve normally* with `response.ok === false` — so you must check **`if (!response.ok)`** and throw an `Error` yourself!",
          "code": "async function getUser(id) {\n  const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);\n\n  // response.ok is true ONLY for HTTP status codes 200–299\n  if (!response.ok) {\n    throw new Error(`Error ${response.status}: ${response.statusText}`);\n  }\n\n  return await response.json();\n}",
          "table": {
            "columns": [
              "Server Scenario",
              "response.ok",
              "Does fetch() Reject Automatically?"
            ],
            "rows": [
              [
                "200 OK",
                "true",
                "No (resolves normally)"
              ],
              [
                "404 Not Found",
                "false",
                "No — must check response.ok manually!"
              ],
              [
                "500 Server Error",
                "false",
                "No — must check response.ok manually!"
              ],
              [
                "No network / Offline",
                "n/a",
                "Yes — jumps straight to catch(err)"
              ]
            ]
          }
        },
        {
          "slideRef": "Slide 11",
          "heading": "5. What Is useEffect & Why Not Fetch Directly in Render?",
          "body": "A **side effect** is any interaction with the world outside React’s pure JSX calculation: *fetching API data*, *updating `document.title`*, *starting timers (`setInterval`)*, *attaching DOM `window` listeners*, *WebSockets*, or *reading `localStorage`*. Calling `fetch()` + `setState()` directly in the component body would trigger a re-render, firing `fetch()` again in an **infinite render loop**! **`useEffect(callback, deps)`** runs side effects safely *after* React commits the render.",
          "code": "import { useEffect } from 'react';\n\nuseEffect(\n  () => {\n    // Side-effect logic runs AFTER React renders the DOM\n  },\n  [/* optional dependency array */]\n);",
          "bullets": [
            "**Common side effects:** API requests, `document.title` updates, `setInterval`/`setTimeout`, `window.addEventListener`, WebSocket subscriptions, and `localStorage` sync.",
            "**Two arguments:** `useEffect(callback, dependencyArray)` — the callback holds the effect code, and the dependency array controls *when* it re-runs."
          ]
        },
        {
          "slideRef": "Slides 12–13",
          "heading": "6. The Three Dependency Array Forms",
          "body": "The second argument to `useEffect` determines the exact lifecycle moments when your effect executes.",
          "code": "// Form 1: No dependency array -> runs after EVERY render (rare; loop risk!)\nuseEffect(() => {\n  document.title = `Count: ${count}`;\n});\n\n// Form 2: Empty array [] -> runs ONCE on initial mount only\nuseEffect(() => {\n  const timer = setTimeout(() => setCount((c) => c + 1), 1000);\n  return () => clearTimeout(timer);\n}, []);\n\n// Form 3: With dependencies [userId, filter] -> runs on mount + whenever ANY dep changes\nuseEffect(() => {\n  fetchUser(userId, filter);\n}, [userId, filter]);",
          "table": {
            "columns": [
              "Form",
              "Dependency Array Syntax",
              "When the Effect Runs"
            ],
            "rows": [
              [
                "Form 1",
                "Omitted — useEffect(fn)",
                "After EVERY render (initial + every update)"
              ],
              [
                "Form 2",
                "Empty — useEffect(fn, [])",
                "ONCE on mount only (when component first appears)"
              ],
              [
                "Form 3",
                "Listed — useEffect(fn, [a, b])",
                "On mount AND whenever a or b changes between renders"
              ]
            ]
          }
        },
        {
          "slideRef": "Slides 15–16",
          "heading": "7. Dependency Array Rules & Splitting Unrelated Effects",
          "body": "Every reactive value from the component scope that your effect **reads** (*props*, *state*, or *derived local variables*) **must be listed in the dependency array** so the effect never reads *stale closure data*. Conversely, split unrelated side effects into **separate `useEffect` calls** — one effect per concern!",
          "code": "function CounterWithTheme() {\n  const [count, setCount] = useState(0);\n  const [color, setColor] = useState('blue');\n\n  // Effect 1: ONLY runs when count changes\n  useEffect(() => {\n    document.title = `Count: ${count}`;\n  }, [count]);\n\n  // Effect 2: ONLY runs when color changes\n  useEffect(() => {\n    document.body.style.background = color;\n  }, [color]);\n\n  return (\n    <>\n      <h1 style={{ color }}>Count: {count}</h1>\n      <button onClick={() => setCount((c) => c + 1)}>Increment</button>\n      <button onClick={() => setColor('red')}>Red</button>\n    </>\n  );\n}",
          "bullets": [
            "**MUST include in `[deps]`:** Every *prop*, *state variable*, or *component-scope value* read inside the effect.",
            "**Do NOT need to include:** `useState` setter functions (React guarantees stability), variables declared *inside* the effect, or constants declared *outside* the component.",
            "**Stale data trap:** Using `filter` inside `useEffect` while writing `[userId]` (omitting `filter`) leaves the UI showing outdated results when `filter` changes.",
            "**Infinite loop trap:** Updating `setCount(count + 1)` unconditionally inside an effect that lists `[count]` triggers render → effect → render forever!"
          ]
        },
        {
          "slideRef": "Slides 18–20",
          "heading": "8. Managing the Three Data-Fetching UI States (loading / data / error)",
          "body": "Every real-world API call passes through three mutually exclusive UI states: **`loading`** *(request in flight — starts `true` on mount)*, **`data`** *(resolved payload — starts `null`)*, and **`error`** *(failure message — starts `null`)*. Always place `setLoading(false)` inside **`finally`** so loading stops cleanly on both success and failure.",
          "code": "import { useState, useEffect } from 'react';\n\nfunction PostList() {\n  const [data, setData] = useState(null);\n  const [loading, setLoading] = useState(true); // Start loading immediately on mount\n  const [error, setError] = useState(null);\n\n  useEffect(() => {\n    const fetchData = async () => {\n      try {\n        const response = await fetch('https://jsonplaceholder.typicode.com/posts');\n        if (!response.ok) throw new Error(`HTTP ${response.status}`);\n        const json = await response.json();\n        setData(json);\n      } catch (err) {\n        setError(err.message);\n      } finally {\n        setLoading(false); // Guaranteed to run whether try succeeded or threw!\n      }\n    };\n    fetchData();\n  }, []);\n\n  if (loading) return <p>Loading posts...</p>;\n  if (error) return <p>Error: {error}</p>;\n\n  return (\n    <ul>\n      {data.map((post) => (\n        <li key={post.id}>{post.title}</li>\n      ))}\n    </ul>\n  );\n}"
        },
        {
          "slideRef": "Slide 21",
          "heading": "9. Re-Fetching Automatically When Props Change",
          "body": "When a component fetches details based on a prop such as `userId`, place **`[userId]`** in the dependency array and reset `setLoading(true)` and `setError(null)` at the start of the effect so switching from User 1 to User 2 shows fresh feedback.",
          "code": "import { useState, useEffect } from 'react';\n\nfunction UserDetail({ userId }) {\n  const [user, setUser] = useState(null);\n  const [loading, setLoading] = useState(true);\n  const [error, setError] = useState(null);\n\n  useEffect(() => {\n    setLoading(true);\n    setError(null);\n\n    const fetchUser = async () => {\n      try {\n        const res = await fetch(\n          `https://jsonplaceholder.typicode.com/users/${userId}`\n        );\n        if (!res.ok) throw new Error('User not found');\n        const json = await res.json();\n        setUser(json);\n      } catch (err) {\n        setError(err.message);\n      } finally {\n        setLoading(false);\n      }\n    };\n\n    fetchUser();\n  }, [userId]); // Re-runs on mount AND every time userId changes!\n\n  if (loading) return <p>Loading user {userId}...</p>;\n  if (error) return <p>Error: {error}</p>;\n  return <h2>{user?.name} ({user?.email})</h2>;\n}"
        },
        {
          "slideRef": "Slide 23",
          "heading": "10. Why Cleanup Functions Are Essential",
          "body": "Background resources like `setInterval` keep ticking in browser memory even **after a component unmounts**, causing memory leaks and state updates on unmounted components. Returning a **cleanup function** from `useEffect` disposes those resources cleanly.",
          "code": "// PROBLEM — without cleanup: interval leaks forever after unmount!\nuseEffect(() => {\n  const id = setInterval(() => {\n    setCount((c) => c + 1);\n  }, 1000);\n}, []);\n\n// FIX — return a cleanup function to stop the interval!\nuseEffect(() => {\n  const id = setInterval(() => {\n    setCount((c) => c + 1);\n  }, 1000);\n\n  return () => {\n    clearInterval(id); // Runs when component unmounts!\n  };\n}, []);"
        },
        {
          "slideRef": "Slides 24–25",
          "heading": "11. Cleanup Patterns: Event Listeners, AbortController & Cleanup Timeline",
          "body": "React invokes your returned cleanup function at **two exact moments**: *(1)* **right before the effect re-runs** when a dependency changes, and *(2)* **when the component unmounts**. Use `removeEventListener` for DOM events and **`AbortController`** to cancel stale in-flight `fetch()` calls when users switch tabs or IDs rapidly.",
          "code": "// 1. Window event listener cleanup\nuseEffect(() => {\n  const handleResize = () => setWidth(window.innerWidth);\n  window.addEventListener('resize', handleResize);\n  return () => window.removeEventListener('resize', handleResize);\n}, []);\n\n// 2. Cancelling stale in-flight fetch requests with AbortController\nuseEffect(() => {\n  const controller = new AbortController();\n\n  const fetchData = async () => {\n    try {\n      const res = await fetch(url, { signal: controller.signal });\n      if (!res.ok) throw new Error(`HTTP ${res.status}`);\n      const json = await res.json();\n      setData(json);\n    } catch (err) {\n      // Ignore intentional aborts; only surface genuine errors!\n      if (err.name !== 'AbortError') {\n        setError(err.message);\n      }\n    }\n  };\n\n  fetchData();\n  return () => controller.abort(); // Cancels previous fetch on url change or unmount\n}, [url]);",
          "table": {
            "columns": [
              "Always Clean Up",
              "Matching Cleanup Call",
              "No Cleanup Needed For"
            ],
            "rows": [
              [
                "setInterval / setTimeout",
                "clearInterval(id) / clearTimeout(id)",
                "Simple state updates"
              ],
              [
                "window.addEventListener",
                "window.removeEventListener(...)",
                "document.title assignments"
              ],
              [
                "Re-running fetch(url)",
                "controller.abort() (AbortController)",
                "Console logging"
              ],
              [
                "WebSocket / library stream",
                "socket.close() / unsubscribe()",
                "Simple one-shot mount fetches"
              ]
            ]
          }
        },
        {
          "slideRef": "Slides 27–29",
          "heading": "12. Sequential vs. Parallel Fetching with Promise.all",
          "body": "Awaiting three independent 1-second endpoints one after another wastes **3 full seconds** (`1s + 1s + 1s`). Passing an array of promises to **`Promise.all([...])`** fires all requests **simultaneously**, finishing in **`max(1s, 1s, 1s) = 1 second`**!",
          "code": "import { useState, useEffect } from 'react';\n\nfunction Dashboard() {\n  const [users, setUsers] = useState([]);\n  const [posts, setPosts] = useState([]);\n  const [loading, setLoading] = useState(true);\n  const [error, setError] = useState(null);\n\n  useEffect(() => {\n    const fetchAll = async () => {\n      try {\n        // 1. Fire both HTTP requests concurrently\n        const [usersRes, postsRes] = await Promise.all([\n          fetch('https://jsonplaceholder.typicode.com/users'),\n          fetch('https://jsonplaceholder.typicode.com/posts'),\n        ]);\n        if (!usersRes.ok || !postsRes.ok) throw new Error('Failed to load dashboard');\n\n        // 2. Parse both JSON bodies concurrently too!\n        const [usersData, postsData] = await Promise.all([\n          usersRes.json(),\n          postsRes.json(),\n        ]);\n\n        setUsers(usersData);\n        setPosts(postsData);\n      } catch (err) {\n        setError(err.message); // Fires immediately if ANY promise rejects\n      } finally {\n        setLoading(false);\n      }\n    };\n    fetchAll();\n  }, []);\n\n  if (loading) return <p>Loading dashboard...</p>;\n  if (error) return <p>Error: {error}</p>;\n  return (\n    <div>\n      <p>Users: {users.length}</p>\n      <p>Posts: {posts.length}</p>\n    </div>\n  );\n}",
          "callout": {
            "type": "insight",
            "title": "Promise.all Fail-Fast vs. Promise.allSettled",
            "text": "Promise.all is fail-fast: if any single request rejects, Promise.all immediately rejects and discards the other results. Use Promise.allSettled([...]) when you want partial results even if one endpoint fails."
          }
        },
        {
          "slideRef": "Slides 31–32",
          "heading": "13. Complete Production Component: CourseExplorer",
          "body": "Notice how `CourseExplorer` combines **re-fetching on `deptId` prop changes**, **`AbortController` cleanup**, **3 UI states**, and **derived client-side search filtering** (`const filtered = courses.filter(...)` computed during render without redundant state!).",
          "code": "import { useState, useEffect } from 'react';\n\nconst API = 'https://jsonplaceholder.typicode.com';\n\nexport default function CourseExplorer({ deptId }) {\n  const [courses, setCourses] = useState([]);\n  const [loading, setLoading] = useState(true);\n  const [error, setError] = useState(null);\n  const [search, setSearch] = useState('');\n\n  useEffect(() => {\n    const controller = new AbortController();\n\n    const fetchCourses = async () => {\n      setLoading(true);\n      setError(null);\n      try {\n        const res = await fetch(`${API}/posts?userId=${deptId}`, {\n          signal: controller.signal,\n        });\n        if (!res.ok) throw new Error(`Error ${res.status}`);\n        const data = await res.json();\n        setCourses(data);\n      } catch (err) {\n        if (err.name !== 'AbortError') setError(err.message);\n      } finally {\n        setLoading(false);\n      }\n    };\n\n    fetchCourses();\n    return () => controller.abort();\n  }, [deptId]);\n\n  // Derived value — computed on the fly, never stored in extra state!\n  const filtered = courses.filter((c) =>\n    c.title.toLowerCase().includes(search.toLowerCase())\n  );\n\n  if (loading) return <p>Loading...</p>;\n  if (error) return <p>Error: {error}</p>;\n\n  return (\n    <div>\n      <input\n        value={search}\n        onChange={(e) => setSearch(e.target.value)}\n        placeholder=\"Search courses...\"\n      />\n      <p>{filtered.length} of {courses.length}</p>\n      <ul>\n        {filtered.map((c) => (\n          <li key={c.id}>{c.title}</li>\n        ))}\n      </ul>\n    </div>\n  );\n}"
        },
        {
          "slideRef": "Slides 33 & 35",
          "heading": "14. Common useEffect Mistakes — Exam Quick Reference",
          "body": "Four classic `useEffect` bugs appear repeatedly in code reviews and exams — especially making the `useEffect` callback itself `async`!",
          "code": "// MISTAKE 1: Making the useEffect callback itself async (FORBIDDEN!)\n// WRONG — async functions return a Promise, NOT a cleanup function!\nuseEffect(async () => {\n  const res = await fetch(url);\n}, []);\n\n// CORRECT — declare an async function INSIDE synchronous useEffect and call it:\nuseEffect(() => {\n  const load = async () => {\n    const res = await fetch(url);\n    if (!res.ok) throw new Error(res.status); // Fixes MISTAKE 2 (missing res.ok check)\n    setData(await res.json());\n  };\n  load();\n}, [url]); // Fixes MISTAKE 3 (include url in deps so it never goes stale!)",
          "callout": {
            "type": "warning",
            "title": "Why Can’t useEffect(async () => ...) Be Async Directly?",
            "text": "Every async function implicitly returns a Promise. React expects the useEffect callback to return either undefined (nothing) or a synchronous cleanup function (() => ...). Always define an inner async helper and invoke it!"
          }
        }
      ],
      "summary": [
        "Use async/await inside try/catch/finally; place setLoading(false) in finally so loading stops on both success and error.",
        "fetch() requires two awaits (await fetch(url) for headers, await res.json() for body) plus a manual if (!res.ok) throw check for 404/500 HTTP codes.",
        "Never mark the useEffect callback itself async — define an async function inside the effect and call it.",
        "Three dependency forms: omitted array (every render), [] (once on mount), and [dep1, dep2] (on mount + whenever any listed dependency changes).",
        "Return cleanup functions from useEffect to clear intervals (clearInterval), detach listeners (removeEventListener), and cancel stale fetches (AbortController).",
        "Use Promise.all([fetch(a), fetch(b)]) to fire independent API requests in parallel rather than waiting sequentially."
      ],
      "quiz": [
        {
          "id": "rl7-q1",
          "question": "Why must you NEVER write useEffect(async () => { ... }, []) directly?",
          "options": [
            "Async functions return a Promise, not a cleanup function",
            "Because fetch() does not work inside arrow functions",
            "Because empty dependency arrays [] disable Promises",
            "Because await blocks the browser UI thread permanently"
          ],
          "answerIndex": 0,
          "explanation": "React calls the return value of useEffect as a cleanup function; returning a Promise instead of a function breaks the effect contract."
        },
        {
          "id": "rl7-q2",
          "question": "If an API responds with HTTP 404 Not Found, what does await fetch(\"/api/users/9999\") do by default?",
          "options": [
            "It throws an Error and jumps straight into catch(err)",
            "It resolves with response.ok === false",
            "It retries the request three times automatically",
            "It returns null instead of a Response object"
          ],
          "answerIndex": 1,
          "explanation": "fetch() only rejects automatically on network failures (e.g., offline); 4xx and 5xx HTTP responses resolve with response.ok set to false."
        },
        {
          "id": "rl7-q3",
          "question": "When does a cleanup function returned from useEffect(() => { ...; return cleanup; }, [userId]) run?",
          "options": [
            "Once, before the very first render of the component",
            "Before the effect re-runs when userId changes, and on unmount",
            "Only when the effect throws an uncaught Error",
            "After every render, even when userId stays the same"
          ],
          "answerIndex": 1,
          "explanation": "React runs cleanup before re-executing the effect for a new dependency value and one final time when the component unmounts."
        },
        {
          "id": "rl7-q4",
          "question": "Three independent API endpoints each take 1 second to respond. Roughly how long does Promise.all([fetch(a), fetch(b), fetch(c)]) take compared to three sequential awaits?",
          "options": [
            "~1 second in parallel vs. ~3 seconds sequentially",
            "~3 seconds in both cases because JavaScript is single-threaded",
            "~6 seconds because Promise.all duplicates requests",
            "0 milliseconds because Promise.all skips network calls"
          ],
          "answerIndex": 0,
          "explanation": "Promise.all starts all three network requests concurrently, so total wait time equals the slowest single request (~1s) rather than their sum (~3s)."
        },
        {
          "id": "rl7-q5",
          "question": "When does useEffect(() => { ... }) with NO dependency array run?",
          "options": [
            "After every render",
            "Once, on mount only",
            "Only when the component unmounts",
            "Never"
          ],
          "answerIndex": 0,
          "explanation": "No array means after every render; [] means once after mount; [a, b] means after mount and again whenever a or b changes."
        }
      ]
    },
    {
      "id": "react-l8",
      "labId": "lab-react-l8",
      "number": "Lecture 8",
      "title": "React Context API: Global State Without Prop Drilling",
      "subtitle": "Prop drilling problem, 3-step createContext/Provider/useContext pattern, custom hooks with error guards, ThemeContext, AuthContext, PrivateRoute, nested Providers, and re-render performance",
      "totalSlides": 37,
      "sections": [
        {
          "slideRef": "Slides 1–6",
          "heading": "1. What Is Prop Drilling & Why It Is Painful at Scale",
          "body": "When state lives near the top of your component tree (`Component1`) and a deeply nested child (`Component5`) needs it, passing that value manually through every intermediate layer (`Component2` → `Component3` → `Component4`) is called **prop drilling**. Those middle components do **not** use the prop at all — they act purely as pass-through pipes.",
          "code": "// PROP DRILLING: Components 2, 3, and 4 carry 'user' without ever using it!\nfunction Component1() {\n  const [user, setUser] = useState('Ahmed');\n  return <Component2 user={user} />;\n}\nfunction Component2({ user }) {\n  return <Component3 user={user} />;\n}\nfunction Component3({ user }) {\n  return <Component4 user={user} />;\n}\nfunction Component4({ user }) {\n  return <Component5 user={user} />;\n}\nfunction Component5({ user }) {\n  // Finally! The only descendant that actually needed 'user':\n  return <h2>Hello {user}!</h2>;\n}",
          "bullets": [
            "**Polluted component APIs:** Intermediate components (`Component2`–`Component4`) accept props unrelated to their own UI job.",
            "**Brittle refactoring:** Renaming a prop or adding a new consumer 8 levels deep (`UserAvatar`) forces edits across all 7 layers in between.",
            "**Classic Context use-cases (Slide 6):** Logged-in user / auth state, app theme (`light` / `dark`), preferred language / locale, shopping cart, and app-wide settings."
          ],
          "callout": {
            "type": "insight",
            "title": "Context + useState Together",
            "text": "React Context is NOT a replacement for useState — a Provider component still holds reactive state with useState and broadcasts both the state value and updater functions down the tree via Context."
          }
        },
        {
          "slideRef": "Slide 8",
          "heading": "2. The Three-Step Context API Overview",
          "body": "**React Context** eliminates prop drilling across a subtree in **three steps**: **(1) Create** a Context object with `createContext()`, **(2) Provide** the value high in the tree with `<Context.Provider value={...}>`, and **(3) Consume** it directly at any depth with `useContext(Context)`.",
          "code": "// STEP 1 — Create the Context (UserContext.js)\nimport { createContext } from 'react';\nconst UserContext = createContext();\nexport default UserContext;\n\n// STEP 2 — Provide the Value to a Subtree (App.jsx)\nimport { useState } from 'react';\nimport UserContext from './UserContext';\n\nfunction App() {\n  const [user, setUser] = useState('Ahmed');\n  return (\n    <UserContext.Provider value={user}>\n      <Component2 /> {/* No user prop needed! */}\n    </UserContext.Provider>\n  );\n}\n\n// STEP 3 — Consume Anywhere Below (Component5.jsx)\nimport { useContext } from 'react';\nimport UserContext from './UserContext';\n\nfunction Component5() {\n  const user = useContext(UserContext); // Direct access — zero prop drilling!\n  return <h2>Hello {user}!</h2>;\n}",
          "table": {
            "columns": [
              "Step",
              "React API",
              "Where It Lives & Role"
            ],
            "rows": [
              [
                "Step 1: Create",
                "`createContext(defaultVal)`",
                "Dedicated context file — creates the Context channel"
              ],
              [
                "Step 2: Provide",
                "`<Ctx.Provider value={...}>`",
                "Ancestor / `App` / `main.jsx` — supplies data to all descendants"
              ],
              [
                "Step 3: Consume",
                "`useContext(Ctx)`",
                "Any descendant component — reads the nearest Provider’s `value`"
              ]
            ]
          }
        },
        {
          "slideRef": "Slide 9",
          "heading": "3. Step 1 in Detail — createContext() & Default Fallback Value",
          "body": "Calling **`createContext()`** returns a Context object exposing `.Provider` *(for parent wrapping)* and the identifier passed to `useContext()` *(for child reading)*. You may optionally pass a **default fallback value** — such as `createContext('light')` or `createContext(null)` — which is used **only** when a component calls `useContext` with **no matching `<Provider>` above it** in the tree.",
          "code": "import { createContext } from 'react';\n\n// Optional default argument: used ONLY if no <ThemeContext.Provider> wraps the consumer!\nconst ThemeContext = createContext('light');\n\n// Project convention: create one context per concern in its own file\n// e.g. src/context/ThemeContext.jsx, src/context/AuthContext.jsx\nexport default ThemeContext;",
          "bullets": [
            "**One file per concern:** Keep `ThemeContext.jsx`, `AuthContext.jsx`, and `LanguageContext.jsx` separate so unrelated state updates do not trigger app-wide re-renders.",
            "Exam Trap: `createContext(\"light\")` is **NOT** used if you render `<ThemeContext.Provider value={undefined}>` — the default argument only activates when there is **no Provider ancestor at all**!"
          ],
          "callout": {
            "type": "warning",
            "title": "Why Production Code Often Uses createContext(null)",
            "text": "Passing null as the default (createContext(null)) makes it easy for a custom hook (useTheme / useAuth) to detect missing Providers immediately and throw a clear developer error!"
          }
        },
        {
          "slideRef": "Slides 10–13",
          "heading": "4. Steps 2 & 3 — Provider Scope, useContext() & Full W3Schools Example",
          "body": "Wrapping `<Component2 />` inside **`<UserContext.Provider value={user}>`** makes `user` readable by *every* component inside that JSX subtree, no matter how deeply nested. Intermediate components (`Component2`, `Component3`, `Component4`) stay completely clean.",
          "code": "import { useState, createContext, useContext } from 'react';\n\nconst UserContext = createContext();\n\nfunction Component1() {\n  const [user] = useState('Linus');\n  return (\n    <UserContext.Provider value={user}>\n      <h1>Hello {user}!</h1>\n      <Component2 /> {/* No user prop passed! */}\n    </UserContext.Provider>\n  );\n}\n\nfunction Component2() { return (<><h1>Component 2</h1><Component3 /></>); }\nfunction Component3() { return (<><h1>Component 3</h1><Component4 /></>); }\nfunction Component4() { return (<><h1>Component 4</h1><Component5 /></>); }\n\n// Component5 is the ONLY descendant that needs 'user':\nfunction Component5() {\n  const user = useContext(UserContext);\n  return (\n    <>\n      <h1>Component 5</h1>\n      <h2>Hello {user} again!</h2>\n    </>\n  );\n}",
          "table": {
            "columns": [
              "Aspect",
              "Without Context (Prop Drilling)",
              "With Context API"
            ],
            "rows": [
              [
                "Intermediates (`Comp2`–`Comp4`)",
                "Forced to accept & forward `{ user }`",
                "Completely clean — zero `user` props"
              ],
              [
                "Deep Consumer (`Comp5`)",
                "Receives `user` after 4 manual hops",
                "Reads `useContext(UserContext)` directly"
              ],
              [
                "Adding Another Consumer",
                "Must thread props through parents",
                "Zero changes to intermediate components"
              ],
              [
                "Provider Lookup Rule",
                "N/A (explicit parent-to-child prop)",
                "Walks **upward** to the **nearest** matching `Provider`"
              ]
            ]
          }
        },
        {
          "slideRef": "Slides 15–16",
          "heading": "5. Wrapping useContext in a Custom Hook (useTheme + Error Guard)",
          "body": "Without a helper hook, every consumer has to import **both** `useContext` from React **and** the raw `ThemeContext` object. Exporting a **custom hook** (`useTheme()` or `useAuth()`) reduces consumers to a **single import** and adds a runtime **error guard** if someone accidentally renders the component outside its `<Provider>`.",
          "code": "// WITHOUT custom hook (repetitive 2-import boilerplate in every file):\nimport { useContext } from 'react';\nimport { ThemeContext } from '../context/ThemeContext';\nfunction Navbar() {\n  const { theme, toggleTheme } = useContext(ThemeContext);\n}\n\n// WITH custom hook + error guard (clean industry-standard pattern):\nexport function useTheme() {\n  const context = useContext(ThemeContext);\n  if (!context) {\n    throw new Error('useTheme must be used within a ThemeProvider');\n  }\n  return context;\n}\n\n// Now every consumer needs just ONE clean import:\nimport { useTheme } from '../context/ThemeContext';\nfunction Footer() {\n  const { theme } = useTheme();\n}",
          "bullets": [
            "**Single import per consumer:** Components never touch the raw `ThemeContext` object directly.",
            "**Fail-fast debugging:** Calling `useTheme()` outside `<ThemeProvider>` throws an explicit, actionable error instead of crashing silently with `Cannot destructure property \"theme\" of null`.",
            "**Industry standard:** Libraries like React Router (`useNavigate`, `useParams`) and TanStack Query (`useQuery`) use this exact custom-hook wrapper pattern."
          ]
        },
        {
          "slideRef": "Slides 18–20",
          "heading": "6. Complete ThemeContext File & How Live Toggling Works",
          "body": "A complete context module exports **both** a stateful **`ThemeProvider`** component *(which owns `useState` and passes `{ theme, toggleTheme }` via `value`)* and the **`useTheme()`** custom hook. When a user clicks `\"Switch to Dark\"`, `setTheme` updates the Provider’s state and **all consumers** (`Navbar`, `DeepButton`) automatically re-render with the new theme.",
          "code": "// src/context/ThemeContext.jsx — Complete 3-part Context Module\nimport { createContext, useContext, useState } from 'react';\n\n// 1. Create context (null default triggers custom hook guard if unwrapped)\nconst ThemeContext = createContext(null);\n\n// 2. Provider component — owns state + actions\nexport function ThemeProvider({ children }) {\n  const [theme, setTheme] = useState('light');\n\n  const toggleTheme = () => {\n    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));\n  };\n\n  // Supply BOTH state and updater function in an object:\n  return (\n    <ThemeContext.Provider value={{ theme, toggleTheme }}>\n      {children}\n    </ThemeContext.Provider>\n  );\n}\n\n// 3. Custom hook — the sole public consumer API\nexport function useTheme() {\n  const context = useContext(ThemeContext);\n  if (!context) {\n    throw new Error('useTheme must be used within a ThemeProvider');\n  }\n  return context;\n}\n\n// Consuming 8 levels deep with ZERO prop drilling:\nfunction DeepButton({ label }) {\n  const { theme, toggleTheme } = useTheme();\n  return (\n    <button className={`btn-${theme}`} onClick={toggleTheme}>\n      {label} (Current: {theme})\n    </button>\n  );\n}",
          "callout": {
            "type": "tip",
            "title": "Wrap High in main.jsx",
            "text": "Wrapping <ThemeProvider><App /></ThemeProvider> inside main.jsx guarantees that Navbar, pages, modals, and deeply nested buttons all share the exact same theme state."
          }
        },
        {
          "slideRef": "Slides 22–24",
          "heading": "7. AuthContext — Project-Ready Global Authentication State",
          "body": "Authentication is the quintessential Context use-case: `Navbar` *(shows user name & Logout)*, `LoginPage` *(calls `login()`)*, `Dashboard` *(greets user)*, and `PrivateRoute` *(blocks unauthenticated access)* sit at completely different tree depths. Notice how **`isAuthenticated`** is computed as **derived state** (`user !== null`) rather than stored in a second `useState`!",
          "code": "// src/context/AuthContext.jsx\nimport { createContext, useContext, useState } from 'react';\n\nconst AuthContext = createContext(null);\n\nexport function AuthProvider({ children }) {\n  const [user, setUser] = useState(null);\n\n  const login = (userData) => {\n    // In production: verify credentials against backend API first\n    setUser(userData);\n  };\n\n  const logout = () => {\n    setUser(null);\n  };\n\n  // Derived boolean — never goes out of sync with 'user'!\n  const isAuthenticated = user !== null;\n\n  return (\n    <AuthContext.Provider value={{ user, login, logout, isAuthenticated }}>\n      {children}\n    </AuthContext.Provider>\n  );\n}\n\nexport function useAuth() {\n  const context = useContext(AuthContext);\n  if (!context) {\n    throw new Error('useAuth must be used within an AuthProvider');\n  }\n  return context;\n}",
          "bullets": [
            "**In `Navbar.jsx`:** Destructure `const { user, logout, isAuthenticated } = useAuth()` to toggle between `\"Hi, Ahmed!\"` + `<button onClick={logout}>Log Out</button>` and `\"Not logged in\"`.",
            "**In `LoginPage.jsx`:** Destructure `const { login } = useAuth()` and call `login({ name: \"Ahmed\", role: \"student\" })` upon valid login."
          ]
        },
        {
          "slideRef": "Slide 25",
          "heading": "8. AuthContext Gatekeeper — The PrivateRoute Pattern & JWT Extension",
          "body": "A **`PrivateRoute`** wrapper component reads `isAuthenticated` from `useAuth()` and acts as a security gate: if the visitor is unauthenticated, it renders an `\"Access Denied\"` fallback *(or a React Router `<Navigate to=\"/login\" />` redirect, covered in Lecture 9)*; otherwise it renders `{children}`.",
          "code": "// src/components/PrivateRoute.jsx (Lecture 8 Gatekeeper Pattern)\nimport { useAuth } from '../context/AuthContext';\n\nfunction PrivateRoute({ children }) {\n  const { isAuthenticated } = useAuth();\n\n  if (!isAuthenticated) {\n    return (\n      <div>\n        <h2>Access Denied</h2>\n        <p>Please log in to view this page.</p>\n      </div>\n    );\n  }\n\n  return children;\n}\n\n// Usage inside App.jsx:\nfunction App() {\n  return (\n    <AuthProvider>\n      <Navbar />\n      <PrivateRoute>\n        <Dashboard />\n      </PrivateRoute>\n      <LoginPage />\n    </AuthProvider>\n  );\n}",
          "callout": {
            "type": "insight",
            "title": "Production AuthContext Extension (Slide 25)",
            "text": "In a full-stack production app, AuthProvider also persists a JWT token in localStorage, validates token expiry on mount inside useEffect, and attaches Authorization: Bearer <token> headers to protected fetch calls."
          }
        },
        {
          "slideRef": "Slides 27–28",
          "heading": "9. Multiple Contexts & The AppProviders Composition Pattern",
          "body": "A single component can call **as many context hooks as it needs** (`useTheme()` and `useAuth()` work completely independently). To keep `main.jsx` tidy as an app grows, compose all Providers inside a dedicated **`AppProviders.jsx`** wrapper.",
          "code": "// 1. Consuming BOTH contexts in one component (Dashboard / UserProfile):\nfunction UserProfile() {\n  const { theme } = useTheme();\n  const { user, isAuthenticated } = useAuth();\n\n  if (!isAuthenticated) return <p>Please log in.</p>;\n\n  return (\n    <div style={{\n      background: theme === 'light' ? '#fff' : '#333',\n      color: theme === 'light' ? '#000' : '#fff',\n      padding: '16px',\n    }}>\n      <h2>Welcome, {user.name}!</h2>\n      <p>Role: {user.role} | Theme: {theme}</p>\n    </div>\n  );\n}\n\n// 2. src/AppProviders.jsx — Compose all global providers cleanly:\nexport default function AppProviders({ children }) {\n  return (\n    <AuthProvider>\n      <ThemeProvider>\n        {children}\n      </ThemeProvider>\n    </AuthProvider>\n  );\n}\n// In main.jsx: <AppProviders><App /></AppProviders>",
          "bullets": [
            "Exam Trap: **Never create a single giant \"God Context\"** holding user, theme, notifications, form drafts, and modals together — when *any* field inside a Context changes, **every** component consuming that Context re-renders!"
          ]
        },
        {
          "slideRef": "Slide 29",
          "heading": "10. Context Nesting — Overriding Values in a Subtree",
          "body": "Because `useContext` walks **upward** and stops at the **first (nearest) matching `Provider`** it encounters, you can nest another Provider of the *same* Context deeper in the tree to **override** its value for a specific section *(such as a light-themed `<Footer />` inside a dark-themed page)*.",
          "code": "function App() {\n  return (\n    <ThemeContext.Provider value=\"dark\">\n      <Navbar />      {/* Nearest Provider above = \"dark\" */}\n      <MainContent /> {/* Nearest Provider above = \"dark\" */}\n\n      {/* Override ONLY the Footer subtree with a nested Provider: */}\n      <ThemeContext.Provider value=\"light\">\n        <Footer />    {/* Nearest Provider above = \"light\" (overridden!) */}\n      </ThemeContext.Provider>\n    </ThemeContext.Provider>\n  );\n}",
          "bullets": [
            "**Nearest Provider wins:** Components inside `<Footer />` read `\"light\"`, while `<Navbar />` and `<MainContent />` still read `\"dark\"`.",
            "**Real-world uses:** Section-level theme overrides, admin panels with distinct palettes, multi-step wizards with isolated step contexts, and Storybook component previews."
          ]
        },
        {
          "slideRef": "Slide 30",
          "heading": "11. Context vs. Props vs. Local State — Decision Guide & Performance",
          "body": "Context is powerful, but **not** every piece of state belongs in Context! Every time a Provider’s `value` changes, **all components calling `useContext` for that Context re-render**. Use Slide 30’s decision matrix to pick between **Local `useState`**, **Props**, and **Context**:",
          "table": {
            "columns": [
              "Scenario",
              "Use Context?",
              "Recommended Choice & Reason"
            ],
            "rows": [
              [
                "Data needed only inside 1 component",
                "No",
                "**Local `useState`** — keep state as close as possible to where it is used"
              ],
              [
                "Data needed 1–2 levels deep",
                "No",
                "**Props** — explicit, simple, and easy to trace"
              ],
              [
                "Data needed 3+ levels deep",
                "Yes",
                "**Context** — eliminates painful prop drilling chains"
              ],
              [
                "Multiple distant/sibling branches share data",
                "Yes",
                "**Context** (lifted into a Provider) beats long prop chains"
              ],
              [
                "Reusable UI library component (`<Button />`)",
                "No",
                "**Props** — keeps the component portable and decoupled"
              ],
              [
                "App-wide theme (`light`/`dark`) or locale (`EN`/`AR`)",
                "Yes",
                "**Context** — classic low-frequency global preference"
              ],
              [
                "Authenticated user (`user`, `login`, `logout`)",
                "Yes",
                "**Context** — needed across Navbar, routes, and pages"
              ],
              [
                "High-frequency data (every keystroke / mouse move)",
                "No",
                "**Local `useState`** — putting fast-changing values in Context triggers massive re-renders!"
              ]
            ]
          },
          "callout": {
            "type": "warning",
            "title": "Split Contexts by Update Frequency",
            "text": "Separate rarely changing state (like AuthContext user info) from more frequently toggled UI state (like ThemeContext or sidebar state) so toggling dark mode never forces auth-only consumers to re-render."
          }
        },
        {
          "slideRef": "Slides 32–36",
          "heading": "12. Recommended Context File Structure & Complete Architecture",
          "body": "In a clean React project, place every Context module under **`src/context/`** and export **three named items** per file (`XxxContext`, `XxxProvider`, and `useXxx`). Consumers import *only* the custom hook, while `main.jsx` *(or `AppProviders.jsx`)* mounts the Providers at the root.",
          "code": "// Recommended Project Layout (Slide 34):\n// src/\n//   context/\n//     AuthContext.jsx    --> createContext, AuthProvider, useAuth()\n//     ThemeContext.jsx   --> createContext, ThemeProvider, useTheme()\n//   components/\n//     Navbar.jsx         --> imports useAuth, useTheme\n//     Dashboard.jsx      --> imports useAuth, useTheme\n//     PrivateRoute.jsx   --> imports useAuth\n//     LoginPage.jsx      --> imports useAuth\n//   App.jsx\n//   main.jsx             --> wraps <App /> with AuthProvider + ThemeProvider\n\nfunction Dashboard() {\n  const { user } = useAuth();\n  const { theme, toggleTheme } = useTheme();\n  return (\n    <main style={{\n      background: theme === 'light' ? '#f8f9fa' : '#121212',\n      color: theme === 'light' ? '#212529' : '#e0e0e0',\n      minHeight: '100vh',\n      padding: '24px',\n    }}>\n      <h1>Welcome, {user?.name}!</h1>\n      <p>Your department: {user?.dept}</p>\n      <button onClick={toggleTheme}>\n        Switch to {theme === 'light' ? 'Dark' : 'Light'} mode\n      </button>\n    </main>\n  );\n}"
        }
      ],
      "summary": [
        "Prop drilling passes props through intermediate components that do not use them; React Context broadcasts data to any descendant in a subtree without prop chains.",
        "Three-step Context workflow: createContext(defaultValue) → <Context.Provider value={...}> → useContext(Context).",
        "useContext always walks upward in the component tree and reads from the nearest matching Provider above it (falling back to createContext’s default ONLY if no Provider ancestor exists).",
        "Always wrap useContext in a custom hook (useTheme, useAuth) with an if (!context) throw new Error(...) guard for single-import ergonomics and instant debugging.",
        "Derive booleans like isAuthenticated = user !== null inside AuthProvider instead of duplicating state.",
        "Split contexts by concern and update frequency (never build one giant \"God Context\"), compose providers in AppProviders.jsx, and keep 1–2 level data or every-keystroke inputs in props/local state."
      ],
      "quiz": [
        {
          "id": "rl8-q1",
          "question": "When is the default value passed to createContext(\"light\") actually used by useContext(ThemeContext)?",
          "options": [
            "Whenever a <ThemeContext.Provider value={undefined}> is rendered anywhere in the app's tree",
            "Only when there is no matching <ThemeContext.Provider> anywhere above the consuming component",
            "On the first render of every Provider, before its value has been calculated by useEffect",
            "Whenever a consumer component re-renders after the Provider's value has changed twice"
          ],
          "answerIndex": 1,
          "explanation": "React only falls back to the createContext(defaultValue) argument when no matching Provider wraps the consuming component anywhere above it in the tree."
        },
        {
          "id": "rl8-q2",
          "question": "If an outer <ThemeContext.Provider value=\"dark\"> wraps the whole App, and an inner <ThemeContext.Provider value=\"light\"> wraps <Footer />, what value does useContext(ThemeContext) return inside <Footer />?",
          "options": [
            "\"dark\" because the outermost Provider always wins over inner ones",
            "\"light\" because useContext walks upward and stops at the nearest matching Provider",
            "An array [\"dark\", \"light\"] holding both Provider values in order",
            "It throws a runtime error because one Context can't have two Providers"
          ],
          "answerIndex": 1,
          "explanation": "Nested Providers are valid and intentional: useContext always resolves to the closest matching Provider ancestor in the component tree."
        },
        {
          "id": "rl8-q3",
          "question": "Why is putting rapidly changing text-input keystrokes into a single app-wide \"God Context\" a bad practice?",
          "options": [
            "Context values can only hold strings, so form objects must be converted to text first",
            "Every change to a Provider’s value forces ALL components consuming that Context across the app to re-render",
            "useContext can't be called inside function components that also use the useState hook",
            "Vite removes Context Providers from production builds, so the typed text would be lost"
          ],
          "answerIndex": 1,
          "explanation": "Whenever a Context value updates, every consumer of that Context re-renders. Fast-changing form keystrokes belong in local state, and global contexts should be split by concern."
        },
        {
          "id": "rl8-q4",
          "question": "What are the two main benefits of exporting a custom useAuth() hook instead of exporting AuthContext directly?",
          "options": [
            "Consumers need one import AND get a clear error outside <AuthProvider>",
            "It encrypts the stored token automatically AND minifies the AuthContext file",
            "It lets consumers call the hook inside loops AND skip the Rules of Hooks",
            "It stops AuthProvider from re-rendering AND caches the user in localStorage"
          ],
          "answerIndex": 0,
          "explanation": "Wrapping useContext(AuthContext) in useAuth() eliminates repetitive double imports and guards against missing Provider wrappers with an explicit Error message."
        },
        {
          "id": "rl8-q5",
          "question": "What are the three steps of the Context API, in order?",
          "options": [
            "Declare a global variable in main.jsx, export it from the file, and import it in every component that needs it",
            "Install a separate context package, link it in index.html, and fetch the shared value with fetch()",
            "Create the context with createContext(), wrap components in its Provider with a value, and read it with useContext()",
            "Call useContext() first, then createContext() inside each child, and render a Consumer for every value"
          ],
          "answerIndex": 2,
          "explanation": "createContext() creates the context object, <Context.Provider value={...}> supplies the data to a subtree, and useContext(Context) reads it in any component inside."
        }
      ]
    },
    {
      "id": "react-l9",
      "labId": "lab-react-l9",
      "number": "Lecture 9",
      "title": "React Router v6: Client-Side Navigation, Dynamic Params & Protected Routes",
      "subtitle": "Server-side vs client-side SPA routing, BrowserRouter/Routes/Route, Link vs <a> reload trap, NavLink active styling, useParams, useNavigate, Outlet nested layouts, and ProtectedRoute",
      "totalSlides": 34,
      "sections": [
        {
          "slideRef": "Slides 1–6",
          "heading": "1. Server-Side (MPA) vs. Client-Side (SPA) Routing & React Router v6",
          "body": "In traditional **server-side routing (MPA)**, clicking a link sends a full HTTP request to the server, downloads a brand-new HTML page, triggers a **full browser reload**, and **wipes all in-memory React state**. With **client-side routing (`react-router-dom` v6)**, JavaScript intercepts navigation via the browser History API, updates the URL bar instantly, swaps **only** the matching component, and **preserves React state**.",
          "code": "# Install React Router DOM v6 in a Vite React project:\nnpm install react-router-dom\n\n# Core v6 Building Blocks (Slide 6):\n# - BrowserRouter   : Wraps the entire app to enable History API routing\n# - Routes          : Container that picks the single best-matching Route\n# - Route           : Maps a URL path=\"...\" to an element={<Page />}\n# - Link / NavLink  : Client-side navigation links (NavLink adds active styling)\n# - useNavigate     : Hook for programmatic navigation in JS handlers\n# - useParams       : Hook to read dynamic :id URL path segments\n# - Navigate        : Declarative redirect component (used in ProtectedRoute)\n# - Outlet          : Placeholder where nested child routes render inside a Layout",
          "table": {
            "columns": [
              "Feature",
              "Server-Side Routing (MPA)",
              "Client-Side Routing (React Router SPA)"
            ],
            "rows": [
              [
                "Page Reload",
                "Full browser reload on every click",
                "**No reload** — smooth instant view swap"
              ],
              [
                "HTML Network Request",
                "Every page transition",
                "**First load only** (subsequent calls fetch JSON only)"
              ],
              [
                "Speed (After Initial Load)",
                "Slower (re-parses HTML/CSS/JS)",
                "**Instant** client-side component switch"
              ],
              [
                "In-Memory React State",
                "**Lost** on every navigation",
                "**Preserved** across route changes (`AuthContext`, `ThemeContext`)"
              ],
              [
                "Bookmarkable URLs & Back Button",
                "Yes",
                "**Yes** (synced via HTML5 History API)"
              ],
              [
                "Default SEO",
                "Easy out of the box",
                "Needs SSR / metadata setup if public search indexing is critical"
              ]
            ]
          }
        },
        {
          "slideRef": "Slides 8–9",
          "heading": "2. Setting Up BrowserRouter, Routes, Route & v6 Path Matching Rules",
          "body": "Wrap `<App />` once inside **`<BrowserRouter>`** *(typically in `main.jsx`)*. Inside `App.jsx`, place **`<Route>`** entries inside **`<Routes>`**. In React Router **v6**, `<Route>` takes a JSX **`element={<Home />}`** prop *(replacing v5’s `component={Home}`)* and `<Routes>` automatically ranks and selects the **most specific match** *(eliminating v5’s `exact` prop!)*.",
          "code": "// main.jsx — One-time root wrapper\nimport { createRoot } from 'react-dom/client';\nimport { BrowserRouter } from 'react-router-dom';\nimport App from './App';\n\ncreateRoot(document.getElementById('root')).render(\n  <BrowserRouter>\n    <App />\n  </BrowserRouter>\n);\n\n// App.jsx — Route matching patterns (Slide 9)\nimport { Routes, Route } from 'react-router-dom';\n\nfunction App() {\n  return (\n    <Routes>\n      <Route path=\"/\" element={<Home />} />\n      <Route path=\"/about\" element={<About />} />\n      <Route path=\"/courses/:id\" element={<CourseDetail />} />\n      <Route path=\"/admin\" element={<AdminLayout />}>\n        <Route path=\"users\" element={<Users />} />\n        <Route path=\"stats\" element={<Stats />} />\n      </Route>\n      {/* Catch-all wildcard — ALWAYS place last for 404 Not Found! */}\n      <Route path=\"*\" element={<NotFound />} />\n    </Routes>\n  );\n}",
          "table": {
            "columns": [
              "URL Visited",
              "Matched Route Pattern",
              "Rendered Component(s)"
            ],
            "rows": [
              [
                "`/`",
                "`path=\"/\"`",
                "`Home`"
              ],
              [
                "`/about`",
                "`path=\"/about\"`",
                "`About`"
              ],
              [
                "`/courses/3`",
                "`path=\"/courses/:id\"`",
                "`CourseDetail` (`id = \"3\"`)"
              ],
              [
                "`/admin/users`",
                "`/admin` + child `users`",
                "`AdminLayout` + `Users` (via `<Outlet />`)"
              ],
              [
                "`/oops`",
                "`path=\"*\"` (wildcard)",
                "`NotFound` (404 page)"
              ]
            ]
          }
        },
        {
          "slideRef": "Slides 10–12",
          "heading": "3. <Link to=\"...\"> vs. The Plain <a href=\"...\"> Full-Reload Trap",
          "body": "Using a raw HTML **`<a href=\"/about\">`** for internal SPA navigation is a classic bug: the browser performs a full HTTP document reload and **destroys all React state**. Always use **`<Link to=\"/about\">`** from `react-router-dom` — it still renders an accessible `<a>` tag in the DOM, but intercepts the click event (`preventDefault`) and updates the route client-side!",
          "code": "import { Link } from 'react-router-dom';\n\nfunction Navbar() {\n  return (\n    <nav>\n      {/* WRONG for internal SPA routes — causes full page reload & wipes state! */}\n      {/* <a href=\"/about\">About</a> */}\n\n      {/* CORRECT — uses 'to' prop (NOT href) for instant client-side navigation: */}\n      <Link to=\"/\">Home</Link> |{' '}\n      <Link to=\"/about\">About</Link> |{' '}\n      <Link to=\"/contact\">Contact</Link> |{' '}\n\n      {/* Link to a dynamic route segment: */}\n      <Link to=\"/courses/3\">Course 3</Link> |{' '}\n\n      {/* Link passing invisible History state to the target route: */}\n      <Link to=\"/profile\" state={{ from: 'navbar' }}>Profile</Link>\n    </nav>\n  );\n}",
          "table": {
            "columns": [
              "Behaviour",
              "Plain HTML `<a href=\"/about\">`",
              "React Router `<Link to=\"/about\">`"
            ],
            "rows": [
              [
                "Page Reload",
                "Triggers **full browser reload**",
                "**No reload** — client-side History push"
              ],
              [
                "React & Context State",
                "**Destroyed / reset** to initial values",
                "**100% preserved**"
              ],
              [
                "Attribute Name",
                "`href=\"...\"`",
                "`to=\"...\"` (renders `<a>` in HTML DOM)"
              ],
              [
                "When to Use",
                "External URLs (`https://example.edu`, `mailto:`)",
                "All internal routes inside your React SPA"
              ]
            ]
          },
          "callout": {
            "type": "warning",
            "title": "Exam Trap: Never Use <a href> for Internal SPA Routes",
            "text": "If you check DevTools → Network while clicking <Link to=\"/about\">, zero new HTML document requests are made. With <a href=\"/about\">, the entire bundle reloads and AuthContext user state vanishes!"
          }
        },
        {
          "slideRef": "Slides 13–14",
          "heading": "4. <NavLink> — Automatic Active Styling vs. <Link>",
          "body": "**`<NavLink>`** is a specialized version of `<Link>` built for **navigation menus, tabs, and sidebars**: it knows whether its `to` path matches the current URL and passes **`{ isActive }`** to a `style` or `className` callback function *(and applies `.active` automatically by default)*.",
          "code": "import { NavLink } from 'react-router-dom';\n\n// Option A — Dynamic inline style function receiving { isActive }:\nconst navLinkStyles = ({ isActive }) => ({\n  color: isActive ? '#007bff' : '#333',\n  fontWeight: isActive ? 'bold' : 'normal',\n  textDecoration: isActive ? 'none' : 'underline',\n  padding: '5px 10px',\n});\n\nfunction MainNav() {\n  return (\n    <nav>\n      <NavLink to=\"/\" end style={navLinkStyles}>Home</NavLink>\n      <NavLink to=\"/about\" style={navLinkStyles}>About</NavLink>\n\n      {/* Option B — Dynamic className callback: */}\n      <NavLink\n        to=\"/contact\"\n        className={({ isActive }) => (isActive ? 'nav-item active-tab' : 'nav-item')}\n      >\n        Contact\n      </NavLink>\n    </nav>\n  );\n}",
          "table": {
            "columns": [
              "Feature",
              "`<Link>`",
              "`<NavLink>`"
            ],
            "rows": [
              [
                "Prevents Page Reload",
                "Yes",
                "Yes"
              ],
              [
                "Active Route Detection",
                "No",
                "**Yes** — exposes `{ isActive }` boolean"
              ],
              [
                "`style` / `className` Function",
                "No (static only)",
                "**Yes** — `({ isActive }) => ...` + default `.active` class"
              ],
              [
                "Ideal Use Case",
                "Cards, inline links, `\"Back to list\"` buttons",
                "Top navbars, sidebars, tab bars"
              ]
            ]
          }
        },
        {
          "slideRef": "Slides 16–17",
          "heading": "5. Programmatic Navigation with useNavigate() & History Controls",
          "body": "When navigation should happen **in response to code logic** — such as after a form submission, login check, delete action, or countdown timer — call **`const navigate = useNavigate()`**. Prefer `<Link>` / `<NavLink>` whenever the user simply clicks a link; reserve `useNavigate()` for event handlers and effects.",
          "code": "import { useState } from 'react';\nimport { useNavigate } from 'react-router-dom';\n\nfunction LoginPage() {\n  const navigate = useNavigate();\n  const [name, setName] = useState('');\n\n  const handleLogin = (e) => {\n    e.preventDefault();\n    // 1. Push a new route after form submission:\n    navigate('/dashboard');\n  };\n\n  return (\n    <form onSubmit={handleLogin}>\n      <input value={name} onChange={(e) => setName(e.target.value)} placeholder=\"Enter name\" />\n      <button type=\"submit\">Login</button>\n      {/* History delta navigation (-1 = Back, +1 = Forward): */}\n      <button type=\"button\" onClick={() => navigate(-1)}>Back</button>\n      {/* Replace current history entry so Back button doesn't return here: */}\n      <button type=\"button\" onClick={() => navigate('/login', { replace: true })}>\n        Redirect (Replace History)\n      </button>\n    </form>\n  );\n}",
          "table": {
            "columns": [
              "Call Signature",
              "Browser History Effect"
            ],
            "rows": [
              [
                "`navigate(\"/dashboard\")`",
                "Pushes `/dashboard` onto history stack (Back returns to previous page)"
              ],
              [
                "`navigate(`/courses/${id}`)`",
                "Pushes a dynamic parameterized path"
              ],
              [
                "`navigate(-1)` / `navigate(1)`",
                "Moves **Back** 1 step / **Forward** 1 step in browser history"
              ],
              [
                "`navigate(\"/login\", { replace: true })`",
                "**Replaces** current history entry (Back button skips the replaced URL)"
              ]
            ]
          },
          "bullets": [
            "Exam Trap: `useNavigate()` **only works inside `<BrowserRouter>`** — calling `useNavigate()` in a component rendered outside `<BrowserRouter>` throws an immediate runtime error!"
          ]
        },
        {
          "slideRef": "Slides 19–20",
          "heading": "6. URL Parameters (:id) & Reading Dynamic Segments with useParams()",
          "body": "Prefixing a path segment with a colon — such as **`/courses/:id`** or **`/customer/:customerName`** — declares a **dynamic URL parameter**. One component handles *any* matching URL (`/courses/1`, `/courses/42`, `/courses/webcourse`) by calling **`useParams()`**, which returns a key-value object of matched parameters.",
          "code": "import { Routes, Route, Link, useParams } from 'react-router-dom';\n\n// Route definitions (supports one OR multiple :params in the same path!):\n// <Route path=\"/courses/:id\" element={<CourseDetail />} />\n// <Route path=\"/course/:courseId/lesson/:lessonId\" element={<LessonView />} />\n\nfunction CourseDetail() {\n  // URL \"/courses/42\"  -->  useParams() returns { id: \"42\" } (ALWAYS a string!)\n  const { id } = useParams();\n  const numericId = Number(id); // Convert when comparing against numeric IDs!\n\n  return (\n    <div>\n      <h1>Course Parameter: {id}</h1>\n      <p>Numeric ID check: {numericId}</p>\n    </div>\n  );\n}",
          "callout": {
            "type": "warning",
            "title": "Exam Trap: useParams() Values Are ALWAYS Strings!",
            "text": "For URL /courses/42, const { id } = useParams() gives \"42\" (typeof id === \"string\"), NOT the number 42! If your array has numeric IDs ({ id: 42 }), courses.find(c => c.id === id) returns undefined unless you convert with Number(id)!"
          }
        },
        {
          "slideRef": "Slide 21",
          "heading": "7. Fetching Data by Dynamic URL Parameter (useParams + useEffect)",
          "body": "In real SPAs, a detail page reads `:id` from **`useParams()`** and fetches that record inside **`useEffect`**. Including **`[id]`** in the `useEffect` dependency array is mandatory so that navigating directly from `/courses/3` to `/courses/5` *(where `CourseDetail` stays mounted!)* triggers a fresh fetch.",
          "code": "import { useParams, useNavigate } from 'react-router-dom';\nimport { useState, useEffect } from 'react';\n\nfunction CourseDetail() {\n  const { id } = useParams();\n  const navigate = useNavigate();\n  const [course, setCourse] = useState(null);\n  const [loading, setLoading] = useState(true);\n  const [error, setError] = useState(null);\n\n  useEffect(() => {\n    setLoading(true);\n    setError(null);\n    const load = async () => {\n      try {\n        const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);\n        if (!res.ok) throw new Error('Course not found');\n        setCourse(await res.json());\n      } catch (e) {\n        setError(e.message);\n      } finally {\n        setLoading(false);\n      }\n    };\n    load();\n  }, [id]); // CRITICAL: re-run whenever :id changes in the URL!\n\n  if (loading) return <p>Loading course {id}...</p>;\n  if (error) return <p>Error: {error}</p>;\n\n  return (\n    <div>\n      <h1>{course.title}</h1>\n      <p>{course.body}</p>\n      <button onClick={() => navigate(-1)}>← Back</button>\n    </div>\n  );\n}"
        },
        {
          "slideRef": "Slides 23–24",
          "heading": "8. ProtectedRoute — Guarding Private Pages with <Navigate replace />",
          "body": "Pages like `/dashboard` and `/profile` must only be accessible to logged-in users. Combining Lecture 8’s **`useAuth()`** with React Router’s declarative **`<Navigate to=\"/login\" replace />`** component redirects unauthenticated visitors immediately during render.",
          "code": "// src/components/ProtectedRoute.jsx\nimport { Navigate } from 'react-router-dom';\nimport { useAuth } from '../context/AuthContext';\n\nexport default function ProtectedRoute({ children }) {\n  const { isAuthenticated } = useAuth();\n\n  if (!isAuthenticated) {\n    // 'replace' overwrites /dashboard in history so Back doesn't loop!\n    return <Navigate to=\"/login\" replace />;\n  }\n\n  return children;\n}\n\n// Wrapping private routes inside App.jsx:\n<Routes>\n  <Route path=\"/\" element={<Home />} />\n  <Route path=\"/login\" element={<LoginPage />} />\n  <Route\n    path=\"/dashboard\"\n    element={\n      <ProtectedRoute>\n        <Dashboard />\n      </ProtectedRoute>\n    }\n  />\n  <Route path=\"*\" element={<NotFound />} />\n</Routes>",
          "callout": {
            "type": "insight",
            "title": "Why Pass replace to <Navigate to=\"/login\" replace />?",
            "text": "Without replace, visiting /dashboard while logged out pushes /login on top of /dashboard. If the user clicks the browser Back button from /login, they hit /dashboard again and get bounced right back to /login in an annoying redirect loop!"
          }
        },
        {
          "slideRef": "Slide 25",
          "heading": "9. Redirecting Back to the Intended URL After Login (useLocation)",
          "body": "For a polished user experience, if a visitor tries to open `/profile` while logged out, **`ProtectedRoute`** saves their attempted `location` inside route `state={{ from: location }}` via **`useLocation()`**. Once they log in on `LoginPage`, you read `location.state?.from?.pathname` and send them right back where they wanted to go!",
          "code": "import { Navigate, useLocation, useNavigate } from 'react-router-dom';\nimport { useAuth } from '../context/AuthContext';\n\n// 1. Save attempted destination in ProtectedRoute:\nfunction ProtectedRoute({ children }) {\n  const { isAuthenticated } = useAuth();\n  const location = useLocation();\n\n  if (!isAuthenticated) {\n    return <Navigate to=\"/login\" state={{ from: location }} replace />;\n  }\n  return children;\n}\n\n// 2. Read saved destination in LoginPage after login():\nfunction LoginPage() {\n  const navigate = useNavigate();\n  const location = useLocation();\n  const { login } = useAuth();\n\n  const handleLogin = (userData) => {\n    login(userData);\n    const dest = location.state?.from?.pathname || '/dashboard';\n    navigate(dest, { replace: true });\n  };\n  // ...render login form...\n}"
        },
        {
          "slideRef": "Slide 27",
          "heading": "10. Nested Routes, Shared <Layout /> & <Outlet /> (index Route)",
          "body": "**Nested routes** let a parent **`<Layout />`** *(containing a persistent `<nav>` and `<footer>`)* stay mounted across page transitions while child routes swap inside **`<Outlet />`**. Use **`<Route index element={<Home />} />`** for the default child rendered when the parent path `\"/\"` matches with no extra segment.",
          "code": "import { Routes, Route, NavLink, Outlet } from 'react-router-dom';\n\n// Parent Layout shell — Navbar & Footer stay mounted; child renders at <Outlet />!\nfunction Layout() {\n  return (\n    <>\n      <nav>\n        <NavLink to=\"/\" end>Home</NavLink>\n        <NavLink to=\"/courses\">Courses</NavLink>\n        <NavLink to=\"/about\">About</NavLink>\n      </nav>\n      <main>\n        <Outlet /> {/* <-- Child route (Home, Courses, CourseDetail, About) renders here! */}\n      </main>\n      <footer>Course Portal</footer>\n    </>\n  );\n}\n\n// Nested route configuration in App.jsx (note relative child paths without leading '/'):\n<Routes>\n  <Route path=\"/\" element={<Layout />}>\n    <Route index element={<Home />} />\n    <Route path=\"courses\" element={<Courses />} />\n    <Route path=\"courses/:id\" element={<CourseDetail />} />\n    <Route path=\"about\" element={<About />} />\n  </Route>\n  <Route path=\"/login\" element={<Login />} />\n</Routes>",
          "bullets": [
            "**`<Outlet />` is mandatory:** If a parent `<Route element={<Layout />}>` nests child `<Route>` tags, forgetting `<Outlet />` inside `Layout` means child pages will **never appear** on screen!",
            "**`index` route:** `<Route index element={<Home />} />` has no `path` prop — it renders inside `<Outlet />` when the URL matches the parent path `\"/\"` exactly."
          ]
        },
        {
          "slideRef": "Slides 28–34",
          "heading": "11. Full Project Route Map & Common Router v6 Traps",
          "body": "Slides 28–30 bring **Context API (Lecture 8)** and **React Router v6 (Lecture 9)** together into one production SPA architecture: an auth-aware `Layout` (`useAuth` + `NavLink` + `<Outlet />`), nested public pages, `ProtectedRoute`-guarded `/dashboard` & `/profile`, standalone `/login`, and a `path=\"*\"` 404 fallback.",
          "code": "// Complete App.jsx Route Map (Slide 29)\nfunction App() {\n  return (\n    <Routes>\n      {/* 1. Public pages sharing persistent Navbar + Footer via Layout + <Outlet /> */}\n      <Route path=\"/\" element={<Layout />}>\n        <Route index element={<Home />} />\n        <Route path=\"about\" element={<About />} />\n        <Route path=\"courses\" element={<Courses />} />\n        <Route path=\"courses/:id\" element={<CourseDetail />} />\n      </Route>\n\n      {/* 2. Authenticated pages guarded by ProtectedRoute */}\n      <Route\n        path=\"/dashboard\"\n        element={<ProtectedRoute><Dashboard /></ProtectedRoute>}\n      />\n      <Route\n        path=\"/profile\"\n        element={<ProtectedRoute><Profile /></ProtectedRoute>}\n      />\n\n      {/* 3. Standalone Login route + 4. Wildcard 404 Catch-All */}\n      <Route path=\"/login\" element={<Login />} />\n      <Route path=\"*\" element={<NotFound />} />\n    </Routes>\n  );\n}",
          "table": {
            "columns": [
              "Common Router Mistake",
              "Broken Code",
              "React Router v6 Fix"
            ],
            "rows": [
              [
                "Full page reload on click",
                "`<a href=\"/courses\">`",
                "`<Link to=\"/courses\">` or `<NavLink to=\"/courses\">`"
              ],
              [
                "Legacy v5 syntax in v6",
                "`<Switch>` / `<Route component={Home} exact />`",
                "`<Routes>` + `<Route element={<Home />} />`"
              ],
              [
                "Blank nested child routes",
                "Parent `<Layout />` missing `<Outlet />`",
                "Render `<Outlet />` inside `<Layout />` where children belong"
              ],
              [
                "Type mismatch on `:id`",
                "`courses.find(c => c.id === id)` (`42 === \"42\"`)",
                "Convert `Number(id)` or `String(c.id) === id`"
              ],
              [
                "Stale detail page on param change",
                "`useEffect(() => fetchId(id), [])`",
                "Include `[id]` in `useEffect` dependency array"
              ]
            ]
          }
        }
      ],
      "summary": [
        "Client-side routing intercepts URL transitions in JavaScript, swapping components without a full browser reload and preserving React + Context state.",
        "Core v6 setup: wrap the app in <BrowserRouter>, group routes in <Routes>, and map paths with <Route path=\"...\" element={<Page />} />.",
        "Never use <a href=\"/...\"> for internal SPA navigation — use <Link to=\"...\"> or <NavLink to=\"...\"> (which passes { isActive } for active menu styling).",
        "Use useNavigate() for code-triggered navigation (after form submit, login, or navigate(-1) Back), and pass { replace: true } on auth redirects.",
        "Read dynamic :param URL segments with useParams() (values are ALWAYS strings — convert with Number() if needed and include [id] in useEffect deps!).",
        "Use nested routes + <Outlet /> (with <Route index />) for persistent layouts, ProtectedRoute + <Navigate to=\"/login\" replace /> for private pages, and path=\"*\" last for 404 pages."
      ],
      "quiz": [
        {
          "id": "rl9-q1",
          "question": "Why must internal links in a React SPA use <Link to=\"/courses\"> instead of <a href=\"/courses\">?",
          "options": [
            "<a> triggers a full reload that wipes React state; <Link> doesn't",
            "HTML5 deprecated the <a> tag for internal links in 2024",
            "<Link> automatically fetches the page's JSON from the server",
            "<a> tags can't be styled with CSS inside React components"
          ],
          "answerIndex": 0,
          "explanation": "<Link> renders an accessible <a> tag in the DOM but intercepts clicks via the History API so React swaps components instantly without reloading the document."
        },
        {
          "id": "rl9-q2",
          "question": "Given <Route path=\"/courses/:id\" element={<CourseDetail />} /> and URL \"/courses/101\", what does const { id } = useParams() return?",
          "options": [
            "The number 381 (typeof id === \"number\")",
            "The string \"381\" (typeof id === \"string\")",
            "An array [\"courses\", \"381\"]",
            "undefined unless exact={true} is set on Route"
          ],
          "answerIndex": 1,
          "explanation": "URL path parameters returned by useParams() are always strings (\"381\"); convert with Number(id) when comparing against numeric IDs."
        },
        {
          "id": "rl9-q3",
          "question": "When nesting child <Route> elements inside <Route path=\"/\" element={<Layout />}>, what component MUST <Layout /> render so the matched child route appears?",
          "options": [
            "<BrowserRouter />",
            "<Outlet />",
            "<Navigate />",
            "<Switch />"
          ],
          "answerIndex": 1,
          "explanation": "<Outlet /> marks the exact slot inside the parent Layout component where React Router renders whichever nested child route matched (including <Route index />)."
        },
        {
          "id": "rl9-q4",
          "question": "Why does ProtectedRoute return <Navigate to=\"/login\" state={{ from: location }} replace /> with the replace prop?",
          "options": [
            "So the Back button doesn't loop back into the redirect",
            "It deletes the login cookies and clears localStorage",
            "It forces a full server-side reload of the login page",
            "It compiles the redirect into plain HTML for the server"
          ],
          "answerIndex": 0,
          "explanation": "replace overwrites the unauthenticated history entry so Back works naturally, and state={{ from: location }} lets LoginPage redirect the user back to their original target after signing in."
        },
        {
          "id": "rl9-q5",
          "question": "Which route shows a \"Not Found\" page for any URL that matches no other route?",
          "options": [
            "<Route default element={<NotFound />} />",
            "<Route path=\"404\" element={<NotFound />} />",
            "<Route path=\"*\" element={<NotFound />} />",
            "<Route path=\"/\" element={<NotFound />} />"
          ],
          "answerIndex": 2,
          "explanation": "In React Router v6 the splat path \"*\" matches anything that more specific routes did not match, so it is used for 404 pages."
        }
      ]
    }
  ],
  "labs": require('./labs/react'), // story, steps and starter/solution files live in labs/react/
  "quickTable": {
    "title": "Complete React Reference Matrix (Lectures 1–9)",
    "columns": [
      "Concept / Hook / API",
      "Deck",
      "Core Syntax, Rule & Behaviour"
    ],
    "rows": [
      [
        "Declarative UI & Virtual DOM",
        "L1",
        "Describe **WHAT** UI matches current state; React diffs VDOM trees (*reconciliation*) & patches changed DOM nodes only"
      ],
      [
        "ES6 Modules & Vite Entry",
        "L1",
        "`export default App` (1/file, any import name) vs `export const fn` (`import { fn }`); `index.html` → `main.jsx` → `App.jsx`"
      ],
      [
        "PascalCase & Fragments (`<>`)",
        "L1 / L2",
        "Custom components **must** start uppercase (`<Card />` vs `<div>`) and return **1 root element** or `<Fragment>` (`<>...</>`)"
      ],
      [
        "JSX Expressions & Attributes",
        "L2",
        "`{ }` accepts expressions only (no `if`/`for`); use `className`, `htmlFor`, self-closing `<img />`, and `style={{ fontSize: \"16px\" }}`"
      ],
      [
        "Conditional Rendering & Keys",
        "L2",
        "Ternary `cond ? <A /> : <B />`, safe `count > 0 && <Badge />` (**never** bare `count &&`), `.filter().map()` with stable `key={item.id}`"
      ],
      [
        "Props, Destructuring & `children`",
        "L3",
        "**Read-only** downward inputs (`function Card({ title = \"Untitled\", children })`); spread `{...obj}` sparingly"
      ],
      [
        "Events & Callback Props",
        "L3",
        "CamelCase `onClick={handleClick}` or `onClick={() => onDelete(id)}` — data flows **down** via props, events flow **up** via callbacks"
      ],
      [
        "`useState` & Functional Updaters",
        "L4",
        "Top-level hook only; batch-safe `setCount(prev => prev + 1)`; compute **derived values** (`const total = ...`) during render"
      ],
      [
        "Immutable State & Lifting State",
        "L4 / L5",
        "Never `.push()`/`.splice()` state — use `[...arr, x]`, `.filter()`, `.map()`, `{ ...obj, k: v }`; lift shared state to **Lowest Common Ancestor**"
      ],
      [
        "Controlled Forms & Validation",
        "L6",
        "`value={form.x}` (`checked={form.agree}` for checkbox) + generic `[name]: type === \"checkbox\" ? checked : value` + `e.preventDefault()`"
      ],
      [
        "`useEffect` & Two-Await `fetch`",
        "L7",
        "Deps: omitted (every render), `[]` (mount), `[id]` (mount + change); **never** `useEffect(async () => ...)`; check `if (!res.ok) throw`"
      ],
      [
        "Effect Cleanup & `Promise.all`",
        "L7",
        "Return `() => clearInterval(id)` / `() => controller.abort()` to prevent leaks & race conditions; `Promise.all([...])` runs fetches in parallel"
      ],
      [
        "Context API & Custom Hooks",
        "L8",
        "`createContext(null)` → `<Ctx.Provider value={...}>` → `useTheme()` / `useAuth()` with error guard; nearest Provider wins; split by concern"
      ],
      [
        "React Router v6 SPA Architecture",
        "L9",
        "`<BrowserRouter>` → `<Routes>` → `<Route element={<P />} />`; `<Link>` / `<NavLink>` (`isActive`), `useParams` (strings!), `useNavigate`, `<Outlet />`, `ProtectedRoute`"
      ]
    ]
  },
  "examTraps": [
    "Writing `{count && <Badge />}` when `count` is `0` renders the literal digit **`0`** on screen because `0 && expr` short-circuits to `0` — always convert to a boolean: **`{count > 0 && <Badge />}`**!",
    "Passing `onClick={deleteItem(id)}` invokes `deleteItem` **immediately during render** (causing infinite loops if it sets state!) — pass a function reference `onClick={handleClick}` or arrow wrapper **`onClick={() => deleteItem(id)}`**.",
    "Mutating state arrays/objects in place (`items.push(x); setItems(items);` or `user.gpa = 4.0; setUser(user);`) keeps the **same memory reference**, so `Object.is` sees no change and React **skips re-rendering**!",
    "Calling `setCount(count + 1)` three times in one click handler increments by **1** (not 3!) because `count` is a fixed snapshot for that render — use functional updaters **`setCount(prev => prev + 1)`** when next state depends on previous state.",
    "Using array index `key={index}` on lists that can reorder, insert, or delete causes React to mismatch component state and DOM inputs with the wrong items — always use a **stable unique `key={item.id}`**.",
    "In React Controlled Forms, checkboxes and radios do **NOT** bind their state via `value` — checkboxes must bind **`checked={form.agree}`** and read **`e.target.checked`** inside `handleChange`!",
    "Never mark the `useEffect` callback itself `async` (`useEffect(async () => ..., [])`) because `async` functions return a **Promise** whereas React expects `undefined` or a **cleanup function** — define an `async` helper *inside* `useEffect` and call it!",
    "`await fetch(url)` does **NOT** reject on HTTP `404` or `500` responses — it only rejects on network failure! Always inspect **`if (!response.ok) throw new Error(response.status)`** manually before calling `await response.json()`.",
    "`createContext(\"light\")`’s default value is used **ONLY** when a consumer has **no matching `<Provider>` ancestor above it** (not when `value={undefined}` is passed), and updating a Provider’s `value` re-renders **every** consumer of that Context.",
    "In React Router v6, `<a href=\"/courses\">` triggers a **full browser reload** that wipes React & Context state (use `<Link to=\"/courses\">`), and **`useParams()` ALWAYS returns strings** (`\"42\"`, not `42` — convert with `Number(id)`!)."
  ],
  "moduleQuiz": [
    {
      "id": "rm-1",
      "question": "Which JSX shows <Dashboard /> when isLoggedIn is true and <Login /> otherwise?",
      "options": [
        "<if condition={isLoggedIn}><Dashboard /></if>",
        "{if (isLoggedIn) <Dashboard /> else <Login />}",
        "{isLoggedIn ? <Dashboard /> : <Login />}",
        "{isLoggedIn && <Dashboard /> || else <Login />}"
      ],
      "answerIndex": 2,
      "explanation": "JSX curly braces accept expressions, not statements, so use the ternary operator for either/or rendering (or an if/else before the return)."
    },
    {
      "id": "rm-2",
      "question": "What does useState(0) return?",
      "options": [
        "Just the number 0, ready to display",
        "A Promise that resolves to 0 later",
        "An object: { value: 0, set: fn }",
        "An array: [current value, setter function]"
      ],
      "answerIndex": 3,
      "explanation": "Array destructuring lets you name both items freely. By convention, the setter's name starts with set."
    },
    {
      "id": "rm-3",
      "question": "Which kind of data is the best fit for React Context instead of props?",
      "options": [
        "Every keystroke typed into a search input",
        "The loop index used inside a .map() call",
        "App-wide data such as the user, theme or language",
        "A value used by a single child component"
      ],
      "answerIndex": 2,
      "explanation": "Context avoids passing global data through every level. Local or fast-changing data is better kept in state and passed as props."
    },
    {
      "id": "rm-4",
      "question": "How do you control a radio group in React so the option matching the level state is selected?",
      "options": [
        "<input type=\"radio\" name=\"level\" value=\"300\" selected={level} onChange={e => setLevel(e.target.checked)} />",
        "<input type=\"radio\" name=\"level\" value=\"300\" checked={level === \"300\"} onChange={e => setLevel(e.target.value)} />",
        "<input type=\"radio\" name=\"level\" value={level} checked onChange={e => setLevel(e.target.value)} />",
        "<input type=\"radio\" name=\"level\" value=\"300\" checked=\"level\" onClick={e => setLevel(e.target.checked)} />"
      ],
      "answerIndex": 1,
      "explanation": "Each radio is checked when its own value equals the state, and onChange stores the chosen value."
    },
    {
      "id": "rm-5",
      "question": "In the fetch \"two-await\" pattern, what does the second await do?",
      "options": [
        "It retries the request if it failed",
        "It converts the request body to JSON before sending",
        "It reads the body and parses it as JSON",
        "It waits for the server to receive the request"
      ],
      "answerIndex": 2,
      "explanation": "The first await fetch() resolves as soon as the response headers arrive. Reading the body is a separate asynchronous step, so it needs its own await."
    },
    {
      "id": "rm-6",
      "question": "Why abort a fetch with an AbortController in an effect's cleanup?",
      "options": [
        "So the response is cached for the next render",
        "So stale responses can't overwrite newer data",
        "So the request completes faster on slow networks",
        "Because fetch() never finishes without a controller"
      ],
      "answerIndex": 1,
      "explanation": "When a dependency changes quickly, older requests may finish last. Aborting them in cleanup prevents these race conditions."
    },
    {
      "id": "rm-7",
      "question": "What does <Route index element={<LecturePage />} /> mean inside a parent route?",
      "options": [
        "LecturePage renders on every URL in the app",
        "LecturePage renders at the parent's own URL",
        "LecturePage renders before the parent layout",
        "LecturePage becomes the app's 404 fallback page"
      ],
      "answerIndex": 1,
      "explanation": "An index route is the default child of a parent route. It shows inside the parent's <Outlet /> at the parent path."
    },
    {
      "id": "rm-8",
      "question": "For <Route path=\"/modules/:slug/lectures/:lectureId\" /> and the URL /modules/react/lectures/react-l4, what does useParams() return?",
      "options": [
        "{ slug: \"react\", lectureId: \"react-l4\" }",
        "[\"modules\", \"react\", \"lectures\", \"react-l4\"]",
        "{ slug: \"react\", lectureId: 4 }",
        "{ id: \"react-l4\", path: \"modules\" }"
      ],
      "answerIndex": 0,
      "explanation": "Each :name segment becomes a key in the params object, holding the matching part of the URL as a string."
    },
    {
      "id": "rm-9",
      "question": "What does JSX compile into?",
      "options": [
        "CSS rules that style the generated HTML",
        "Real DOM nodes that are created right away",
        "Function calls that return objects describing the UI",
        "HTML strings that are sent to the server"
      ],
      "answerIndex": 2,
      "explanation": "A build tool (Vite/Babel) transforms JSX into function calls. React uses the resulting objects (the Virtual DOM) to update the real DOM."
    },
    {
      "id": "rm-10",
      "question": "How do you insert a JavaScript value into JSX text?",
      "options": [
        "With double braces: <h1>Hello, {{user.name}}</h1>",
        "With <% %> tags",
        "With ${}: <h1>Hello, ${user.name}</h1>",
        "With curly braces: <h1>Hello, {user.name}</h1>"
      ],
      "answerIndex": 3,
      "explanation": "Single braces evaluate any JavaScript expression. Double braces are only an object literal inside braces, as in style={{ ... }}."
    },
    {
      "id": "rm-11",
      "question": "In function Button({ label, ...rest }) { return <button {...rest}>{label}</button>; }, what does {...rest} do?",
      "options": [
        "It copies the label prop onto the button twice",
        "It forwards all other props to the <button>",
        "It removes every other prop before rendering",
        "It creates a new piece of state for the button"
      ],
      "answerIndex": 1,
      "explanation": "Rest props collect the remaining props into an object, and spreading that object forwards them to the element. This makes wrapper components flexible."
    },
    {
      "id": "rm-12",
      "question": "Which of these makes a component re-render?",
      "options": [
        "Calling console.log()",
        "Only a full browser refresh",
        "A state, parent or context change",
        "Reassigning a local let variable"
      ],
      "answerIndex": 2,
      "explanation": "React re-renders a component when its state, its props (through a parent re-render), or a context it reads changes."
    },
    {
      "id": "rm-13",
      "question": "State is const [user, setUser] = useState({ name: \"Sara\", gpa: 3.5 }). What is user after setUser({ gpa: 3.9 })?",
      "options": [
        "{ gpa: 3.9 }, because setters don't merge",
        "{ name: \"Sara\", gpa: 3.5 }, unchanged",
        "{ name: \"Sara\", gpa: 3.9 }, merged in",
        "undefined, because the setter failed"
      ],
      "answerIndex": 0,
      "explanation": "useState never merges objects. Copy the old values yourself: setUser(prev => ({ ...prev, gpa: 3.9 }))."
    },
    {
      "id": "rm-14",
      "question": "In <CourseList onSelect={handleSelect} />, which naming convention is followed?",
      "options": [
        "Both names must be identical, such as onSelect={onSelect}",
        "on* names the callback prop, and handle* names the function that handles the event",
        "handle* names the prop, and on* names the function that handles it",
        "React rejects any prop whose name doesn't start with on"
      ],
      "answerIndex": 1,
      "explanation": "This is a convention, not a rule, but it makes clear which names are props and which are local handlers."
    },
    {
      "id": "rm-15",
      "question": "In a controlled <input type=\"number\">, what type is e.target.value?",
      "options": [
        "Always a string, even for type=\"number\"",
        "null until the form is submitted, then a number",
        "A boolean that is true once the user has typed",
        "Always a number, because the input type is number"
      ],
      "answerIndex": 0,
      "explanation": "DOM input values are strings. \"5\" + 1 gives \"51\", so convert the value first."
    },
    {
      "id": "rm-16",
      "question": "What happens to await Promise.all([a, b, c]) if promise b rejects?",
      "options": [
        "It resolves with the results of a and c",
        "The whole Promise.all rejects with b's error",
        "It waits for b and silently skips its error",
        "It retries b once, then resolves normally"
      ],
      "answerIndex": 1,
      "explanation": "Promise.all fails fast: one rejection rejects the whole combined promise."
    },
    {
      "id": "rm-17",
      "question": "Which pattern correctly shows a loading message while data is fetched?",
      "options": [
        "Start with loading = true, set it to false in finally, and render {loading && <p>Loading...</p>}",
        "Set loading = false before calling fetch, then set it to true once the data arrives",
        "Call fetch directly in the component body and show the message while the await runs",
        "Use a global var loading = true and flip it in the .then() callback of the request"
      ],
      "answerIndex": 0,
      "explanation": "finally runs after both success and failure, so the loading message always disappears."
    },
    {
      "id": "rm-18",
      "question": "What is \"prop drilling\"?",
      "options": [
        "Passing props between two sibling components",
        "Using the Context API to share data globally",
        "Reading DOM nodes directly with querySelector",
        "Passing props through components that don't use them"
      ],
      "answerIndex": 3,
      "explanation": "Context solves prop drilling by letting deep components read shared data directly."
    },
    {
      "id": "rm-19",
      "question": "After a successful login, how do you send the user to /dashboard from code in React Router v6?",
      "options": [
        "window.location.href = \"/dashboard\";",
        "history.push(\"/dashboard\"); in the handler",
        "return <Link to=\"/dashboard\" /> from the handler",
        "const navigate = useNavigate(); then navigate(\"/dashboard\");"
      ],
      "answerIndex": 3,
      "explanation": "useNavigate changes the route without a full page reload. Setting window.location causes a reload, and history.push is the older v5 API."
    },
    {
      "id": "rm-20",
      "question": "What does <NavLink> add compared with <Link>?",
      "options": [
        "It loads pages faster",
        "It always opens links in a new tab",
        "It sends a request to the server",
        "It knows when its route is active"
      ],
      "answerIndex": 3,
      "explanation": "NavLink passes { isActive } to its className or style function, which is ideal for navigation bars."
    }
  ]
};
