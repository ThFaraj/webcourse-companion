// JS Lab 4 — The College of Computing Library Desk
// You are building the logic behind the college library's borrowing desk.

const book = {
  isbn: '978-1593279509',
  title: 'Eloquent JavaScript',
  author: 'Marijn Haverbeke',
  year: 2018,
  available: true,
  location: { floor: 2, shelf: 'B-14' },
  // Method shorthand: `this` is the object the method was called on (book)
  summary() {
    const where = this.available
      ? `available on floor ${this.location.floor}, shelf ${this.location.shelf}`
      : 'currently borrowed';
    return `${this.title} by ${this.author} (${this.year}) — ${where}`;
  },
};
console.log(book.summary());

// 2. Iterate over an object's own key/value pairs
for (const [key, value] of Object.entries(book)) {
  if (typeof value === 'object' || typeof value === 'function') continue;
  console.log(`${key}: ${value}`);
}

// 3. Spread copies the properties into a NEW object; later keys win
const newEdition = { ...book, year: 2024, available: false };
console.log(newEdition.summary());
console.log('Original still:', book.year, book.available);

// 4. Destructuring in the parameter list, with a default and a rest object
function describeBook({ title, author, pages = 'unknown', ...extra }) {
  return `"${title}" by ${author}, ${pages} pages (+${Object.keys(extra).length} other fields)`;
}
console.log(describeBook(book));

// 5. Optional chaining stops at undefined instead of crashing; ?? gives a fallback
const ebook = { title: "You Don't Know JS", author: 'Kyle Simpson' };
console.log('Book shelf:', book.location?.shelf ?? 'online only');
console.log('E-book shelf:', ebook.location?.shelf ?? 'online only');

// 6. A Map: any type of key, keeps insertion order, has .size
const loans = new Map();

function borrow(studentId, title) {
  const titles = loans.get(studentId) || [];
  loans.set(studentId, [...titles, title]);
}

function returnBook(studentId, title) {
  const titles = (loans.get(studentId) || []).filter((t) => t !== title);
  if (titles.length === 0) loans.delete(studentId);
  else loans.set(studentId, titles);
}

borrow('443100123', 'Eloquent JavaScript');
borrow('443100123', 'Clean Code');
borrow('443100456', 'Refactoring');
returnBook('443100123', 'Clean Code');

for (const [id, titles] of loans) {
  console.log(`${id} → ${titles.join(', ')}`);
}
console.log('Students with loans:', loans.size, '| 443100999 has loans?', loans.has('443100999'));

// 7. JSON only understands plain objects/arrays — a Map would become "{}"
console.log('Map stringified directly:', JSON.stringify(loans));
const saved = JSON.stringify(Object.fromEntries(loans));
console.log('Saved text:', saved);
const restored = new Map(Object.entries(JSON.parse(saved)));
console.log('Restored map:', restored);

// ── Part 2: the rest of the Lecture 4 practice set (Slide 31) ───────────────
const countries = new Map([
  ['SA', 'Saudi Arabia'],
  ['AE', 'United Arab Emirates'],
  ['EG', 'Egypt'],
  ['JP', 'Japan'],
  ['GB', 'United Kingdom'],
]);
for (const [code, name] of countries) console.log(`${code} → ${name}`);
console.log('As an object:', Object.fromEntries(countries));

const university = {
  name: 'Example University',
  departments: { swe: { chair: 'Dr. Faisal', students: 820 }, cs: { chair: 'Dr. Majed' } },
};
console.log('SWE chair:', university.departments?.swe?.chair); // "Dr. Faisal"
console.log('AI chair:', university.departments?.ai?.chair); // undefined — no crash

const phoneBook = new Map();
const add = (name, phone) => phoneBook.set(name, phone);
const search = (name) => phoneBook.get(name) ?? 'not found';
const remove = (name) => phoneBook.delete(name);
const listAll = () => [...phoneBook].map(([name, phone]) => `${name}: ${phone}`);
add('Saad', '0501234567');
add('Fahad', '0559876543');
console.log('Search Saad:', search('Saad'), '| search Omar:', search('Omar'));
remove('Fahad');
console.log('Phone book:', listAll());
