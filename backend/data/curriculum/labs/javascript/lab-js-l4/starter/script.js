// JS Lab 4 — The College of Computing Library Desk
// You are building the logic behind the college library's borrowing desk.

const book = {
  isbn: '978-1593279509',
  title: 'Eloquent JavaScript',
  author: 'Marijn Haverbeke',
  year: 2018,
  available: true,
  location: { floor: 2, shelf: 'B-14' },
  // TODO 1: add a method summary() that uses `this` to return
  //   "Eloquent JavaScript by Marijn Haverbeke (2018) — available on floor 2, shelf B-14"
  //   Use the METHOD SHORTHAND: summary() { ... }  (an arrow function would break `this`!)
};

// TODO 2: print every key and value of `book` with Object.entries() and for...of
//         (skip values that are objects or functions).

// TODO 3: a newer edition arrived. Make a NEW object with spread that changes only `year` to 2024
//         and `available` to false — `book` itself must stay unchanged.

// TODO 4: describeBook({ title, author, pages = 'unknown', ...extra }) — destructure in the
//         parameter list (with a default), and return a sentence. Call it with `book`.

const ebook = { title: 'You Don\'t Know JS', author: 'Kyle Simpson' }; // no location at all!
// TODO 5: read the shelf of `book` and of `ebook` safely with optional chaining (?.),
//         using ?? 'online only' as the fallback.

// TODO 6: borrowing records — use a Map where the KEY is the student ID and the VALUE is an array of titles.
//   write borrow(studentId, title) and returnBook(studentId, title), then:
//   - Saad (443100123) borrows 2 books, Fahad (443100456) borrows 1, Saad returns 1
//   - print every record with for (const [id, titles] of loans)
//   - print loans.size and loans.has('443100999')

// TODO 7: "save" the loans: convert the Map to a plain object (Object.fromEntries), JSON.stringify it,
//         then JSON.parse it back and log the result. Why can't you JSON.stringify the Map directly?

// ── Part 2: the rest of the Lecture 4 practice set (Slide 31) ───────────────
// TODO 8: a Map of 5 country codes → names ('SA', 'AE', 'EG', 'JP', 'GB'); loop over it with for...of,
//         then turn it into a plain object with Object.fromEntries()
// TODO 9: read university.departments.swe.chair and university.departments.ai.chair SAFELY with ?.
const university = {
  name: 'Example University',
  departments: { swe: { chair: 'Dr. Faisal', students: 820 }, cs: { chair: 'Dr. Majed' } },
};
// TODO 10 (challenge): a phone book on a Map with add(name, phone), search(name), remove(name) and listAll()
