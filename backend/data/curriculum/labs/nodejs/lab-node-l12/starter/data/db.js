// data/db.js — a pretend database. Every call is ASYNC (returns a Promise), like a real database.
// Course 999 always fails, so you can see what happens when the database throws.

const courses = [
  { id: 1, title: 'Web Application Development', dept: 'SWE', credits: 3 },
  { id: 2, title: 'Software Design and Architecture', dept: 'SWE', credits: 3 },
  { id: 3, title: 'Design and Analysis of Algorithms', dept: 'CS', credits: 3 },
];
let nextId = 4;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function findAll() {
  await wait(20);
  return courses;
}

async function findById(id) {
  await wait(20);
  if (id === 999) throw new Error('Database timeout while reading course 999');
  return courses.find((c) => c.id === id) || null;
}

async function create(data) {
  await wait(20);
  const course = { id: nextId++, ...data };
  courses.push(course);
  return course;
}

module.exports = { findAll, findById, create };
