// JS Lab 3 — Class Results Analytics
// The midterm results arrived. The head of department wants answers — fast, and without
// changing the original data (other parts of the system still need it as it is).
const results = [
  { id: 101, name: 'Saad', dept: 'SWE', score: 91 },
  { id: 102, name: 'Fahad', dept: 'CS', score: 58 },
  { id: 103, name: 'Nasser', dept: 'SWE', score: 77 },
  { id: 104, name: 'Khalid', dept: 'IS', score: 84 },
  { id: 105, name: 'Majed', dept: 'SWE', score: 66 },
  { id: 106, name: 'Omar', dept: 'CS', score: 95 },
  { id: 107, name: 'Rakan', dept: 'IS', score: 49 },
];

// 1. map — one output per input (1-to-1)
const names = results.map((r) => r.name);
const scaled = results.map((r) => ({ name: r.name, outOf20: r.score / 5 }));
console.log('Names:', names);
console.log('Out of 20:', scaled);

// 2. filter — keep only the items that pass the test
const passed = results.filter((r) => r.score >= 60);
console.log(`Passed: ${passed.length}, failed: ${results.length - passed.length}`);

// 3. find returns the first matching ITEM (or undefined); findIndex returns its position (or -1)
const firstTop = results.find((r) => r.score >= 90);
const rakanIndex = results.findIndex((r) => r.name === 'Rakan');
console.log('First 90+:', firstTop.name, '| Rakan is at index', rakanIndex);

// 4. reduce — fold the whole array into ONE value
const total = results.reduce((sum, r) => sum + r.score, 0);
console.log('Class average:', (total / results.length).toFixed(2));

const perDept = results.reduce((counts, r) => {
  counts[r.dept] = (counts[r.dept] || 0) + 1;
  return counts;
}, {});
console.log('Students per department:', perDept);

// 5. Quantifiers and searching
const depts = results.map((r) => r.dept);
console.log('Anyone failed?', results.some((r) => r.score < 60));
console.log('Everyone above 40?', results.every((r) => r.score > 40));
console.log("Is 'IS' a department here?", depts.includes('IS'));

// 6. Sort a COPY (sort mutates!) with a numeric compare function
const ranking = [...results].sort((a, b) => b.score - a.score);
console.log('Ranking:', ranking.map((r) => `${r.name} ${r.score}`).join(' > '));
console.log('Original order kept:', results.map((r) => r.name).join(', '));

// 7. Array destructuring with a rest element
const [top, runnerUp, ...rest] = ranking;
console.log(`🥇 ${top.name}  🥈 ${runnerUp.name}  and ${rest.length} others`);

// 8. A declarative pipeline: filter → sort → map → join
const sweHonours = results
  .filter((r) => r.dept === 'SWE' && r.score >= 60)
  .sort((a, b) => b.score - a.score)
  .map((r) => r.name)
  .join(', ');
console.log('SWE students who passed:', sweHonours);

// ── Part 2: the rest of the Lecture 3 practice set (Slide 30) ───────────────
const topics = ['HTML', 'JavaScript', 'React', 'Express', 'CSS', 'Mongoose'];
const longWords = (words) => words.filter((w) => w.length > 5);
console.log('Long words:', longWords(topics)); // [ "JavaScript", "Express", "Mongoose" ]

let firstLang = 'CSS';
let secondLang = 'HTML';
[firstLang, secondLang] = [secondLang, firstLang]; // destructuring swap
console.log('Swapped:', firstLang, secondLang); // HTML CSS

const sentence = ['the', 'cat', 'sat', 'on', 'the', 'mat', 'the'];
const wordCount = sentence.reduce((counts, word) => {
  counts[word] = (counts[word] || 0) + 1;
  return counts;
}, {});
console.log('Word count:', wordCount); // { the: 3, cat: 1, sat: 1, on: 1, mat: 1 }
