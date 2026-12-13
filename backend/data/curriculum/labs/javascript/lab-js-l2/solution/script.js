// JS Lab 2 — The Grade Report Engine
// The instructor pasted the raw exam marks. Some entries are wrong on purpose!
const marks = [97, 83, 61, 45, 'absent', 102, 74];

// 1. Function declaration + validation with throw
function letterGrade(score) {
  if (typeof score !== 'number' || Number.isNaN(score)) {
    throw new TypeError(`"${score}" is not a number`);
  }
  if (score < 0 || score > 100) {
    throw new RangeError(`${score} is outside 0–100`);
  }

  if (score >= 95) return 'A+';
  else if (score >= 90) return 'A';
  else if (score >= 85) return 'B+';
  else if (score >= 80) return 'B';
  else if (score >= 75) return 'C+';
  else if (score >= 70) return 'C';
  else if (score >= 65) return 'D+';
  else if (score >= 60) return 'D';
  else return 'F';
}

// 2. switch — return ends each case, so no break is needed
function gradePoints(letter) {
  switch (letter) {
    case 'A+': return 5;
    case 'A': return 4.75;
    case 'B+': return 4.5;
    case 'B': return 4;
    case 'C+': return 3.5;
    case 'C': return 3;
    case 'D+': return 2.5;
    case 'D': return 2;
    default: return 1;
  }
}

// 3. Arrow function with an implicit return
const isPassing = (score) => score >= 60;

// 4. Closure: the inner function keeps access to `count` after createTally() returns
function createTally() {
  let count = 0;
  return () => {
    count += 1;
    return count;
  };
}

// 5. The report loop
const countPass = createTally();
let passed = 0;
let pointsTotal = 0;
let validRows = 0;

for (let i = 0; i < marks.length; i++) {
  const score = marks[i];
  let letter;
  try {
    letter = letterGrade(score);
  } catch (err) {
    console.warn(`Row ${i + 1} skipped: ${err.name}: ${err.message}`);
    continue; // jump to the next row
  }

  const points = gradePoints(letter);
  pointsTotal += points;
  validRows++;
  if (isPassing(score)) passed = countPass();

  console.log(`Row ${i + 1}: ${score} → ${letter} (${points} pts) ${isPassing(score) ? 'PASS' : 'FAIL'}`);
}

console.log(`Passed: ${passed} of ${validRows} valid rows`);
console.log(`Average grade points: ${(pointsTotal / validRows).toFixed(2)}`);

// 6. Nested loops: the outer loop picks a row, the inner loop builds its bar
console.log('--- Bar chart ---');
for (let i = 0; i < marks.length; i++) {
  if (typeof marks[i] !== 'number' || marks[i] > 100) continue;
  let bar = '';
  for (let j = 0; j < Math.floor(marks[i] / 10); j++) {
    bar += '#';
  }
  console.log(`${String(marks[i]).padStart(3)} | ${bar}`);
}

// ── Part 2: the Lecture 2 practice set (Slide 30) ───────────────────────────
function isEven(n) {
  return n % 2 === 0;
}

function factorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}
const factorialArrow = (n) => {
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
};

function getDayName(day) {
  switch (day) {
    case 1: return 'Monday';
    case 2: return 'Tuesday';
    case 3: return 'Wednesday';
    case 4: return 'Thursday';
    case 5: return 'Friday';
    case 6: return 'Saturday';
    case 7: return 'Sunday';
    default: return 'Invalid day';
  }
}

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false; // found a divisor → not prime
  }
  return true;
}

const typedNumber = Number('-7');
const sign = typedNumber > 0 ? 'positive' : typedNumber < 0 ? 'negative' : 'zero';

function printTriangle(rows) {
  for (let i = 1; i <= rows; i++) {
    let line = '';
    for (let j = 1; j <= i; j++) line += '*';
    console.log(line);
  }
}

console.log('isEven(10):', isEven(10), '| isEven(7):', isEven(7));
console.log('5! =', factorial(5), '| arrow:', factorialArrow(5));
console.log('Day 3 is', getDayName(3), '| day 9 is', getDayName(9));
console.log('Primes up to 20:', [...Array(21).keys()].filter(isPrime).join(', '));
console.log(`${typedNumber} is ${sign}`);
printTriangle(4);
