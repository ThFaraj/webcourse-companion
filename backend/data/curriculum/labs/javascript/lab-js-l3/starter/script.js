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

// TODO 1 (map): names — an array of just the names. scaled — every result as { name, outOf20 } (score / 5).

// TODO 2 (filter): passed — every result with score >= 60. Log how many passed and how many failed.

// TODO 3 (find / findIndex): the first student who scored 90+, and the index of Rakan.

// TODO 4 (reduce): the class average (2 decimals). Bonus: count students per department → { SWE: 3, CS: 2, IS: 2 }

// TODO 5 (some / every / includes): did ANYONE fail? did EVERYONE score above 40? is 'IS' in the list of departments?

// TODO 6 (sort, without mutating!): a ranking from highest to lowest score.
//   sort() changes the array it is called on — copy first with [...results].
//   Numbers need a compare function: (a, b) => b.score - a.score
//   Then prove `results` is still in its original order.

// TODO 7 (destructuring + rest): from the ranking, take the top student, the runner-up, and "the rest".

// TODO 8 (one pipeline): the names of SWE students who passed, highest score first, joined with ", ".

// ── Part 2: the rest of the Lecture 3 practice set (Slide 30) ───────────────
// TODO 9:  longWords(words) → only the strings longer than 5 characters
const topics = ['HTML', 'JavaScript', 'React', 'Express', 'CSS', 'Mongoose'];
// TODO 10: swap these two variables in ONE line with array destructuring (no temp variable)
let firstLang = 'CSS';
let secondLang = 'HTML';
// TODO 11 (challenge): count how many times each word appears, with reduce()
const sentence = ['the', 'cat', 'sat', 'on', 'the', 'mat', 'the'];
