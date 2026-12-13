// dev/mockServer.js — LAB ONLY (read-only). Pretends to be your Express API from Node Labs 1–5,
// running at http://localhost:3000, so this React app has a backend to talk to.
//   POST /api/auth/login        { email, password } → 200 { token, user } | 401
//   GET  /api/courses           (Bearer token)      → 200 [courses of this user] | 401
//   POST /api/courses           (Bearer token)      → 201 course | 400 | 401
//   GET  /api/schedule/hours    (Bearer token)      → 200 [{ subject, hours }] | 401
// Every request is logged in the Console tab, so you can see exactly what your code sends.

const API = 'http://localhost:3000';
const users = [{ id: 'u1', name: 'Saad Al-Qahtani', email: 'saad@student.example.edu', password: 'Saad@2026!' }];
let courses = [
  { _id: 'c1', title: 'Web Application Development', dept: 'SWE', credits: 3, user: 'u1' },
  { _id: 'c2', title: 'Software Design and Architecture', dept: 'SWE', credits: 3, user: 'u1' },
];
const hours = [
  { subject: 'WEB 101', hours: 12 },
  { subject: 'SWE 321', hours: 8 },
  { subject: 'CS 401', hours: 10 },
  { subject: 'MATH 201', hours: 6 },
  { subject: 'ENGL 101', hours: 4 },
];
const tokens = new Map(); // token → user
let nextId = 3;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const reply = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const realFetch = window.fetch.bind(window);

window.fetch = async (input, init = {}) => {
  const url = typeof input === 'string' ? input : input.url;

  if (url.startsWith('undefined')) {
    console.error(`fetch("${url}") — the API base URL is undefined. Is VITE_API_URL in .env, with the VITE_ prefix?`);
    throw new TypeError('Failed to fetch');
  }
  if (url.startsWith('/api/')) {
    console.error(`fetch("${url}") — this goes to the React dev server, not the API. Build the full URL: \`\${BASE_URL}\${endpoint}\`.`);
    return reply(404, { error: 'Not found on the frontend server' });
  }
  if (!url.startsWith(API)) return realFetch(input, init);

  await wait(250); // network delay, so you can see loading states
  const path = url.slice(API.length);
  const method = (init.method || 'GET').toUpperCase();
  const headers = init.headers || {};
  const auth = headers.Authorization || headers.authorization || '';
  console.info(`[API] ${method} ${path}${auth ? '  (Authorization: Bearer …)' : '  (no token)'}`);

  if (method === 'POST' && path === '/api/auth/login') {
    const { email, password } = JSON.parse(init.body || '{}');
    const user = users.find((u) => u.email === String(email || '').toLowerCase() && u.password === password);
    if (!user) return reply(401, { error: 'Invalid email or password' });
    const token = `eyJhbGciOiJIUzI1NiJ9.${btoa(JSON.stringify({ id: user.id, name: user.name }))}.${Math.random().toString(36).slice(2)}`;
    tokens.set(token, user);
    return reply(200, { token, user: { id: user.id, name: user.name, email: user.email } });
  }

  const me = auth.startsWith('Bearer ') ? tokens.get(auth.slice(7)) : null;
  if (!me) return reply(401, { error: auth ? 'Invalid or expired token' : 'No token, access denied' });

  if (method === 'GET' && path === '/api/courses') return reply(200, courses.filter((c) => c.user === me.id));
  if (method === 'POST' && path === '/api/courses') {
    const { title, dept, credits } = JSON.parse(init.body || '{}');
    if (!title || !String(title).trim() || !dept || !String(dept).trim()) {
      return reply(400, { error: 'title and dept are required' });
    }
    const course = { _id: `c${nextId++}`, title: title.trim(), dept: dept.trim().toUpperCase(), credits: Number(credits) || 3, user: me.id };
    courses = [...courses, course];
    return reply(201, course);
  }
  if (method === 'GET' && path === '/api/schedule/hours') return reply(200, hours);
  return reply(404, { error: `Cannot ${method} ${path}` });
};

// The "Expire my token" button calls this: every token stops working, like a JWT reaching its exp time.
export function expireAllTokens() {
  tokens.clear();
  console.warn('[API] All tokens expired — the next request will get 401 Unauthorized.');
}
