// JS Lab 2 — The Grade Report Engine
// The instructor pasted the raw exam marks. Some entries are wrong on purpose!
const marks = [97, 83, 61, 45, 'absent', 102, 74];

// TODO 1: letterGrade(score) — a function DECLARATION with an if / else if / else ladder:
//   95+ "A+", 90+ "A", 85+ "B+", 80+ "B", 75+ "C+", 70+ "C", 65+ "D+", 60+ "D", otherwise "F".
//   Validate FIRST and throw an error for bad input:
//     not a number → throw new TypeError(`"${score}" is not a number`)
//     below 0 or above 100 → throw new RangeError(`${score} is outside 0–100`)

// TODO 2: gradePoints(letter) — use a switch with return in each case:
//   "A+" 5, "A" 4.75, "B+" 4.5, "B" 4, "C+" 3.5, "C" 3, "D+" 2.5, "D" 2, default 1 (F)

// TODO 3: isPassing — an ARROW function with an implicit return: true when the score is 60 or more.

// TODO 4: createTally() — returns a function that remembers how many times it was called (a closure).
//   const countPass = createTally(); countPass(); countPass(); → 2

// TODO 5: loop over marks with a for loop. For each mark:
//   - try { ... } catch (err) { log `Row ${i + 1} skipped: ${err.message}`; continue; }
//   - log a line like:  Row 1: 97 → A+ (5 pts) PASS
//   - count passes with your tally
//   After the loop, log how many students passed and the average grade points of the valid rows.

// TODO 6 (nested loops): print a bar chart — one '#' for every 10 marks, e.g.  97 | #########

// ── Part 2: the Lecture 2 practice set (Slide 30) ───────────────────────────
// TODO 7:  isEven(n) → true when n is even
// TODO 8:  factorial(n) with a for loop, then the same as an arrow function factorialArrow
// TODO 9:  getDayName(day) with a switch: 1 → "Monday" … 7 → "Sunday", anything else → "Invalid day"
// TODO 10: isPrime(n) → true only for primes (2, 3, 5, 7, 11, …)
// TODO 11: prompt() for a number is simulated here — say whether it is positive, negative or zero
const typedNumber = Number('-7');
// TODO 12 (challenge): printTriangle(4) prints *, **, ***, **** on four lines
