// backend/data/curriculum/javascript.js — Complete JavaScript Module (Lectures 1–6: Every Slide Covered + 6 Dedicated Labs)

module.exports = {
  slug: 'javascript',
  title: 'JavaScript Language, Data Structures, DOM & Events',
  shortLabel: 'JavaScript',
  accent: '#2b2eb3',
  lecturesLabel: 'Lectures 8–13 (All 6 Decks · 197 Slides)',
  summary:
    'Master modern JavaScript from core syntax, dynamic types, coercion rules, control flow, closures, and ES6 arrow functions through declarative array pipelines, objects, Maps, JSON, live DOM manipulation, and delegated event architectures.',
  // Short bullet points shown on the home-page module card
  highlights: [
    'Syntax, data types, coercion & control flow',
    'Functions, arrow functions, scope & closures',
    'Array pipelines, objects, Maps & JSON',
    'DOM manipulation, events & event delegation',
  ],
  lectures: [
    // =========================================================================
    // LECTURE 1 — BASICS & SYNTAX (38 Slides)
    // =========================================================================
    {
      id: 'js-l1',
      totalSlides: 38,
      labId: 'lab-js-l1',
      number: 'Lecture 1',
      title: 'JavaScript Basics & Syntax',
      subtitle:
        'Script inclusion, output methods, var/let/const, primitive types, typeof quirks, operators, strings, coercion, truthy/falsy, Math, dialogs, and variable scope',
      sections: [
        {
          slideRef: 'Slide 4',
          heading: '1. What is JavaScript? The Behavior Layer of the Web',
          body: '**JavaScript** is the native *programming language of the Web* that makes pages **interactive and dynamic**. Alongside **HTML** *(structure)* and **CSS** *(presentation/style)*, JavaScript forms the third core pillar (**behavior**), executing client-side in every modern browser and server-side via **Node.js**.',
          bullets: [
            '**HTML = Structure:** Defines semantic headings, forms, lists, and page regions.',
            '**CSS = Style:** Controls colors, typography, Flexbox/Grid layout, and responsive breakpoints.',
            '**JavaScript = Behavior:** Responds to clicks, validates inputs, mutates the DOM, and fetches API data.',
            '**Full-stack reach:** Originally browser-only, JavaScript now powers backend APIs, CLIs, and tooling through **Node.js**.',
          ],
          callout: {
            type: 'insight',
            title: 'Three Core Web Technologies',
            text: 'HTML gives a page its skeleton, CSS dresses it visually, and JavaScript brings it to life with logic, calculations, and real-time user interaction.',
          },
        },
        {
          slideRef: 'Slide 5',
          heading: '2. Adding JavaScript to HTML (<script>, External Files & defer)',
          body: 'There are **three ways** to include JavaScript in an HTML document: an **internal** `<script>` block, an **external** `.js` file linked via `src`, or **inline** event attributes *(which you should avoid)*.',
          code: `<!-- 1. Internal script (placed right before </body>) -->
<script>
  console.log("Hello from an internal script!");
</script>

<!-- 2. External file (cleanest separation of concerns — recommended!) -->
<script src="myScript.js" defer></script>

<!-- 3. Inline HTML attribute (AVOID — mixes markup with JS logic!) -->
<button onclick="alert('Hi!')">Click Me</button>`,
          bullets: [
            '**External `.js` files:** Keep HTML clean, enable browser caching across pages, and simplify team maintenance.',
            '**Why placement matters:** If a `<script>` in `<head>` runs immediately, `<body>` elements do **NOT** exist in the DOM yet!',
            'Exam Trap: Avoid inline `onclick="..."` handlers — they pollute HTML, cannot attach multiple listeners cleanly, and are harder to debug.',
          ],
          callout: {
            type: 'tip',
            title: 'Best Practice for <script> Loading',
            text: 'Place <script src="app.js"></script> just before </body> OR place <script src="app.js" defer></script> in <head> so the browser parses HTML completely before executing your script.',
          },
        },
        {
          slideRef: 'Slides 7–8',
          heading: '3. JavaScript Output Methods & Code Comments',
          body: 'During development and DOM scripting, JavaScript provides **four classic output channels** alongside **single-line** (`//`) and **multi-line** (`/* ... */`) comments that are ignored by the JS engine.',
          code: `// 1. Developer console output (inspect with F12 -> Console)
console.log("Hello Console!");

// 2. Modal pop-up alert box (blocks execution until user clicks OK)
alert("Hello User!");

// 3. Direct stream write during initial HTML parsing (DANGEROUS later!)
document.write("Hello Page!");

/* 4. Updating a specific DOM element
   Multi-line comments document larger blocks or temporarily disable code */
document.getElementById("demo").innerHTML = "Hello Element!";`,
          bullets: [
            '**`console.log()`:** Primary debugging tool for developers; never visible to regular visitors unless DevTools is open.',
            '**Comments (`//` and `/* ... */`):** Explain *why* complex logic exists, document function contracts, and leave notes for teammates.',
          ],
          callout: {
            type: 'warning',
            title: 'Never Call document.write() After Page Load!',
            text: 'Calling document.write() inside an event handler after the document has finished loading will wipe out and overwrite the ENTIRE existing HTML page!',
          },
        },
        {
          slideRef: 'Slide 10',
          heading: '4. Declaring Variables: var vs. let vs. const',
          body: 'Modern ES6 JavaScript replaces legacy `var` *(function-scoped and error-prone)* with **block-scoped** `let` *(for values that change)* and `const` *(for constant bindings that cannot be reassigned)*.',
          code: `var legacyName = "Alice"; // Old ES5 way: function-scoped, re-declarable, hoisted as undefined
let age = 25;             // Modern way: block-scoped, can be reassigned (age = 26)
const PI = 3.14159;       // Constant binding: block-scoped, CANNOT be reassigned!

age = 26; // OK
// PI = 3.14; // TypeError: Assignment to constant variable.`,
          table: {
            columns: ['Feature', 'var (Legacy)', 'let (ES6)', 'const (ES6)'],
            rows: [
              ['Scope', 'Function-scoped', 'Block-scoped ({ ... })', 'Block-scoped ({ ... })'],
              ['Re-declarable in same scope?', 'Yes (✓ silent bugs!)', 'No (✗ SyntaxError)', 'No (✗ SyntaxError)'],
              ['Re-assignable?', 'Yes (✓)', 'Yes (✓)', 'No (✗ TypeError)'],
              ['Hoisted?', 'Yes (initialized as undefined)', 'TDZ (ReferenceError before line)', 'TDZ (ReferenceError before line)'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'Golden Variable Rule',
            text: 'Always declare variables with const by default. Switch to let ONLY when you know the variable must be reassigned (like a loop counter or mutable score). Avoid var completely.',
          },
        },
        {
          slideRef: 'Slide 11',
          heading: '5. Variable Naming Rules & Identifier Conventions',
          body: 'JavaScript enforces strict **lexical rules** for variable identifiers and strongly favors **camelCase** naming across functions and variables.',
          code: `// VALID variable names:
let firstName = "John";
let _count = 10;
let $price = 9.99;
let myVar2 = true;
let camelCaseStyle = "yes";

// INVALID variable names (SyntaxError):
// let 2names = "no";   // Cannot start with a digit
// let my-name = "no";  // Hyphens are parsed as subtraction (-)
// let my name = "no";  // Spaces are not allowed
// let class = "no";    // Reserved JavaScript keyword`,
          bullets: [
            '**Allowed first character:** Must start with a **letter** (`a–z`, `A–Z`), an **underscore** (`_`), or a **dollar sign** (`$`). Subsequent characters may also include digits (`0–9`).',
            '**Case-sensitivity:** `myVar` and `myvar` are two **completely distinct** variables!',
            '**Convention:** Use `camelCase` for standard variables (`studentCount`, `totalPrice`) and `UPPER_SNAKE_CASE` for fixed configuration constants (`MAX_RETRIES`).',
          ],
        },
        {
          slideRef: 'Slides 12–13',
          heading: '6. JavaScript Data Types (7 Primitives + Object Reference)',
          body: 'JavaScript has **8 data types** and is **dynamically typed** — a variable is not locked to a single type and can hold a string now and a number later. Data types split into **7 immutable primitives** and **1 reference type (`Object`)**.',
          code: `// 1. String (text in single, double, or backtick quotes)
let greeting = "Hello World";
let name = 'Alice';

// 2. Number (integers and floating-point decimals share ONE type!)
let age = 25;
let price = 19.99;

// 3. Boolean (logical true or false)
let isStudent = true;

// 4. undefined (declared variable with NO value assigned yet)
let x;
console.log(x); // undefined

// 5. null (intentional absence of any value — set explicitly by programmer)
let selectedCar = null;

// 6 & 7. BigInt (9007199254740993n) and Symbol (Symbol("id"))
// 8. Object reference type (includes plain Objects {}, Arrays [], and Functions!)`,
          bullets: [
            '**Single `Number` type:** Unlike Java or C, `42` and `3.14` are both of type `number` (64-bit IEEE 754 floating-point).',
            '**`undefined` vs `null`:** `undefined` means *"not assigned yet"* (default engine state); `null` means *"intentionally empty / cleared"*.',
            '**Arrays & Functions:** Under the hood, both arrays (`[1, 2, 3]`) and functions are specialized **Objects**.',
          ],
        },
        {
          slideRef: 'Slide 14',
          heading: '7. Inspecting Types with the typeof Operator',
          body: 'The unary `typeof` operator returns a **lowercase string** naming the operand’s runtime type — including two famous **exam-favorite quirks** for `null` and arrays!',
          code: `console.log(typeof "Hello");        // "string"
console.log(typeof 42);             // "number"
console.log(typeof 3.14);           // "number"
console.log(typeof true);           // "boolean"
console.log(typeof undefined);      // "undefined"

// Famous Quirks (!):
console.log(typeof null);           // "object"   <-- Historic JS v1 bug!
console.log(typeof [1, 2, 3]);      // "object"   <-- Use Array.isArray(arr) instead!
console.log(typeof { a: 1 });       // "object"
console.log(typeof function () {}); // "function" <-- Callable object shorthand`,
          callout: {
            type: 'warning',
            title: 'Exam Trap: typeof null === "object"',
            text: 'Because of a legacy type-tag bug from 1995 that could never be changed without breaking existing websites, typeof null evaluates to "object". Always test for null with strict equality (val === null) and test arrays with Array.isArray(val)!',
          },
        },
        {
          slideRef: 'Slides 16–17',
          heading: '8. Arithmetic & Compound Assignment Operators',
          body: 'JavaScript supports standard arithmetic math — including **modulus remainder** (`%`) and **ES2016 exponentiation** (`**`) — plus shorthand **compound assignment** operators.',
          code: `let a = 10, b = 3;
console.log(a + b);  // 13   (Addition)
console.log(a - b);  // 7    (Subtraction)
console.log(a * b);  // 30   (Multiplication)
console.log(15 / 4); // 3.75 (Floating-point division — NOT integer division!)
console.log(a % b);  // 1    (Modulus remainder: 10 = 3*3 + 1)
console.log(2 ** 3); // 8    (Exponent: 2 to the power of 3)

// Compound Assignment Chain:
let x = 10;
x += 5;  // 15 (x = x + 5)
x -= 3;  // 12 (x = x - 3)
x *= 2;  // 24 (x = x * 2)
x /= 4;  // 6  (x = x / 4)
x %= 4;  // 2  (x = x % 4)
x **= 3; // 8  (x = x ** 3)
console.log(x); // 8`,
          bullets: [
            '**Increment / Decrement (`++`, `--`):** Mutate a variable by `+1` or `-1` (`let c = 5; c++; // 6`).',
            '**Division note:** `15 / 4` yields `3.75` in JS (unlike C/Java integer division); wrap in `Math.trunc(15 / 4)` or `Math.floor(15 / 4)` if you want an integer quotient.',
          ],
        },
        {
          slideRef: 'Slides 18–19',
          heading: '9. Comparison (=== vs. ==) & Logical Operators (&&, ||, !)',
          body: 'Comparison operators produce a `boolean` (`true` or `false`), while logical operators combine or invert boolean conditions.',
          code: `// Loose (==) coerces types; Strict (===) checks BOTH value AND type!
console.log(5 == "5");   // true  (string "5" coerced to number 5)
console.log(5 === "5");  // false (number !== string)
console.log(0 == "");    // true  (dangerous coercion!)
console.log(0 === "");   // false (safe!)

let age = 20, hasID = true;
if (age >= 18 && hasID) console.log("Entry allowed");    // AND: both must be true
if (age < 13 || age > 65) console.log("Discount");       // OR: at least one true
console.log(!true, !false);                              // NOT: false, true`,
          table: {
            columns: ['Operator', 'Meaning', 'Example', 'Result'],
            rows: [
              ['== / !=', 'Loose equal / not equal (with coercion)', '5 == "5" / 5 != "5"', 'true / false'],
              ['=== / !==', 'Strict equal / not equal (value + type)', '5 === "5" / 5 !== "5"', 'false / true'],
              ['> / < / >= / <=', 'Relational numeric/lexicographical', '5 >= 5', 'true'],
              ['&& / || / !', 'Logical AND / OR / NOT', 'true && false / true || false / !true', 'false / true / false'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Always Prefer Strict Equality (=== and !==)',
            text: 'Loose equality (==) triggers bizarre implicit type conversions like 0 == "" (true) and false == "0" (true). Use === and !== everywhere in this course.',
          },
        },
        {
          slideRef: 'Slides 21–22',
          heading: '10. Strings, Immutability & ES6 Template Literals',
          body: 'Strings store zero-indexed sequences of UTF-16 characters and are **strictly immutable**. Modern **template literals** (strings wrapped in backtick characters) enable clean `${expression}` interpolation and multi-line HTML snippets.',
          code: `let txt = "JavaScript";
console.log(txt.length);            // 10
console.log(txt[0], txt.charAt(4)); // "J", "S"
console.log(txt[txt.length - 1]);   // "t" (last character)

// Strings are IMMUTABLE: index assignment fails silently!
txt[0] = "X";
console.log(txt); // Still "JavaScript"!

// Template Literals (Backticks):
let name = "Alice", age = 25;
let msg = \`Hello \${name}, next year you will be \${age + 1}!\`;
let cardHtml = \`
  <div class="user">
    <h1>Welcome, \${name}</h1>
    <p>Age: \${age}</p>
  </div>
\`;`,
          bullets: [
            '**Immutability:** Every string operation creates and returns a **new string** rather than modifying characters in place.',
            '**`${...}` expressions:** Any valid JS expression — variables, math (`age + 1`), or ternary checks — works inside `${...}`.',
          ],
        },
        {
          slideRef: 'Slide 23',
          heading: '11. Essential String Methods (Search, Extract, Transform, Split)',
          body: 'JavaScript strings come with rich built-in methods for searching substrings, slicing ranges, normalizing case/whitespace, and splitting text into arrays.',
          code: `let str = "Hello, World!";

// 1. Searching
str.indexOf("World");     // 7   (returns -1 if not found)
str.includes("Hello");    // true
str.startsWith("Hello");  // true
str.endsWith("!");        // true

// 2. Extracting substrings (end index is EXCLUSIVE)
str.slice(7, 12);         // "World"
str.substring(0, 5);      // "Hello"

// 3. Transforming (all return NEW strings!)
str.toUpperCase();        // "HELLO, WORLD!"
str.toLowerCase();        // "hello, world!"
str.replace("World", "JS"); // "Hello, JS!"
"  web dev  ".trim();     // "web dev" (strips leading & trailing whitespace)

// 4. Splitting into an Array
str.split(", ");          // ["Hello", "World!"]`,
          bullets: [
            '**`indexOf` vs `includes`:** Use `includes("x")` for a clean boolean check; use `indexOf("x")` when you need the character position (or `-1`).',
            '**`trim()` in forms:** Always call `.trim()` on user text inputs so `"   "` is caught as empty `""`!',
          ],
        },
        {
          slideRef: 'Slide 25',
          heading: '12. Explicit Type Conversion vs. Implicit Coercion',
          body: '**Explicit conversion** occurs when you intentionally cast values with `Number()`, `String()`, or `Boolean()`. **Implicit coercion** happens automatically when operators mix incompatible types.',
          code: `// EXPLICIT Conversion (Developer-controlled):
Number("123");        // 123
Number("abc");        // NaN
parseInt("42px");     // 42   (parses leading integer digits!)
parseFloat("3.14em"); // 3.14
String(123);          // "123" (or (123).toString())
Boolean(0);           // false
Boolean("hello");     // true

// IMPLICIT Coercion (Engine-triggered):
"5" + 3;    // "53"    <-- + with ANY string concatenates!
"5" + true; // "5true"
"5" - 3;    // 2       <-- -, *, / convert strings to Numbers!
"5" * 2;    // 10
"5" / 1;    // 5`,
          callout: {
            type: 'warning',
            title: 'Classic Exam Gotcha: "5" + 3 vs. "5" - 3',
            text: 'The + operator is overloaded for BOTH addition and string concatenation — if either operand is a string, + concatenates (`"5" + 3 === "53"`). By contrast, -, *, and / ONLY do math, so they coerce strings to numbers ("5" - 3 === 2)!',
          },
        },
        {
          slideRef: 'Slide 26',
          heading: '13. Truthy & Falsy Values',
          body: 'Whenever JavaScript evaluates a non-boolean inside an `if (...)` condition, `&&`, `||`, or `Boolean(val)`, it classifies the value as either **falsy** or **truthy**.',
          code: `// The ONLY 6 Falsy Values in JavaScript (memorize all 6!):
Boolean(false);     // false
Boolean(0);         // false (also -0 and 0n)
Boolean("");        // false (empty string)
Boolean(null);      // false
Boolean(undefined); // false
Boolean(NaN);       // false

// Surprising TRUTHY Values (everything else is true!):
Boolean("hello");   // true
Boolean(42);        // true
Boolean(-1);        // true  (negative numbers are truthy!)
Boolean([]);        // true! (empty array is truthy!)
Boolean({});        // true! (empty object is truthy!)
Boolean("0");       // true! (non-empty string containing '0'!)
Boolean("false");   // true! (non-empty string!)`,
          callout: {
            type: 'insight',
            title: 'Empty Arrays [] and Empty Objects {} Are TRUTHY!',
            text: 'Never check if (items) to test whether an array has elements — Boolean([]) is true! Check if (items.length > 0) instead.',
          },
        },
        {
          slideRef: 'Slides 28–29',
          heading: '14. The Math Object, NaN, Infinity & Floating-Point Precision',
          body: 'The built-in `Math` namespace provides rounding, power, min/max, and random-number utilities, while IEEE-754 numbers include special values `NaN` and `Infinity`.',
          code: `// Math constants & rounding
Math.PI;           // 3.141592653589793
Math.round(4.5);   // 5   (nearest integer)
Math.ceil(4.1);    // 5   (rounds UP)
Math.floor(4.9);   // 4   (rounds DOWN)
Math.trunc(4.9);   // 4   (drops decimal part)
Math.pow(2, 3);    // 8   | Math.sqrt(16) -> 4 | Math.abs(-7) -> 7
Math.min(1, 5, 3); // 1   | Math.max(1, 5, 3) -> 5

// Random integer from 1 to 10 inclusive (Math.random() is [0, 1)):
let rand1to10 = Math.floor(Math.random() * 10) + 1;

// Special Numbers & Precision:
let badMath = "hello" / 2;   // NaN ("Not a Number")
console.log(isNaN(badMath)); // true
console.log(NaN === NaN);    // false (!) — NaN is NEVER equal to itself!
console.log(1 / 0, -1 / 0);  // Infinity, -Infinity
console.log(0.1 + 0.2);      // 0.30000000000000004 (!)
console.log(Math.abs((0.1 + 0.2) - 0.3) < 0.001); // true (safe epsilon comparison)`,
          bullets: [
            '**Random integer `1..N` formula:** `Math.floor(Math.random() * N) + 1` because `Math.random()` returns `[0, 1)` *(includes 0, excludes 1)*.',
            'Exam Trap: `NaN === NaN` is `false` and `0.1 + 0.2 === 0.3` is `false`! Use `Number.isNaN(x)` / `isNaN(x)` for `NaN`, and `Math.abs(a - b) < 0.001` for decimals.',
          ],
        },
        {
          slideRef: 'Slides 31–32',
          heading: '15. Browser Dialogs (alert, confirm, prompt) & Calculator Trap',
          body: 'Browsers provide three synchronous dialog functions for quick user messages, yes/no confirmation, and text input — with a crucial **string return type** rule on `prompt()`.',
          code: `alert("Welcome to the site!");                 // Shows OK button; returns undefined
let isSure = confirm("Are you sure?");         // OK / Cancel -> returns true or false
let guest = prompt("What is your name?", "Guest"); // Returns string OR null (if Canceled)

// Simple Calculator Example (Slide 32):
let num1 = Number(prompt("Enter first number:"));  // MUST convert from string!
let num2 = Number(prompt("Enter second number:"));
alert(\`Sum: \${num1 + num2}, Diff: \${num1 - num2}, Product: \${num1 * num2}\`);`,
          table: {
            columns: ['Dialog Function', 'UI Controls', 'Return Value'],
            rows: [
              ['alert(message)', 'Message + OK button', 'undefined'],
              ['confirm(question)', 'Question + OK / Cancel', 'boolean (true if OK, false if Cancel)'],
              ['prompt(label, default)', 'Text input + OK / Cancel', 'string (typed value) or null (if Cancel)'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'prompt() ALWAYS Returns a String (or null)!',
            text: 'Without wrapping prompt() in Number(), entering "5" and "3" computes "5" + "3" = "53" (string concatenation) instead of 8!',
          },
        },
        {
          slideRef: 'Slides 34–35',
          heading: '16. Variable Scope: Global, Function & Block Scope Chain',
          body: '**Scope** determines where a variable is visible. Inner scopes can read outer variables via the **Scope Chain**, *never* the reverse — and `var` dangerously ignores `{ }` blocks!',
          code: `let globalVar = "I'm global"; // Global Scope: accessible everywhere

function myFunction() {
  let localVar = "I'm local"; // Function Scope: ONLY inside myFunction
  console.log(globalVar);     // OK (inner reads outer)
  console.log(localVar);      // OK
}
// console.log(localVar);     // ReferenceError!

if (true) {
  let blockVar = "Stays inside { } block";
  const alsoBlock = 42;
  var leakedVar = "I escape the if block!";
}
// console.log(blockVar);     // ReferenceError (block-scoped!)
console.log(leakedVar);       // "I escape the if block!" (var ignores if/for blocks!)`,
          bullets: [
            '**Global Scope:** Declared outside all functions/blocks; accessible everywhere.',
            '**Function Scope:** Variables declared inside a function (`var`, `let`, `const`) cannot be accessed outside that function.',
            '**Block Scope (`{ ... }`):** `let` and `const` stay confined inside `if`, `for`, and `while` blocks, whereas `var` leaks up to the enclosing function or global scope!',
          ],
        },
      ],
      summary: [
        'Include external scripts with `<script src="app.js" defer></script>` or right before `</body>`; never call `document.write()` after load.',
        'Default to `const`, use `let` when reassignment is required, and avoid `var` because `var` ignores `{ }` block scope.',
        'JavaScript is dynamically typed with 7 primitives (`string`, `number`, `boolean`, `undefined`, `null`, `bigint`, `symbol`) + `object`; remember `typeof null === "object"`.',
        'Always prefer strict `===` / `!==` over coercing `==` / `!=`, and remember `"5" + 3 === "53"` while `"5" - 3 === 2`.',
        'Memorize the ONLY 6 falsy values: `false`, `0`, `""`, `null`, `undefined`, and `NaN` (`[]`, `{}`, and `"0"` are truthy!).',
        '`prompt()` returns `string | null` (wrap in `Number()` for math), `NaN !== NaN`, and `Math.floor(Math.random() * N) + 1` generates `1..N`.',
      ],
      quiz: [
        {
          id: 'jl1-q1',
          question: 'What do `typeof null` and `typeof [1, 2, 3]` evaluate to in JavaScript?',
          options: [
            '"null" and "array"',
            '"object" and "object"',
            '"undefined" and "array"',
            '"null" and "object"',
          ],
          answerIndex: 1,
          explanation: 'Both evaluate to "object"! `typeof null === "object"` is a famous JS v1 quirk, and arrays are specialized objects (check them with `Array.isArray()`).',
        },
        {
          id: 'jl1-q2',
          question: 'What is logged by `console.log("10" + 5, "10" - 5)`?',
          options: [
            '15 5',
            '"105" 5',
            '"105" NaN',
            '15 "5"',
          ],
          answerIndex: 1,
          explanation: 'The `+` operator concatenates whenever either side is a string (`"105"`), whereas `-` only performs subtraction and coerces `"10"` to `10` (`10 - 5 = 5`).',
        },
        {
          id: 'jl1-q3',
          question: 'Which list contains ONLY truthy values in JavaScript?',
          options: [
            '`[]`, `{}`, `"0"`, `"false"`, `-1`',
            '`[]`, `""`, `0`, `{}`, `"0"`',
            '`"false"`, `null`, `1`, `[]`',
            '`NaN`, `-1`, `"hello"`, `{}`',
          ],
          answerIndex: 0,
          explanation: 'Only `false`, `0`, `""`, `null`, `undefined`, and `NaN` are falsy. Empty arrays `[]`, empty objects `{}`, negative numbers `-1`, and non-empty strings `"0"` / `"false"` are all truthy!',
        },
        {
          id: 'jl1-q4',
          question: 'Why should `var` be avoided inside `if` and `for` blocks?',
          options: [
            '`var` throws a SyntaxError inside `{ }` blocks',
            '`var` cannot store numbers or booleans in a loop',
            '`var` is function-scoped, so it leaks out of `{ }` blocks',
            '`var` makes variables immutable, just like `const`',
          ],
          answerIndex: 2,
          explanation: 'Unlike block-scoped `let` and `const`, `var` ignores `if`/`for` curly braces and escapes into the surrounding function or global scope.',
        },
        {
          id: 'jl1-q5',
          question: 'Why is <script src="app.js" defer></script> inside <head> a good choice?',
          options: [
            'It blocks page rendering until the script finishes',
            'It runs the script only after the HTML is fully parsed',
            'It automatically turns the file into an ES module',
            'It runs the script before any HTML is parsed, which is faster',
          ],
          answerIndex: 1,
          explanation:
            'defer downloads the script without blocking HTML parsing, then runs scripts in document order once parsing is complete (just before DOMContentLoaded).',
        },
      ],
    },

    // =========================================================================
    // LECTURE 2 — CONTROL FLOW & FUNCTIONS (30 Slides)
    // =========================================================================
    {
      id: 'js-l2',
      totalSlides: 30,
      labId: 'lab-js-l2',
      number: 'Lecture 2',
      title: 'Control Flow & Functions',
      subtitle:
        'if/else ladders, ternary expressions, switch & fall-through, loops, break/continue, declarations vs expressions, arrow functions, closures, and try...catch',
      sections: [
        {
          slideRef: 'Slides 4–5',
          heading: '1. Conditional Branching: if and if...else Statements',
          body: 'An `if` statement executes a block **only when its condition evaluates to truthy**; adding `else` provides a guaranteed fallback branch when the condition is falsy.',
          code: `let hour = 14;

// Simple if: runs ONLY if true (prints nothing when hour is 14)
if (hour < 12) {
  console.log("Good morning!");
}

// Two-way if...else: exactly ONE branch executes
if (hour < 12) {
  console.log("Good morning!");
} else {
  console.log("Good afternoon!"); // Output: "Good afternoon!"
}`,
          bullets: [
            '**Boolean coercion:** Any expression inside `if (expr)` is evaluated using Lecture 1’s truthy/falsy rules.',
            '**Braces best practice:** Always keep `{ }` curly braces even around single-line branches to avoid dangling-else bugs.',
          ],
        },
        {
          slideRef: 'Slide 6',
          heading: '2. Multi-Branch Ladders: if...else if...else',
          body: 'Chain `else if` clauses to test multiple mutually exclusive ranges from **most specific (highest threshold)** to **most general**.',
          code: `let score = 75;

if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 80) {
  console.log("Grade: B");
} else if (score >= 70) {
  console.log("Grade: C"); // First true branch! Runs & skips the rest
} else if (score >= 60) {
  console.log("Grade: D");
} else {
  console.log("Grade: F");
}`,
          callout: {
            type: 'insight',
            title: 'Evaluation Order Matters!',
            text: 'Conditions are checked strictly top-to-bottom. As soon as the FIRST true condition matches (score >= 70), its block runs and all remaining else if / else branches are skipped. Putting score >= 60 at the top would misclassify a 95 as Grade D!',
          },
        },
        {
          slideRef: 'Slide 7',
          heading: '3. The Ternary Operator (? :) — Conditional Expressions',
          body: 'The **ternary operator** (`condition ? valueIfTrue : valueIfFalse`) is a compact **expression** that *evaluates to a value*, making it ideal for variable assignments, template literals, and React JSX.',
          code: `let age = 20;

// Concise inline assignment (replaces 6-line if...else):
let status = age >= 18 ? "adult" : "minor";
console.log(status); // "adult"

// Embedded directly inside a template literal:
console.log(\`You are \${age >= 18 ? "an adult" : "a minor"}\`);`,
          bullets: [
            '**Expression vs Statement:** `if...else` is a *statement* (cannot sit inside `${...}`), whereas `cond ? a : b` is an *expression* that produces a value.',
            '**Readability tip:** Reserve ternary operators for clean 2-way value choices; prefer `if / else if` for complex multi-step blocks.',
          ],
        },
        {
          slideRef: 'Slide 8',
          heading: '4. The switch Statement & Fall-Through Behavior',
          body: '`switch (expr)` compares one expression against fixed `case` values using **strict equality (`===`)** and jumps to `default` if no case matches.',
          code: `let day = 3;
switch (day) {
  case 1: console.log("Monday"); break;
  case 2: console.log("Tuesday"); break;
  case 3: console.log("Wednesday"); break; // Matches! Prints "Wednesday" & exits
  case 4: console.log("Thursday"); break;
  case 5: console.log("Friday"); break;
  default: console.log("Weekend");
}

// WITHOUT break — Fall-Through Trap!
switch (1) {
  case 1: console.log("One");
  case 2: console.log("Two");
  case 3: console.log("Three");
} // Prints: "One", "Two", AND "Three"!`,
          callout: {
            type: 'warning',
            title: 'Exam Trap: Forgetting break Causes Fall-Through!',
            text: 'Once a switch case matches, JavaScript keeps executing EVERY subsequent case block below it (without even checking their case values!) until it hits a break, return, or the end of the switch block.',
          },
        },
        {
          slideRef: 'Slide 10',
          heading: '5. The for Loop (Known Iteration Count)',
          body: 'Use a classic `for (init; condition; update)` loop when you know upfront how many iterations or index steps are required.',
          code: `// Syntax: for (initialization; condition; update)
for (let i = 1; i <= 5; i++) {
  console.log("Count: " + i);
}
// Output: Count: 1, Count: 2, Count: 3, Count: 4, Count: 5`,
          bullets: [
            '**Step 1 (`let i = 1`):** Runs **once** before the loop begins (block-scoped to the loop!).',
            '**Step 2 (`i <= 5`):** Checked **before** every iteration; if `false`, the loop terminates.',
            '**Step 3 (Body) → Step 4 (`i++`):** Runs the loop body, then increments `i` before re-checking the condition.',
          ],
        },
        {
          slideRef: 'Slide 11',
          heading: '6. while vs. do...while Loops',
          body: 'Use `while` when looping until a dynamic condition changes *(0 or more runs)*, and `do...while` when the loop body **must execute at least once** before checking the condition.',
          code: `// while: checks condition BEFORE each iteration
let i = 1;
while (i <= 5) {
  console.log("i = " + i);
  i++;
}

// do...while: runs body FIRST, checks condition AFTER!
let j = 10;
do {
  console.log("j = " + j); // Prints "j = 10" ONCE even though 10 <= 5 is false!
  j++;
} while (j <= 5);`,
          table: {
            columns: ['Loop Type', 'Condition Check', 'Minimum Executions', 'Best Use Case'],
            rows: [
              ['for', 'Before each iteration', '0 times', 'Known count or array index range'],
              ['while', 'Before each iteration', '0 times', 'Unknown count / sentinel condition'],
              ['do...while', 'After each iteration', '1 time (guaranteed!)', 'Menu prompts / input retry loops'],
            ],
          },
        },
        {
          slideRef: 'Slide 12',
          heading: '7. Loop Control Statements: break vs. continue',
          body: 'Inside loops, `break` **terminates the entire loop immediately**, while `continue` **skips the rest of the current iteration** and jumps to the next cycle.',
          code: `// break — stops the loop completely when i hits 5:
for (let i = 1; i <= 10; i++) {
  if (i === 5) break;
  console.log(i); // Output: 1, 2, 3, 4
}

// continue — skips ONLY i === 3 and keeps looping:
for (let i = 1; i <= 5; i++) {
  if (i === 3) continue;
  console.log(i); // Output: 1, 2, 4, 5
}`,
        },
        {
          slideRef: 'Slide 13',
          heading: '8. Nested Loops (2D Grids, Tables & Patterns)',
          body: 'Placing one loop inside another executes the **entire inner loop** for *each single step* of the outer loop (N × M iterations) — ideal for multiplication tables, matrices, and star patterns.',
          code: `// Partial 3x3 Multiplication Table (9 total console logs):
for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    console.log(\`\${i} x \${j} = \${i * j}\`);
  }
}
// 1 x 1 = 1, 1 x 2 = 2, 1 x 3 = 3, 2 x 1 = 2 ... 3 x 3 = 9`,
        },
        {
          slideRef: 'Slides 15–16',
          heading: '9. Functions, Declarations & Early return',
          body: 'A **function** encapsulates a reusable task with named inputs and an optional output, improving **reusability**, **organization**, **readability**, and **maintainability**.',
          code: `function greet(name) {
  console.log("Hello, " + name + "!"); // No return -> returns undefined
}
greet("Alice"); // "Hello, Alice!"

function add(a, b) {
  return a + b; // Sends value back to caller
}
let total = add(3, 5); // 8

// return IMMEDIATELY exits the function (early guard return):
function check(x) {
  if (x < 0) return "negative";
  return "non-negative"; // Unreachable when x < 0
}`,
          bullets: [
            '**Implicit `undefined`:** A function without a `return` statement (or an empty `return;`) automatically returns `undefined`.',
            '**Early return:** Any code written after `return` in the same block never executes.',
          ],
        },
        {
          slideRef: 'Slide 17',
          heading: '10. Parameters vs. Arguments, Default Values & Missing Args',
          body: '**Parameters** are the placeholder variable names in the function definition; **arguments** are the actual runtime values passed when invoking the function.',
          code: `//        parameters (placeholders)
function multiply(a, b) {
  return a * b;
}
let product = multiply(4, 5); // 4 and 5 are arguments -> 20

// ES6 Default Parameters (used when argument is omitted or undefined):
function welcome(name = "Guest") {
  return \`Hello, \${name}!\`;
}
welcome("Alice"); // "Hello, Alice!"
welcome();        // "Hello, Guest!"

// Missing arguments without defaults become undefined (NO error thrown!):
function show(a, b) {
  console.log(a, b);
}
show(1); // 1 undefined`,
        },
        {
          slideRef: 'Slide 18',
          heading: '11. Function Declarations vs. Function Expressions (Hoisting)',
          body: 'A **Function Declaration** is **hoisted** to the top of its scope *(callable before its line in code)*, whereas a **Function Expression** stored in a `const`/`let` variable is **NOT hoisted**.',
          code: `// Works BEFORE its definition because Function Declarations are hoisted!
console.log(addDecl(5, 3)); // 8
function addDecl(a, b) {
  return a + b;
}

// console.log(subtractExpr(5, 3)); // ReferenceError: Cannot access before initialization!
const subtractExpr = function (a, b) {
  return a - b;
};
console.log(subtractExpr(5, 3)); // 2`,
          table: {
            columns: ['Feature', 'Function Declaration', 'Function Expression'],
            rows: [
              ['Syntax', 'function name(a, b) { ... }', 'const name = function(a, b) { ... };'],
              ['Hoisted?', 'Yes (✓ callable above definition)', 'No (✗ TDZ ReferenceError above line)'],
              ['Can be anonymous?', 'No (requires function name)', 'Yes (commonly anonymous)'],
            ],
          },
        },
        {
          slideRef: 'Slides 19–20',
          heading: '12. ES6 Arrow Functions (=>) — All 4 Forms & Implicit Return',
          body: '**Arrow functions** provide a concise syntax for function expressions and callbacks (`map`, `filter`, event handlers), featuring **implicit return** when written as a single expression without `{ }`.',
          code: `// 1. Full block form: curly braces { } REQUIRE an explicit return!
const addFull = (a, b) => {
  return a + b;
};

// 2. Concise expression form: drop { } AND drop return (implicit return!)
const addShort = (a, b) => a + b;

// 3. Single parameter: parentheses around x are optional
const double = x => x * 2;

// 4. Zero parameters: empty parentheses () are REQUIRED!
const getAnswer = () => 42;

console.log(addShort(3, 4), double(5), getAnswer()); // 7, 10, 42`,
          callout: {
            type: 'warning',
            title: 'High-Yield Exam Trap: Arrow Braces { } Without return',
            text: 'Writing const double = x => { x * 2 }; returns undefined! Whenever you put curly braces { } after =>, JavaScript expects a statement block and requires an explicit return keyword (or wrap object literals in parentheses: x => ({ value: x }) ).',
          },
        },
        {
          slideRef: 'Slide 21',
          heading: '13. Nested Function Scope & Closures',
          body: 'When a function is defined inside another function, the inner function forms a **closure** — capturing and remembering variables from its outer lexical scope even after the outer function finishes executing.',
          code: `let globalMsg = "I'm global";

function outer() {
  let outerMsg = "I'm in outer";

  function inner() {
    let innerMsg = "I'm in inner";
    console.log(globalMsg); // OK (global)
    console.log(outerMsg);  // OK (closure over outer scope!)
    console.log(innerMsg);  // OK (own local scope)
  }

  inner();
  // console.log(innerMsg); // ReferenceError! Outer cannot see inner's variables
}
outer();`,
          callout: {
            type: 'insight',
            title: 'What is a Closure?',
            text: 'A closure is a function bundled together with references to its surrounding (outer) lexical environment, allowing it to remember outer variables even after the outer function has returned.',
          },
        },
        {
          slideRef: 'Slides 23–25',
          heading: '14. Applied Patterns: Temperature Converter, Grade Calculator & FizzBuzz',
          body: 'Combining helper functions, guard clauses, and modulo conditions cleanly solves classic coding problems including **FizzBuzz**.',
          code: `// 1. Temperature Converter (Slide 23)
const toFahrenheit = (c) => (c * 9) / 5 + 32;
const toCelsius = (f) => ((f - 32) * 5) / 9;

// 2. Validated Grade Calculator (Slide 24)
function getGrade(score) {
  if (score < 0 || score > 100) return "Invalid score";
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

// 3. Classic Interview FizzBuzz (Slide 25 — check BOTH 3 & 5 FIRST!)
function fizzBuzz(n) {
  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) console.log("FizzBuzz");
    else if (i % 3 === 0) console.log("Fizz");
    else if (i % 5 === 0) console.log("Buzz");
    else console.log(i);
  }
}`,
          bullets: [
            '**FizzBuzz order trap:** You **MUST** test `i % 3 === 0 && i % 5 === 0` *(divisible by 15)* **before** testing `i % 3 === 0`, otherwise `15` prints `"Fizz"` and skips `"FizzBuzz"`!',
          ],
        },
        {
          slideRef: 'Slide 27',
          heading: '15. Runtime Error Handling: try...catch...finally & throw',
          body: 'Wrap risky operations *(invalid JSON, failed network parsing, bad user input)* inside `try { ... } catch (error) { ... }` so runtime exceptions are handled gracefully instead of crashing your script.',
          code: `function squareInput(raw) {
  try {
    const num = Number(raw);
    if (Number.isNaN(num)) {
      throw new Error("Not a valid number!"); // Custom Error object
    }
    return \`Square: \${num ** 2}\`;
  } catch (error) {
    return "Caught Error: " + error.message;
  } finally {
    // Optional block: ALWAYS executes whether an error occurred or not!
    console.log("Cleanup / validation check complete.");
  }
}

console.log(squareInput("9"));     // "Square: 81"
console.log(squareInput("hello")); // "Caught Error: Not a valid number!"`,
          bullets: [
            '**`try`:** Executes statements normally until completion or until an exception is thrown.',
            '**`catch (error)`:** Runs **only** if `try` throws; inspect `error.message` for a human-readable explanation.',
            '**`finally`:** **Always** runs afterward (even if `try` or `catch` executes a `return`), ideal for hiding loading spinners or closing resources.',
          ],
        },
      ],
      summary: [
        '`if / else if / else` evaluates conditions top-to-bottom and executes ONLY the first truthy branch.',
        'The ternary operator `cond ? a : b` is an inline value expression; `switch` matches via `===` and requires `break` to prevent fall-through.',
        '`for` suits known counts, `while` checks before each cycle, and `do...while` always runs its body at least once.',
        '`break` exits the entire loop immediately; `continue` skips only the remainder of the current iteration.',
        'Function declarations are hoisted; function expressions and ES6 arrow functions (`=>`) are not hoisted, and arrow functions implicitly return ONLY when `{ }` braces are omitted.',
        'Closures allow inner functions to remember outer scope variables; `try / catch / finally` prevents runtime crashes.',
      ],
      quiz: [
        {
          id: 'jl2-q1',
          question: 'What is printed when `switch (1) { case 1: console.log("A"); case 2: console.log("B"); break; default: console.log("C"); }` runs?',
          options: [
            'Only "A"',
            '"A" followed by "B"',
            '"A", "B", and "C"',
            'SyntaxError because case 1 has no break',
          ],
          answerIndex: 1,
          explanation: 'Without `break` at the end of `case 1`, execution falls through directly into `case 2`, logs `"B"`, and then stops at `case 2`’s `break`.',
        },
        {
          id: 'jl2-q2',
          question: 'What does `const triple = (x) => { x * 3 }; console.log(triple(4));` output?',
          options: [
            '12',
            'undefined',
            'NaN',
            'ReferenceError',
          ],
          answerIndex: 1,
          explanation: 'Using curly braces `{ }` in an arrow function disables implicit return! Without `return x * 3;`, the function returns `undefined`.',
        },
        {
          id: 'jl2-q3',
          question: 'How many times does `let j = 10; do { console.log(j); j++; } while (j <= 5);` print to the console?',
          options: [
            '0 times (condition is false)',
            '1 time (prints 10)',
            '5 times (prints 10 to 14)',
            'Infinite loop (never stops)',
          ],
          answerIndex: 1,
          explanation: '`do...while` executes its body first and evaluates `j <= 5` afterward, guaranteeing at least one execution.',
        },
        {
          id: 'jl2-q4',
          question: 'Which statement accurately contrasts Function Declarations and Function Expressions?',
          options: [
            'Both can be called before the line where they are defined, because both are hoisted',
            'Function Declarations are hoisted; Function Expressions assigned to `const` are NOT hoisted',
            'Function Expressions cannot accept default parameters, but Function Declarations can',
            'Function Declarations catch runtime errors automatically, without needing `try...catch`',
          ],
          answerIndex: 1,
          explanation: 'Function declarations (`function fn() {}`) are hoisted to the top of their scope, whereas `const fn = function() {}` stays in the Temporal Dead Zone until evaluated.',
        },
        {
          id: 'jl2-q5',
          question: 'What does this print? for (let i = 1; i <= 5; i++) { if (i === 3) continue; if (i === 5) break; console.log(i); }',
          options: [
            '1 2 4 5',
            '1 2 4',
            '1 2 3 4',
            '1 2',
          ],
          answerIndex: 1,
          explanation:
            'continue skips the rest of the body when i is 3, and break exits the loop when i reaches 5 before it is logged. The output is 1, 2, 4.',
        },
      ],
    },

    // =========================================================================
    // LECTURE 3 — ARRAYS & ITERATION METHODS (30 Slides)
    // =========================================================================
    {
      id: 'js-l3',
      totalSlides: 30,
      labId: 'lab-js-l3',
      number: 'Lecture 3',
      title: 'Arrays & Iteration Methods',
      subtitle:
        'Zero-indexed arrays, mutating vs non-mutating methods, spread/rest, map, filter, find, reduce, some/every, numeric sort, method chaining, and destructuring',
      sections: [
        {
          slideRef: 'Slides 4–5',
          heading: '1. Array Creation, Zero-Indexing & Mutating const Arrays',
          body: 'An **array** is an *ordered, zero-indexed list* of values (which may hold uniform or mixed data types). Accessing an out-of-bounds index safely returns `undefined` rather than throwing an error.',
          code: `const fruits = ["Apple", "Banana", "Cherry"]; // Literal syntax (preferred)
const mixed = [1, "hello", true, null];       // Mixed types allowed
const viaCtor = new Array(1, 2, 3);           // Less common constructor

const colors = ["Red", "Green", "Blue"];
console.log(colors[0]);                 // "Red"  (first element is index 0!)
console.log(colors[5]);                 // undefined (no RangeError!)
colors[1] = "Yellow";                   // Mutates element in place -> ["Red", "Yellow", "Blue"]
console.log(colors.length);             // 3
console.log(colors[colors.length - 1]); // "Blue" (last element)`,
          callout: {
            type: 'warning',
            title: 'const Does NOT Make an Array Immutable!',
            text: 'Declaring const colors = [...] locks the variable reference (so colors = [] throws a TypeError), but you CAN still mutate colors[1] = "Yellow" or colors.push("Cyan")!',
          },
        },
        {
          slideRef: 'Slide 6',
          heading: '2. Adding & Removing at Array Ends: push, pop, unshift & shift',
          body: 'JavaScript provides four in-place **mutating** methods for adding or removing items at the **end** *(fast, O(1))* or **front** *(shifts indexes, O(N))* of an array.',
          code: `const arr = ["B", "C", "D"];

arr.push("E");          // Adds to END -> ["B", "C", "D", "E"] (returns new length 4)
let last = arr.pop();   // Removes from END -> returns "E", arr is ["B", "C", "D"]

arr.unshift("A");       // Adds to FRONT -> ["A", "B", "C", "D"] (returns new length 4)
let first = arr.shift();// Removes from FRONT -> returns "A", arr is ["B", "C", "D"]`,
          table: {
            columns: ['Position', 'Add Element (returns new length)', 'Remove Element (returns removed item)'],
            rows: [
              ['End of array (Fast)', 'arr.push(item)', 'arr.pop()'],
              ['Front of array (Re-indexes)', 'arr.unshift(item)', 'arr.shift()'],
            ],
          },
        },
        {
          slideRef: 'Slide 7',
          heading: '3. splice() — Add, Remove, or Replace Anywhere (Mutating)',
          body: '`array.splice(startIndex, deleteCount, ...itemsToInsert)` is the Swiss-army knife for **in-place array surgery** — deleting, inserting, or replacing elements at any index.',
          code: `const fruits = ["Apple", "Banana", "Cherry", "Date"];

// 1. Remove 1 element at index 1 (returns ["Banana"]):
fruits.splice(1, 1);                  // ["Apple", "Cherry", "Date"]

// 2. Insert "Blueberry" at index 1 (deleteCount = 0):
fruits.splice(1, 0, "Blueberry");     // ["Apple", "Blueberry", "Cherry", "Date"]

// 3. Replace 1 element at index 2 with "Coconut":
fruits.splice(2, 1, "Coconut");       // ["Apple", "Blueberry", "Coconut", "Date"]`,
          callout: {
            type: 'warning',
            title: 'splice() vs. slice() — Do Not Confuse Them!',
            text: 'splice() MUTATES the original array in place and returns an array of deleted items. slice() NEVER modifies the original array — it returns a brand-new shallow sub-array!',
          },
        },
        {
          slideRef: 'Slide 8',
          heading: '4. Non-Mutating Helpers: slice(), concat() & join()',
          body: 'When you want to extract ranges, combine arrays, or format an array into a string **without altering the source array**, reach for `slice()`, `concat()`, and `join()`.',
          code: `const arr = [10, 20, 30, 40, 50];

// slice(start, end): extracts start up to (NOT including) end
const part = arr.slice(1, 4); // [20, 30, 40] — arr is STILL [10, 20, 30, 40, 50]!

// concat(): merges arrays into a NEW array
const merged = [1, 2].concat([3, 4]); // [1, 2, 3, 4]

// join(separator): converts array elements into a single string
const words = ["Hello", "World"];
console.log(words.join(" ")); // "Hello World"
console.log(words.join("-")); // "Hello-World"
console.log(words.join(""));  // "HelloWorld"`,
        },
        {
          slideRef: 'Slide 9',
          heading: '5. The ES6 Spread Operator (...) with Arrays',
          body: 'The **spread operator** (`...`) unpacks an array’s elements into a new array literal or function call — making immutable copies, merges, and mid-array insertions effortless.',
          code: `const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// 1. Merge arrays (modern alternative to concat)
const merged = [...arr1, ...arr2]; // [1, 2, 3, 4, 5, 6]

// 2. Shallow-copy an array safely
const copy = [...arr1];
copy.push(99);
console.log(arr1, copy); // [1, 2, 3] (unchanged!), [1, 2, 3, 99]

// 3. Insert elements anywhere
const mid = [0, ...arr2, 10]; // [0, 4, 5, 6, 10]

// 4. Expand an array as individual arguments to a function
console.log(Math.max(...arr1)); // Same as Math.max(1, 2, 3) -> 3`,
        },
        {
          slideRef: 'Slides 11 & 13',
          heading: '6. Iterating Over Arrays: for, for...of, for...in & forEach()',
          body: 'While classic `for` loops give manual index control, modern JavaScript prefers **`for...of`** *(clean value loop that supports `break`)* or **`.forEach()`** *(callback per element for side effects)*.',
          code: `const fruits = ["Apple", "Banana", "Cherry"];

// 1. Classic index for loop
for (let i = 0; i < fruits.length; i++) console.log(fruits[i]);

// 2. for...of (VALUES — preferred when you may need break/continue!)
for (const fruit of fruits) console.log(fruit);

// 3. for...in (STRING KEYS "0", "1", "2" — meant for Objects, AVOID on arrays!)
for (const idx in fruits) console.log(idx, fruits[idx]);

// 4. forEach((element, index, array) => ...) — runs callback for side effects
fruits.forEach((fruit, index) => {
  console.log(\`\${index}: \${fruit}\`);
});`,
          bullets: [
            'Exam Trap: `for...in` iterates over enumerable **property keys** (as strings!) and is designed for plain objects — prefer `for...of` or `forEach()` for arrays.',
            '**`forEach()` vs `map()`:** `forEach()` always returns `undefined` and **cannot** be stopped early with `break`.',
          ],
        },
        {
          slideRef: 'Slide 14',
          heading: '7. map() — Transforming Every Element (1-to-1)',
          body: '`array.map(callback)` applies a transformation function to **every element** and returns a **brand-new array of the exact same length**, leaving the original array untouched.',
          code: `const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map((n) => n * 2);
console.log(doubled); // [2, 4, 6, 8, 10]
console.log(numbers); // [1, 2, 3, 4, 5] (unchanged!)

const names = ["alice", "bob", "charlie"];
const upper = names.map((n) => n.toUpperCase()); // ["ALICE", "BOB", "CHARLIE"]`,
          callout: {
            type: 'tip',
            title: 'Why React Uses .map() Everywhere',
            text: 'In React, you transform data arrays into JSX component lists via students.map(s => <StudentCard key={s.id} student={s} />) because map() returns a new array of rendered elements without mutating state.',
          },
        },
        {
          slideRef: 'Slide 15',
          heading: '8. filter() — Selecting Elements That Pass a Test',
          body: '`array.filter(predicate)` runs a boolean test on each element and returns a **new array** containing *only* the elements for which the callback returned truthy (from `0` up to `array.length` items).',
          code: `const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evens = numbers.filter((n) => n % 2 === 0); // [2, 4, 6, 8, 10]
const big = numbers.filter((n) => n > 5);         // [6, 7, 8, 9, 10]

const students = [
  { name: "Alice", grade: 92 },
  { name: "Bob", grade: 65 },
  { name: "Charlie", grade: 88 },
];
const passing = students.filter((s) => s.grade >= 70);
// [{ name: "Alice", grade: 92 }, { name: "Charlie", grade: 88 }]`,
        },
        {
          slideRef: 'Slide 16',
          heading: '9. find() & findIndex() vs. filter()',
          body: 'When you want **only the first match** (or its index) rather than all matches, use `find()` or `findIndex()`, which stop scanning immediately once a match is found.',
          code: `const numbers = [10, 20, 30, 40, 50];

console.log(numbers.find((n) => n > 25));      // 30  (FIRST matching value)
console.log(numbers.findIndex((n) => n > 25)); // 2   (index of 30)

console.log(numbers.find((n) => n > 100));      // undefined
console.log(numbers.findIndex((n) => n > 100)); // -1`,
          table: {
            columns: ['Method', 'What It Returns on Match', 'What It Returns If Nothing Matches'],
            rows: [
              ['find(fn)', 'First matching element', 'undefined'],
              ['findIndex(fn)', 'Index (0..n-1) of first match', '-1'],
              ['filter(fn)', 'Array of ALL matching elements', 'Empty array [] (truthy!)'],
            ],
          },
        },
        {
          slideRef: 'Slides 17–18',
          heading: '10. reduce() — Accumulating an Array into a Single Value',
          body: '`array.reduce((accumulator, current) => nextAcc, initialValue)` folds an entire array into **one output value** — a sum, product, maximum, or frequency-count object.',
          code: `const numbers = [1, 2, 3, 4, 5];

// 1. Sum (Step trace: 0+1=1 -> 1+2=3 -> 3+3=6 -> 6+4=10 -> 10+5=15)
const sum = numbers.reduce((acc, cur) => acc + cur, 0);     // 15

// 2. Product (initial value = 1!)
const product = numbers.reduce((acc, n) => acc * n, 1);     // 120

// 3. Maximum value
const max = numbers.reduce((acc, n) => (n > acc ? n : acc), numbers[0]); // 5

// 4. Frequency Counter (accumulating into an Object {})
const letters = ["a", "b", "a", "c", "a", "b"];
const count = letters.reduce((acc, ch) => {
  acc[ch] = (acc[ch] || 0) + 1;
  return acc; // NEVER forget to return the accumulator!
}, {});
// { a: 3, b: 2, c: 1 }`,
          bullets: [
            '**Always supply `initialValue`:** Passing `0` (for sums), `1` (for products), or `{}` (for objects) prevents `TypeError` on empty arrays!',
          ],
        },
        {
          slideRef: 'Slide 19',
          heading: '11. Boolean Array Quantifiers: some() & every()',
          body: '`some(fn)` asks "Does **at least one** element pass?" (logical OR across array), whereas `every(fn)` asks "Do **all** elements pass?" (logical AND across array).',
          code: `const ages = [18, 22, 15, 30, 12];
console.log(ages.some((age) => age >= 18));  // true  (at least one adult)
console.log(ages.every((age) => age >= 18)); // false (15 and 12 are minors)

// Practical Form Validation: ensure NO required field is empty
const fields = ["John", "john@example.edu", "pass123"];
const allFilled = fields.every((f) => f.trim().length > 0); // true`,
        },
        {
          slideRef: 'Slide 20',
          heading: '12. Searching & Sorting: includes(), indexOf() & sort() Gotcha',
          body: '`includes(val)` and `indexOf(val)` search by strict equality (`===`), while `sort()` **mutates the array in place** and defaults to **alphabetical string order**!',
          code: `const fruits = ["Apple", "Banana", "Cherry"];
console.log(fruits.includes("Banana")); // true
console.log(fruits.indexOf("Cherry"));  // 2  (-1 if missing)

const nums = [40, 100, 1, 5, 25];
nums.sort(); // TRAP! Lexicographical string sort -> [1, 100, 25, 40, 5] ("100" < "25"!)

// Numeric Ascending: (a, b) => a - b
nums.sort((a, b) => a - b); // [1, 5, 25, 40, 100]

// Numeric Descending: (a, b) => b - a
nums.sort((a, b) => b - a); // [100, 40, 25, 5, 1]`,
          callout: {
            type: 'warning',
            title: 'Two Huge sort() Exam Traps!',
            text: '1) Default .sort() converts numbers to strings ("100" comes before "2"!) — always pass (a, b) => a - b for ascending numbers. 2) .sort() MUTATES the original array in place — copy first with [...nums].sort((a, b) => a - b) if you need immutability!',
          },
        },
        {
          slideRef: 'Slide 22',
          heading: '13. Declarative Method Chaining Pipelines',
          body: 'Because `filter()`, `map()`, and `slice()` each return a new array, you can **chain** them into readable multi-stage data pipelines.',
          code: `const students = [
  { name: "Alice", grade: 92 },
  { name: "Bob", grade: 65 },
  { name: "Charlie", grade: 88 },
  { name: "Diana", grade: 45 },
  { name: "Eve", grade: 76 },
];

// Pipeline: 5 student objects -> 3 passing -> 3 names -> sorted alphabetically
const honorRollNames = students
  .filter((s) => s.grade >= 70)
  .map((s) => s.name)
  .sort();

console.log(honorRollNames); // ["Alice", "Charlie", "Eve"]`,
        },
        {
          slideRef: 'Slides 24–25',
          heading: '14. Array Destructuring & Rest Parameters (...)',
          body: '**Array destructuring** unpacks positional elements into named variables (supporting skipping, defaults, and temp-free swaps), while **rest (`...`)** gathers remaining elements or variadic function arguments into a real array.',
          code: `const colors = ["Red", "Green", "Blue"];
const [r, g, b] = colors;             // r="Red", g="Green", b="Blue"
const [, , third] = colors;           // Skip first two -> third="Blue"
const [x, y, z, w = "Alpha"] = colors;// Default -> w="Alpha"

// Classic temp-free variable swap!
let a = 1, b2 = 2;
[a, b2] = [b2, a]; // a=2, b2=1

// Rest in destructuring (must come LAST):
const [first, ...rest] = [1, 2, 3, 4, 5]; // first=1, rest=[2, 3, 4, 5]

// Rest in function parameters (collects any number of arguments into an Array):
function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
console.log(sum(10, 20, 30, 40)); // 100

function greetAll(greeting, ...names) {
  return names.map((name) => \`\${greeting}, \${name}!\`);
}`,
        },
        {
          slideRef: 'Slide 27',
          heading: '15. Complete Array Methods Quick Reference (Mutating vs. Pure)',
          body: 'Knowing at a glance what every array method **returns** and whether it **mutates** the original array prevents subtle state bugs.',
          table: {
            columns: ['Method', 'Purpose', 'Return Value', 'Mutates Original?'],
            rows: [
              ['push() / unshift()', 'Add at end / start', 'New array length', 'Yes (✓ Mutates)'],
              ['pop() / shift()', 'Remove from end / start', 'Removed element', 'Yes (✓ Mutates)'],
              ['splice(idx, del, ...)', 'Add / remove / replace anywhere', 'Array of removed items', 'Yes (✓ Mutates)'],
              ['sort() / reverse()', 'Sort or reverse elements', 'Same (now mutated) array', 'Yes (✓ Mutates)'],
              ['slice(start, end)', 'Extract sub-array', 'New array', 'No (✗ Pure)'],
              ['concat()', 'Merge arrays', 'New array', 'No (✗ Pure)'],
              ['map(fn)', 'Transform every element', 'New array (same length)', 'No (✗ Pure)'],
              ['filter(fn)', 'Keep matching elements', 'New array (0..N items)', 'No (✗ Pure)'],
              ['find(fn) / findIndex(fn)', 'Locate first match', 'Element / index (-1)', 'No (✗ Pure)'],
              ['reduce(fn, init)', 'Fold into one value', 'Accumulated single value', 'No (✗ Pure)'],
              ['forEach(fn)', 'Run side effect per item', 'undefined', 'No (✗ Pure)'],
              ['some(fn) / every(fn)', 'Test any / all elements', 'Boolean', 'No (✗ Pure)'],
              ['includes(v) / join(sep)', 'Check membership / stringify', 'Boolean / String', 'No (✗ Pure)'],
            ],
          },
        },
      ],
      summary: [
        'Arrays are zero-indexed; `const arr = [...]` prevents reassigning `arr`, NOT mutating its elements.',
        'Mutating methods (`push`, `pop`, `unshift`, `shift`, `splice`, `sort`, `reverse`) alter the array in place; pure methods (`slice`, `concat`, `map`, `filter`, `[...arr]`) return new arrays.',
        '`map()` transforms `N -> N` items, `filter()` selects `0..N` items, `find()` returns the first item (or `undefined`), and `reduce(fn, init)` accumulates into a single result.',
        '`some()` returns `true` if at least one item passes; `every()` returns `true` only if all items pass.',
        'Always pass a comparator `(a, b) => a - b` when sorting numbers with `.sort()`, because default `.sort()` compares strings alphabetically!',
        'Array destructuring `const [a, b] = arr` unpacks values positionally; `...` spreads arrays in literals/calls and collects rest elements/parameters.',
      ],
      quiz: [
        {
          id: 'jl3-q1',
          question: 'What is the value of `[40, 100, 1, 5, 25].sort()` when called with NO arguments?',
          options: [
            '`[1, 5, 25, 40, 100]`',
            '`[1, 100, 25, 40, 5]`',
            '`[100, 40, 25, 5, 1]`',
            '`TypeError: compareFn required`',
          ],
          answerIndex: 1,
          explanation: 'Without `(a, b) => a - b`, `.sort()` converts numbers to strings and sorts UTF-16 code units alphabetically (`"1"`, `"100"`, `"25"`, `"40"`, `"5"`).',
        },
        {
          id: 'jl3-q2',
          question: 'Which set of array methods ALL mutate the original array in place?',
          options: [
            '`map()`, `filter()`, `slice()`',
            '`push()`, `splice()`, `sort()`',
            '`concat()`, `find()`, `includes()`',
            '`slice()`, `reduce()`, `forEach()`',
          ],
          answerIndex: 1,
          explanation: '`push()`, `pop()`, `unshift()`, `shift()`, `splice()`, `sort()`, and `reverse()` mutate the source array directly.',
        },
        {
          id: 'jl3-q3',
          question: 'What do `[10, 20, 30].find(n => n > 50)` and `[10, 20, 30].filter(n => n > 50)` return respectively?',
          options: [
            '`-1` and `null`',
            '`undefined` and `[]`',
            '`null` and `undefined`',
            '`[]` and `undefined`',
          ],
          answerIndex: 1,
          explanation: 'When nothing matches, `find()` returns `undefined`, `findIndex()` returns `-1`, and `filter()` returns an empty array `[]`.',
        },
        {
          id: 'jl3-q4',
          question: 'After `const [, second, ...others] = ["HTML", "CSS", "JS", "React"];`, what are `second` and `others`?',
          options: [
            '`"HTML"` and `["CSS", "JS", "React"]`',
            '`"CSS"` and `["JS", "React"]`',
            '`"CSS"` and `"JS"`',
            '`undefined` and `["CSS", "JS", "React"]`',
          ],
          answerIndex: 1,
          explanation: 'The leading comma skips index 0 (`"HTML"`), `second` binds index 1 (`"CSS"`), and `...others` gathers the rest into `["JS", "React"]`.',
        },
        {
          id: 'jl3-q5',
          question: 'What does [1, 2, 3, 4].reduce((acc, n) => acc + n, 0) return?',
          options: [
            '"01234"',
            '10',
            '[1, 3, 6, 10]',
            '0',
          ],
          answerIndex: 1,
          explanation:
            'reduce folds the array into one value. Starting from the initial value 0, it adds each element in turn: 0 + 1 + 2 + 3 + 4 = 10.',
        },
      ],
    },

    // =========================================================================
    // LECTURE 4 — OBJECTS & MAPS (31 Slides)
    // =========================================================================
    {
      id: 'js-l4',
      totalSlides: 31,
      labId: 'lab-js-l4',
      number: 'Lecture 4',
      title: 'Objects & Maps',
      subtitle:
        'Object literals, dot vs bracket lookup, methods & this, Object.entries, destructuring, spread, ES6 Map, JSON serialization, and optional chaining ?.',
      sections: [
        {
          slideRef: 'Slide 4',
          heading: '1. Object Literals: Named Key-Value Collections',
          body: 'While **arrays** store ordered items accessed by numeric index, **objects** represent structured entities as unordered collections of named **key-value pairs (properties)**.',
          code: `const student = {
  name: "Alice",
  age: 21,
  major: "Software Engineering",
  isGraduate: false,
};
console.log(student);`,
          bullets: [
            '**Arrays vs Objects:** Reach for an **Array** when representing a *list of similar items* (`students`); reach for an **Object** when describing *named attributes of one entity* (`student.major`).',
          ],
        },
        {
          slideRef: 'Slide 5',
          heading: '2. Accessing Properties: Dot vs. Bracket Notation',
          body: 'Use **dot notation** (`obj.key`) for known identifier keys, and **bracket notation** (`obj[expr]`) whenever a key contains spaces/hyphens or is stored dynamically in a variable.',
          code: `const car = {
  brand: "Toyota",
  model: "Camry",
  year: 2024,
  "fuel type": "Hybrid", // Key with space MUST be quoted!
};

// 1. Dot notation (cleanest for static identifier keys)
console.log(car.brand, car.year); // "Toyota", 2024

// 2. Bracket notation (required for spaces/special chars OR dynamic variables!)
console.log(car["fuel type"]);    // "Hybrid"
let prop = "brand";
console.log(car[prop]);           // "Toyota" (note: car.prop would be undefined!)

// 3. Non-existent property returns undefined (no error)
console.log(car.color);           // undefined`,
          callout: {
            type: 'warning',
            title: 'Dynamic Key Trap: obj[prop] vs. obj.prop',
            text: 'If let prop = "brand", writing car.prop looks literally for a key named "prop" (returning undefined)! Always use bracket notation car[prop] when evaluating a variable key.',
          },
        },
        {
          slideRef: 'Slide 6',
          heading: '3. Updating, Adding, Deleting & Checking Object Keys',
          body: 'Objects declared with `const` remain **mutable** — properties can be reassigned, added on the fly, deleted with `delete`, and tested with `in` or `hasOwnProperty()`.',
          code: `const person = { name: "Alice", age: 25 };

person.age = 26;                     // Update existing property
person.email = "alice@example.edu";   // Add brand-new property
delete person.email;                 // Remove property completely

console.log("name" in person);              // true  (checks own + prototype keys)
console.log("email" in person);             // false
console.log(person.hasOwnProperty("age"));  // true  (checks own keys only)`,
        },
        {
          slideRef: 'Slides 7–8',
          heading: '4. Object Methods & the this Keyword',
          body: 'A **method** is a function stored as an object property. Inside a regular method, `this` refers to **the object on which the method was called**.',
          code: `const student = {
  name: "Alice",
  grades: [90, 85, 92],

  // ES6 method shorthand (preferred when accessing 'this'!)
  getAverage() {
    const sum = this.grades.reduce((a, b) => a + b, 0);
    return sum / this.grades.length;
  },

  introduce() {
    return \`Hi, I'm \${this.name} with avg \${this.getAverage()}\`;
  },
};

console.log(student.introduce()); // "Hi, I'm Alice with avg 89"`,
          callout: {
            type: 'warning',
            title: 'Never Use Arrow Functions for Methods That Need this!',
            text: 'Arrow functions do NOT have their own this — they inherit this lexically from the outer file/window scope! Writing introduce: () => this.name inside an object literal yields undefined instead of "Alice".',
          },
        },
        {
          slideRef: 'Slide 10',
          heading: '5. Iterating Over Objects: for...in & Object.keys / values / entries',
          body: 'Plain objects are not directly iterable with `for...of`, so JavaScript provides `for...in` plus three static helpers that convert an object’s own properties into real arrays.',
          code: `const person = { name: "Alice", age: 25, city: "Riyadh" };

// 1. for...in loop over keys:
for (let key in person) {
  console.log(\`\${key}: \${person[key]}\`);
}

// 2. Object static array helpers:
Object.keys(person);    // ["name", "age", "city"]
Object.values(person);  // ["Alice", 25, "Riyadh"]
Object.entries(person); // [["name", "Alice"], ["age", 25], ["city", "Riyadh"]]

Object.entries(person).forEach(([key, value]) => {
  console.log(\`\${key} = \${value}\`);
});`,
        },
        {
          slideRef: 'Slide 12',
          heading: '6. Object Destructuring (Extract, Rename & Defaults)',
          body: '**Object destructuring** extracts properties **by matching key name** *(order does not matter!)*, with clean syntax for variable renaming and fallback default values.',
          code: `const student = { name: "Alice", age: 21, major: "Software Engineering", gpa: 3.8 };

// 1. Extract matching property names directly:
const { name, gpa } = student;             // "Alice", 3.8

// 2. Rename local variables with sourceKey: newVarName
const { name: studentName, gpa: grade } = student; // studentName = "Alice"

// 3. Provide default value when property is undefined:
const { country = "Saudi Arabia" } = student;      // "Saudi Arabia"`,
        },
        {
          slideRef: 'Slide 13',
          heading: '7. Object Spread (...) & Immutable Merging',
          body: 'Spreading objects (`{ ...obj1, ...obj2 }`) creates a **shallow clone** or merges configurations cleanly — where **later keys overwrite earlier keys** of the same name.',
          code: `const defaults = { theme: "light", lang: "en", fontSize: 14 };
const userPrefs = { theme: "dark", fontSize: 18 };

// Later properties win on collision:
const settings = { ...defaults, ...userPrefs };
// { theme: "dark", lang: "en", fontSize: 18 }

// Shallow copy + add/override property immutably (same idea as Object.assign({}, ...)):
const updated = { ...defaults, lang: "ar", notifications: true };`,
        },
        {
          slideRef: 'Slide 14',
          heading: '8. Destructuring in Function Parameters',
          body: 'Unpacking object properties directly in a function’s parameter list eliminates repetitive `person.` prefixes and pairs naturally with **default parameter values** *(the exact pattern used for React `props`!)*.',
          code: `function greet({ name, age }) {
  console.log(\`Hello \${name}, age \${age}\`);
}
greet({ name: "Alice", age: 21, major: "SWE" }); // "Hello Alice, age 21"

// Named options object with sensible defaults:
function createUser({ name, role = "student", active = true }) {
  return { name, role, active };
}
console.log(createUser({ name: "Bob" }));
// { name: "Bob", role: "student", active: true }`,
        },
        {
          slideRef: 'Slide 16',
          heading: '9. ES6 Map — A Dedicated Key-Value Store',
          body: 'Unlike plain `{}` objects *(which coerce every key to a `String` or `Symbol`)*, an ES6 **`Map`** accepts **any data type as a key**, preserves **insertion order**, and tracks entry count instantly via `.size`.',
          code: `const map = new Map();

map.set("name", "Alice"); // String key
map.set(1, "one");        // Number key (NOT coerced to "1"!)
map.set(true, "yes");     // Boolean key

console.log(map.get("name"), map.get(1)); // "Alice", "one"
console.log(map.has("name"));             // true
console.log(map.size);                    // 3  (property, NOT a method!)
map.delete(1);
console.log(map.size);                    // 2`,
          table: {
            columns: ['Feature', 'Plain Object {}', 'ES6 Map'],
            rows: [
              ['Allowed key types', 'Strings & Symbols only', 'ANY type (primitives, objects, functions)'],
              ['Key order', 'Integer-like keys reordered first', 'Strict insertion order guaranteed'],
              ['Entry count', 'Manual: Object.keys(obj).length', 'Built-in map.size property'],
              ['Iteration', 'Indirect via Object.entries()', 'Directly iterable via for...of'],
              ['Frequent add/remove', 'General-purpose', 'Optimized hash table'],
            ],
          },
        },
        {
          slideRef: 'Slide 17',
          heading: '10. Map Initialization, Iteration & Object Conversion',
          body: 'Initialize a `Map` upfront with an array of `[key, value]` pairs, iterate directly with `for...of` destructuring, and convert to a plain object via `Object.fromEntries(map)`.',
          code: `const grades = new Map([
  ["Alice", 92],
  ["Bob", 85],
  ["Charlie", 78],
]);

// 1. Direct for...of destructuring (cleanest!)
for (const [name, grade] of grades) {
  console.log(\`\${name}: \${grade}\`);
}

// 2. map.forEach((value, key) => ...) — Note: value comes FIRST, key SECOND!
grades.forEach((value, key) => console.log(\`\${key} => \${value}\`));

// 3. Extract keys/values arrays or convert to plain Object:
const names = [...grades.keys()];          // ["Alice", "Bob", "Charlie"]
const plainObj = Object.fromEntries(grades); // { Alice: 92, Bob: 85, Charlie: 78 }`,
        },
        {
          slideRef: 'Slides 18–19',
          heading: '11. Map Word Counter & Reference Equality on Object Keys',
          body: '`Map` shines at **word-frequency counting** and attaching metadata to **object references** — where lookup uses **reference identity (`===`)**, not structural similarity!',
          code: `// 1. Word Frequency Counter (Slide 18)
function countWords(text) {
  const wordMap = new Map();
  for (const word of text.toLowerCase().split(/\\s+/)) {
    wordMap.set(word, (wordMap.get(word) || 0) + 1);
  }
  return wordMap;
}

// 2. Objects as Map Keys (Slide 19)
const sessions = new Map();
const user1 = { id: 1, name: "Alice" };
sessions.set(user1, { role: "admin", lastLogin: "2026-02-15" });

console.log(sessions.get(user1));                   // { role: "admin", ... }
console.log(sessions.get({ id: 1, name: "Alice" })); // undefined! (Different reference in memory!)`,
          callout: {
            type: 'warning',
            title: 'Exam Trap: Map Object Keys Use Reference Equality!',
            text: 'Two separate object literals { id: 1 } and { id: 1 } live at different memory addresses, so map.get({ id: 1, name: "Alice" }) returns undefined! You must pass the exact same user1 reference.',
          },
        },
        {
          slideRef: 'Slides 21–22',
          heading: '12. JSON Serialization: JSON.stringify() & JSON.parse()',
          body: '**JSON (JavaScript Object Notation)** is the universal text format for REST APIs and `localStorage`. Convert in-memory JS objects to strings with `JSON.stringify()` and parse JSON text back with `JSON.parse()`.',
          code: `const data = {
  university: "Example University",
  departments: [
    { name: "Software Engineering", students: 200 },
    { name: "Computer Science", students: 350 },
  ],
};

// Compact JSON string for network/storage:
const jsonStr = JSON.stringify(data);

// Pretty-printed JSON with 2-space indentation (Slide 22):
console.log(JSON.stringify(data, null, 2));

// Reconstruct a real JS Object from JSON text:
const restored = JSON.parse(jsonStr);
console.log(restored.departments[0].name); // "Software Engineering"`,
          bullets: [
            '**Strict JSON syntax rules:** All property keys **MUST** be wrapped in **double quotes** (`"name"`), and **comments, functions, and `undefined` properties are forbidden/omitted**.',
          ],
        },
        {
          slideRef: 'Slides 24–25',
          heading: '13. Nested Objects & Optional Chaining (?.)',
          body: 'Real-world payloads nest objects inside arrays and objects. **Optional chaining (`?.`)** safely short-circuits to `undefined` whenever an intermediate link is `null` or `undefined`, preventing fatal `TypeError` crashes.',
          code: `const user = {
  name: "Alice",
  address: { city: "Riyadh" },
};

// Risky! Throws TypeError: Cannot read properties of undefined (reading 'avatar')
// console.log(user.profile.avatar);

// Safe with Optional Chaining (?.):
console.log(user.profile?.avatar);         // undefined (no crash!)
console.log(user.address?.city);           // "Riyadh"

const config = {};
console.log(config?.theme?.colors?.primary); // undefined (multi-level safe!)
console.log(user.greet?.());                 // undefined (safe optional method call!)`,
        },
        {
          slideRef: 'Slides 27–28',
          heading: '14. Case Studies: Student Registry Object & Map Shopping Cart',
          body: 'Combining object methods (`this` + array `.find()`) and `Map` entries solves stateful domain models cleanly.',
          code: `// 1. Student Registry with Object Methods (Slide 27)
const registry = {
  students: [],
  addStudent(name, id) {
    this.students.push({ name, id, courses: [] });
  },
  enroll(studentId, course) {
    const s = this.students.find((st) => st.id === studentId);
    if (s) s.courses.push(course);
  },
  getStudentInfo(studentId) {
    const s = this.students.find((st) => st.id === studentId);
    return s ? \`\${s.name} (\${s.id}): \${s.courses.join(", ") || "No courses"}\` : "Not found";
  },
};

// 2. Shopping Cart with Map (Slide 28)
const cart = new Map();
function addItem(name, price, qty = 1) {
  if (cart.has(name)) cart.get(name).qty += qty;
  else cart.set(name, { price, qty });
}
function getTotal() {
  let total = 0;
  for (const [, { price, qty }] of cart) total += price * qty;
  return total;
}`,
        },
      ],
      summary: [
        'Use dot notation (`obj.key`) for static identifier keys and bracket notation (`obj[variable]`) for dynamic keys or keys with spaces.',
        'Define object methods that reference `this` using ES6 method shorthand `method() { ... }`, NOT arrow functions.',
        'Iterate objects with `for...in` or `Object.keys()` / `Object.values()` / `Object.entries()`, and unpack/merge via destructuring and `{ ...a, ...b }`.',
        'ES6 `Map` supports ANY key type (compared by reference for objects), preserves insertion order, and exposes `.set()`, `.get()`, `.has()`, `.delete()`, and `.size`.',
        '`JSON.stringify(obj, null, 2)` serializes objects to double-quoted JSON strings (omitting functions/`undefined`); `JSON.parse()` reconstructs them.',
        'Optional chaining (`obj?.nested?.prop` and `obj.method?.()`) safely returns `undefined` instead of throwing a `TypeError`.',
      ],
      quiz: [
        {
          id: 'jl4-q1',
          question: 'Given `const prop = "major"; const s = { name: "Ali", major: "SWE" };`, what do `s.prop` and `s[prop]` evaluate to?',
          options: [
            '`"SWE"` and `"SWE"`',
            '`undefined` and `"SWE"`',
            '`"SWE"` and `undefined`',
            '`SyntaxError` and `"SWE"`',
          ],
          answerIndex: 1,
          explanation: '`s.prop` looks for a literal property named `"prop"` (`undefined`), whereas `s[prop]` evaluates `prop` to `"major"` and returns `"SWE"`.',
        },
        {
          id: 'jl4-q2',
          question: 'Why does `const m = new Map(); m.set({ id: 1 }, "Admin"); console.log(m.get({ id: 1 }));` log `undefined`?',
          options: [
            '`Map` keys cannot be objects, only strings',
            'Map compares object keys by reference, not by content',
            '`m.get()` only works with string or number keys',
            '`Map` needs `JSON.stringify()` on object keys',
          ],
          answerIndex: 1,
          explanation: 'Two distinct `{ id: 1 }` object literals have different memory references (`{} !== {}`), so `m.get({ id: 1 })` misses unless you store and reuse the exact key variable.',
        },
        {
          id: 'jl4-q3',
          question: 'What is the result of `const merged = { theme: "light", size: 14, ...{ theme: "dark" } };`?',
          options: [
            '`{ theme: "light", size: 14 }`',
            '`{ theme: "dark", size: 14 }`',
            '`{ theme: ["light", "dark"], size: 14 }`',
            '`SyntaxError`',
          ],
          answerIndex: 1,
          explanation: 'In object spread literals, properties defined later overwrite earlier properties with the same key (`theme: "dark"` wins).',
        },
        {
          id: 'jl4-q4',
          question: 'Which statement about `JSON.stringify()` and `?.` is TRUE?',
          options: [
            '`JSON.stringify()` keeps JavaScript methods and comments inside the resulting JSON string',
            'JSON allows single-quoted keys and unquoted string values, just like JavaScript objects',
            '`user?.profile?.avatar` gives `undefined` instead of throwing if `profile` is missing',
            '`map.size()` is a method call that needs parentheses, just like `array.length()` does',
          ],
          answerIndex: 2,
          explanation: 'Optional chaining (`?.`) short-circuits cleanly to `undefined`; JSON requires double-quoted keys and strips functions/comments, and `map.size` is a property.',
        },
        {
          id: 'jl4-q5',
          question: 'What does Object.entries({ a: 1, b: 2 }) return?',
          options: [
            '{ a: ["a", 1], b: ["b", 2] }',
            '[["a", 1], ["b", 2]]',
            '["a", 1, "b", 2]',
            '[["a", "b"], [1, 2]]',
          ],
          answerIndex: 1,
          explanation:
            'Object.entries returns an array of [key, value] pairs. Object.keys returns only the keys, and Object.values returns only the values.',
        },
      ],
    },

    // =========================================================================
    // LECTURE 5 — THE DOM & QUERY SELECTING (31 Slides)
    // =========================================================================
    {
      id: 'js-l5',
      totalSlides: 31,
      labId: 'lab-js-l5',
      number: 'Lecture 5',
      title: 'The DOM & Query Selecting',
      subtitle:
        'DOM tree & node types, getElementById vs querySelectorAll, live HTMLCollection vs static NodeList, XSS-safe textContent, attributes, camelCase style, classList, createElement, and DOM traversal',
      sections: [
        {
          slideRef: 'Slides 4–6',
          heading: '1. What is the DOM? HTML-to-Tree & the 4 Node Types',
          body: 'The **DOM (Document Object Model)** is the browser’s *live, in-memory tree representation* of an HTML page — **not** the raw HTML file text. JavaScript enters the tree through the global `document` object to read, style, add, or delete elements dynamically.',
          code: `// HTML Hierarchy -> Live DOM Tree Relationships:
// document (Document Node — root entry point)
//  └── <html> (Element Node)
//       ├── <head> -> <title> -> "My Page" (Text Node)
//       └── <body> (Parent of <h1>, <p>, <ul>)
//            ├── <h1 id="title"> -> "Hello"      (h1 & p are Siblings!)
//            ├── <p class="info"> -> "Welcome!"  (id & class are Attribute Nodes)
//            └── <ul> -> <li>"Item 1"</li>, <li>"Item 2"</li>`,
          bullets: [
            '**Document Node:** `document` — root object providing every lookup and creation API.',
            '**Element Nodes:** HTML tags (`<h1>`, `<p>`, `<div>`, `<ul>`) forming tree branches.',
            '**Text Nodes:** Actual character strings (`"Hello World"`) living as leaf children inside elements.',
            '**Attribute Nodes:** Metadata attached to elements (`id="title"`, `class="info"`, `src="..."`).',
          ],
        },
        {
          slideRef: 'Slide 8',
          heading: '2. Fast Single Lookup: document.getElementById()',
          body: '`document.getElementById("idName")` locates **one unique element** by its `id` attribute *(passed WITHOUT a leading `#`!)*, returning the `Element` object or `null` if absent.',
          code: `<!-- HTML: <h1 id="main-title">Hello World</h1> -->
const title = document.getElementById("main-title"); // NO '#' prefix here!
console.log(title.textContent); // "Hello World"

title.textContent = "Hello JavaScript!"; // Live browser heading updates immediately`,
          bullets: [
            'Exam Trap: Pass `"main-title"` to `getElementById("main-title")`, **NOT** `"#main-title"` (`#` belongs only in CSS selectors like `querySelector("#main-title")`)!',
          ],
        },
        {
          slideRef: 'Slide 9',
          heading: '3. Legacy Live Collections: getElementsByClassName & TagName',
          body: '`getElementsByClassName(name)` and `getElementsByTagName(tag)` return an array-like **live `HTMLCollection`** that automatically reflects future DOM insertions/removals — but **lacks `.forEach()` and `.map()`**!',
          code: `const infos = document.getElementsByClassName("info"); // Live HTMLCollection
console.log(infos.length, infos[0]);

// Iterate directly with for...of:
for (const elem of infos) {
  elem.style.color = "blue";
}

// Or convert to a real Array first if you want .forEach() / .map():
const paragraphs = Array.from(document.getElementsByTagName("p"));
paragraphs.forEach((p) => (p.style.fontSize = "18px"));`,
        },
        {
          slideRef: 'Slides 10–11',
          heading: '4. Modern CSS Selection: querySelector() & querySelectorAll()',
          body: '`querySelector(css)` returns the **first** element matching *any valid CSS selector* (or `null`), while `querySelectorAll(css)` returns **all** matches as a **static `NodeList`** that supports `.forEach()` out of the box!',
          code: `// 1. querySelector() — First match for ANY CSS selector
const app = document.querySelector("#app");                 // ID (#)
const title = document.querySelector(".title");             // Class (.)
const highlight = document.querySelector("p.highlight");    // Compound
const firstItem = document.querySelector("div > p:first-child");

// 2. querySelectorAll() — Static NodeList (supports .forEach directly!)
const allText = document.querySelectorAll(".text");
allText.forEach((elem, index) => {
  console.log(\`Element \${index}: \${elem.textContent}\`);
});

// Spread into a real Array when you need .map() or .filter():
const labels = [...document.querySelectorAll("ul > li")].map((li) => li.textContent);`,
        },
        {
          slideRef: 'Slide 12',
          heading: '5. DOM Selection Methods & Collection Comparison Table',
          body: 'Understanding the exact return type — especially **live `HTMLCollection`** vs. **static `NodeList`** — is a classic exam question.',
          table: {
            columns: ['Method', 'Selector Syntax', 'Return Type', 'Direct .forEach()?', 'Live or Static?'],
            rows: [
              ['getElementById("myId")', 'Plain ID name (no #)', 'Element or null', 'N/A (single)', 'N/A'],
              ['getElementsByClassName("c")', 'Class name (no .)', 'HTMLCollection', 'No (use Array.from)', 'LIVE (auto-updates!)'],
              ['getElementsByTagName("p")', 'Tag name', 'HTMLCollection', 'No (use Array.from)', 'LIVE (auto-updates!)'],
              ['querySelector(".c > p")', 'Any CSS selector', 'First Element or null', 'N/A (single)', 'N/A'],
              ['querySelectorAll("ul > li")', 'Any CSS selector', 'NodeList', 'Yes (✓ built-in!)', 'STATIC snapshot'],
            ],
          },
          callout: {
            type: 'insight',
            title: 'Live HTMLCollection vs. Static NodeList',
            text: 'If you query 3 <li> items with getElementsByTagName("li") and then append a 4th <li>, collection.length automatically becomes 4! With querySelectorAll("li"), nodeList.length stays 3 because it captured a snapshot at query time.',
          },
        },
        {
          slideRef: 'Slide 14',
          heading: '6. Content Properties: innerHTML vs. innerText vs. textContent',
          body: 'Three DOM properties read or replace an element’s contents — differing critically in **HTML parsing**, **CSS visibility awareness**, and **XSS security**.',
          code: `// Given: <p id="demo">Hello <strong>World</strong><span style="display:none">!</span></p>
const el = document.querySelector("#demo");

console.log(el.innerHTML);   // "Hello <strong>World</strong><span style=\"display:none\">!</span>"
console.log(el.innerText);   // "Hello World"  (respects CSS; skips hidden elements)
console.log(el.textContent); // "Hello World!" (all raw text; fast, ignores CSS)

// Writing content:
el.innerHTML = "Hello <em>JavaScript</em>!";   // Parses & renders <em> tag
el.textContent = "Hello <em>JavaScript</em>!"; // Escapes literally as safe plain text`,
          callout: {
            type: 'warning',
            title: 'Security Rule: NEVER Pass Untrusted User Input to innerHTML!',
            text: 'If a user types <img src=x onerror="stealCookies()"> and you assign it to innerHTML, the browser executes the attacker’s JavaScript (Cross-Site Scripting / XSS)! Always use textContent for user-supplied strings.',
          },
        },
        {
          slideRef: 'Slide 15',
          heading: '7. Reading, Updating & Removing HTML Attributes',
          body: 'Manipulate attributes (`src`, `href`, `alt`, `value`, `disabled`) either through generic attribute methods or convenient direct DOM element properties.',
          code: `const img = document.querySelector("#photo");
console.log(img.getAttribute("src")); // Exact HTML attribute text, e.g. "old.jpg"
console.log(img.src);                 // Resolved absolute URL, e.g. "http://localhost/old.jpg"

img.setAttribute("src", "new.jpg");
img.alt = "Updated campus photo";     // Direct property shorthand
img.removeAttribute("width");         // Deletes attribute completely

const nameInput = document.querySelector("#nameInput");
console.log(nameInput.value);         // Reads current live input box text
nameInput.value = "Bob";              // Programmatically updates input box`,
        },
        {
          slideRef: 'Slide 17',
          heading: '8. Inline Styling via element.style (camelCase Rule)',
          body: 'Every element’s `.style` object edits its inline `style="..."` attribute. Multi-word CSS properties **replace hyphens with `camelCase`** *(because `-` is subtraction in JS!)*.',
          code: `const title = document.querySelector("#title");

title.style.color = "blue";
title.style.fontSize = "36px";         // CSS: font-size
title.style.textAlign = "center";      // CSS: text-align
title.style.backgroundColor = "#f0f0f0"; // CSS: background-color
title.style.borderRadius = "8px";      // CSS: border-radius

// Clear an inline style override so stylesheet rules take back over:
title.style.color = "";`,
        },
        {
          slideRef: 'Slide 18',
          heading: '9. Managing CSS Classes Cleanly with classList',
          body: 'Rather than hardcoding dozens of `.style` properties in JS, define reusable visual states in CSS and flip them via **`element.classList`**.',
          code: `const text = document.querySelector("#text");

console.log(text.classList.contains("bold")); // false
text.classList.add("bold", "featured");       // Adds one or multiple classes
text.classList.remove("highlight");           // Removes class
text.classList.toggle("hidden");              // Adds if missing; removes if present!`,
          callout: {
            type: 'tip',
            title: 'Why classList.toggle() Beats Inline Styles',
            text: 'Dark mode switches, active tabs, collapsed accordions, and completed todo items become a single clean call: document.body.classList.toggle("dark-mode")!',
          },
        },
        {
          slideRef: 'Slides 20–21',
          heading: '10. Creating & Inserting Elements Dynamically',
          body: 'Build new DOM nodes safely in memory with `document.createElement(tag)`, populate their `textContent` and classes, and mount them at the exact target position.',
          code: `// 4-Step Element Creation Workflow:
const newItem = document.createElement("li"); // 1. Create detached <li>
newItem.textContent = "Item 3";               // 2. Set safe text
newItem.classList.add("new-item");            // 3. Configure classes/attrs
document.querySelector("#list").appendChild(newItem); // 4. Mount into DOM!

// Modern Placement Methods (Slide 21):
const parent = document.querySelector("#container");
const ref = document.querySelector("#reference");

parent.append(newItem, " — trailing text"); // Inside parent, at the END (accepts strings & multiple nodes!)
parent.prepend(newItem);                    // Inside parent, at the BEGINNING
ref.before(newItem);                        // Sibling right BEFORE ref
ref.after(newItem);                         // Sibling right AFTER ref

// Positional HTML insertion (beforebegin | afterbegin | beforeend | afterend):
ref.insertAdjacentHTML("beforebegin", "<p>Above ref</p>");`,
        },
        {
          slideRef: 'Slide 22',
          heading: '11. Removing Elements & Clearing Containers',
          body: 'Modern DOM nodes can delete themselves directly with `.remove()`, replacing verbose legacy parent-based removal.',
          code: `// 1. Modern direct removal (recommended):
const item2 = document.querySelector("#item2");
item2.remove();

// 2. Legacy parent removal (still seen in older codebases):
const list = document.querySelector("#list");
const item3 = document.querySelector("#item3");
list.removeChild(item3);

// 3. Clear ALL children inside a container:
list.innerHTML = ""; // (or list.replaceChildren())`,
        },
        {
          slideRef: 'Slide 24',
          heading: '12. Navigating / Traversing the DOM Tree',
          body: 'Given one selected element, **traversal properties** walk upward to ancestors, sideways to siblings, or downward to child elements — preferring **`Element`-specific properties** so whitespace text nodes don’t trip you up!',
          code: `const item = document.querySelector("#item2");

// Upward:
item.parentElement;          // Enclosing <ul> element (parentNode also works)

// Sideways (Element-only — skips whitespace newlines!):
item.previousElementSibling; // Previous <li> (or null)
item.nextElementSibling;     // Next <li> (or null)

// Downward from parent <ul>:
const list = document.querySelector("#list");
list.children;               // HTMLCollection of child Elements
list.firstElementChild;      // First <li>
list.lastElementChild;       // Last <li>
list.childElementCount;      // Number of child elements`,
          bullets: [
            '**Why `nextElementSibling` over `nextSibling`?** `nextSibling` and `firstChild` often return invisible `"\\n  "` indentation `Text` nodes between tags, whereas `nextElementSibling` and `firstElementChild` always land on real HTML elements!',
          ],
        },
        {
          slideRef: 'Slides 26–27',
          heading: '13. Applied DOM Widgets: Dynamic Todo List & Style Changer',
          body: 'Combining input reading, `.trim()` validation, `createElement()`, and `.style` resets powers interactive client-side widgets.',
          code: `// Dynamic Todo List (Slide 26):
const input = document.querySelector("#todoInput");
const list = document.querySelector("#todoList");

document.querySelector("#addBtn").addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") return; // Ignore blank submissions
  const li = document.createElement("li");
  li.textContent = text;
  list.appendChild(li);
  input.value = "";        // Clear input box for next entry
});

// Style Changer Reset Pattern (Slide 27):
const heading = document.querySelector("#title");
document.querySelector("#colorBtn").addEventListener("click", () => (heading.style.color = "crimson"));
document.querySelector("#sizeBtn").addEventListener("click", () => (heading.style.fontSize = "48px"));
document.querySelector("#resetBtn").addEventListener("click", () => {
  heading.style.color = "";
  heading.style.fontSize = "";
});`,
        },
        {
          slideRef: 'Slide 28',
          heading: '14. Building an HTML Table Dynamically from Data Objects',
          body: 'Data arrays fetched from an API can be rendered into structured `<table>` rows using `createElement("table")`, `table.insertRow()`, and `row.insertCell()`.',
          code: `const students = [
  { name: "Alice", id: "S001", gpa: 3.8 },
  { name: "Bob",   id: "S002", gpa: 3.2 },
  { name: "Carol", id: "S003", gpa: 3.9 },
];

const table = document.createElement("table");
const headerRow = table.insertRow();
["Name", "ID", "GPA"].forEach((label) => {
  const th = document.createElement("th");
  th.textContent = label;
  headerRow.appendChild(th);
});

students.forEach((s) => {
  const row = table.insertRow();
  [s.name, s.id, s.gpa].forEach((val) => {
    const td = row.insertCell();
    td.textContent = val;
  });
});

document.body.appendChild(table);`,
        },
      ],
      summary: [
        'The DOM is the browser’s live object tree (`Document`, `Element`, `Text`, and `Attribute` nodes) rooted at `document`.',
        '`getElementById("id")` and `querySelector(css)` return one element; `getElementsByClassName` returns a **live** `HTMLCollection`, whereas `querySelectorAll` returns a **static** `NodeList` with `.forEach()`.',
        'Use `textContent` instead of `innerHTML` whenever inserting user text to prevent Cross-Site Scripting (XSS) attacks.',
        'Inline `.style` properties use `camelCase` (`backgroundColor`, `fontSize`), while `classList.add/remove/toggle/contains` cleanly manages CSS classes.',
        'Create elements with `document.createElement()`, insert with `append()`/`prepend()`/`before()`/`after()`, and delete with `element.remove()`.',
        'Traverse element relationships cleanly via `parentElement`, `children`, `firstElementChild`, and `nextElementSibling`.',
      ],
      quiz: [
        {
          id: 'jl5-q1',
          question: 'What is the key difference between `document.getElementsByClassName("card")` and `document.querySelectorAll(".card")`?',
          options: [
            '`getElementsByClassName` returns a static `NodeList`; `querySelectorAll` returns a live `HTMLCollection`',
            '`getElementsByClassName` returns a live `HTMLCollection`; `querySelectorAll` a static `NodeList`',
            'Both return regular JavaScript Arrays with `.map()` and `.filter()`',
            '`querySelectorAll` only accepts tag names, not CSS classes',
          ],
          answerIndex: 1,
          explanation: '`getElementsByClassName` / `getElementsByTagName` return live `HTMLCollection`s that auto-update as the DOM mutates, whereas `querySelectorAll` returns a static `NodeList` snapshot with built-in `.forEach()`.',
        },
        {
          id: 'jl5-q2',
          question: 'Why must you use `element.textContent = userComment` instead of `element.innerHTML = userComment`?',
          options: [
            '`innerHTML` cannot update the contents of `<p>` or `<li>` elements, only `<div>` elements',
            '`textContent` automatically converts user comments into JSON before displaying them',
            '`innerHTML` parses HTML markup, allowing malicious user input to execute Cross-Site Scripting (XSS) attacks',
            '`textContent` applies the browser\'s default bold font styling to make comments readable',
          ],
          answerIndex: 2,
          explanation: 'Assigning untrusted strings to `innerHTML` lets injected `<img onerror=...>` or `<script>` payloads execute in victims’ browsers.',
        },
        {
          id: 'jl5-q3',
          question: 'Which JavaScript line validly sets the CSS `background-color` of `box` inline?',
          options: [
            '`box.style.background-color = "coral";`',
            '`box.style.backgroundColor = "coral";`',
            '`box.classList.backgroundColor("coral");`',
            '`box.setStyle("background-color", "coral");`',
          ],
          answerIndex: 1,
          explanation: 'Multi-word CSS property names on `element.style` convert hyphen-case (`background-color`) into `camelCase` (`backgroundColor`).',
        },
        {
          id: 'jl5-q4',
          question: 'Which modern DOM call inserts `newBanner` immediately ABOVE `refSection` as its sibling (not inside it)?',
          options: [
            '`refSection.prepend(newBanner)`',
            '`refSection.before(newBanner)`',
            '`refSection.appendChild(newBanner)`',
            '`refSection.after(newBanner)`',
          ],
          answerIndex: 1,
          explanation: '`refSection.before(node)` inserts `node` as the preceding sibling outside `refSection`, whereas `prepend()` inserts inside `refSection` as its first child.',
        },
        {
          id: 'jl5-q5',
          question: 'Which line adds the CSS class "active" to an element without removing its other classes?',
          options: [
            'el.style.class = "active";',
            'el.classList.add("active");',
            'el.class.push("active");',
            'el.className = "active";',
          ],
          answerIndex: 1,
          explanation:
            'classList.add() appends one class and keeps the existing ones (remove() and toggle() work the same way). Assigning className overwrites the whole class attribute.',
        },
      ],
    },

    // =========================================================================
    // LECTURE 6 — EVENT HANDLING & THE EVENT OBJECT (37 Slides)
    // =========================================================================
    {
      id: 'js-l6',
      totalSlides: 37,
      labId: 'lab-js-l6',
      number: 'Lecture 6',
      title: 'Event Handling & the Event Object',
      subtitle:
        'addEventListener, Event object e, target vs currentTarget, mouse & keyboard events (key vs code), form submit/input/change, bubbling, stopPropagation vs preventDefault, event delegation, and DOMContentLoaded',
      sections: [
        {
          slideRef: 'Slides 4–5',
          heading: '1. Event-Driven Programming & Browser Event Categories',
          body: 'An **event** is a browser signal announcing that something happened *(a user click, keystroke, form submission, or finished page load)*. JavaScript reacts via **event handlers** in a four-stage loop: **User Action → Event Fires → Handler Runs → Page Updates**.',
          table: {
            columns: ['Category', 'Common Events', 'When It Fires'],
            rows: [
              ['Mouse', 'click, dblclick, mouseenter, mouseleave, mousemove', 'Single/double click, pointer enters/leaves, or moves inside element'],
              ['Keyboard', 'keydown, keyup', 'Physical key pressed down (repeats if held) or released'],
              ['Form', 'submit, input, change', 'Form submitted, value edited per keystroke, or committed on blur/toggle'],
              ['Focus', 'focus, blur', 'Input/control gains focus or loses focus (does NOT bubble!)'],
              ['Window / Doc', 'DOMContentLoaded, load, scroll, resize', 'DOM parsed, all assets loaded, viewport scrolled or resized'],
            ],
          },
        },
        {
          slideRef: 'Slides 7–8',
          heading: '2. Three Ways to Handle Events & Why addEventListener() Wins',
          body: 'While legacy HTML attributes and DOM `.onclick` properties exist, **`element.addEventListener(event, handler, options)`** is the modern standard because it supports **multiple independent listeners** and clean removal.',
          code: `const btn = document.querySelector("#myBtn");

// 1. Inline HTML: <button onclick="alert('Clicked!')"> (AVOID — mixes HTML & JS)
// 2. DOM property: btn.onclick = fn; (LIMITED — assigning a 2nd handler overwrites the 1st!)

// 3. addEventListener() — Best Practice! Supports MULTIPLE handlers on one element:
function handleClick() {
  console.log("Named handler fired!");
}
btn.addEventListener("click", handleClick);
btn.addEventListener("click", () => console.log("Second handler ALSO fires!"));

// Removing a listener REQUIRES passing the exact same function reference:
btn.removeEventListener("click", handleClick);`,
          callout: {
            type: 'warning',
            title: 'Exam Trap: Anonymous Arrow Functions Cannot Be Removed!',
            text: 'Calling btn.removeEventListener("click", () => ...) does NOTHING because two separate () => ... literals are different function objects in memory! Store the handler in a named function/const if you ever need removeEventListener().',
          },
        },
        {
          slideRef: 'Slide 9',
          heading: '3. Stateful Click Events: Interactive Counter (+1, -1, Reset)',
          body: 'Interactive UIs keep state in JavaScript variables (`let count = 0`) and synchronize the DOM (`display.textContent`) inside click listeners.',
          code: `let count = 0;
const display = document.querySelector("#counter");

document.querySelector("#incBtn").addEventListener("click", () => {
  count++;
  display.textContent = \`Count: \${count}\`;
});
document.querySelector("#decBtn").addEventListener("click", () => {
  count--;
  display.textContent = \`Count: \${count}\`;
});
document.querySelector("#resetBtn").addEventListener("click", () => {
  count = 0;
  display.textContent = \`Count: \${count}\`;
});`,
        },
        {
          slideRef: 'Slides 11–12',
          heading: '4. The Event Object (e / event) & Essential Properties',
          body: 'Whenever an event fires, the browser automatically constructs an **Event object** and passes it as the **first argument** (`e`, `evt`, or `event`) to your listener callback.',
          code: `document.querySelector("#btn").addEventListener("click", (e) => {
  console.log(e.type);      // "click"
  console.log(e.target);    // Exact DOM element clicked
  console.log(e.timeStamp); // Milliseconds since page load
});`,
          table: {
            columns: ['Group', 'Property', 'Description & Example Value'],
            rows: [
              ['All Events', 'e.type', 'Event name string ("click", "keydown", "submit")'],
              ['All Events', 'e.target / e.currentTarget', 'Deepest element triggered vs. element owning the listener'],
              ['All Events', 'e.timeStamp', 'High-resolution timestamp in ms (e.g. 1523.45)'],
              ['Mouse', 'e.clientX / e.clientY', 'Pointer coordinates relative to visible browser viewport'],
              ['Mouse', 'e.pageX / e.pageY', 'Pointer coordinates relative to full scrolled document'],
              ['Mouse', 'e.offsetX / e.offsetY', 'Pointer coordinates relative to target element’s top-left corner'],
              ['Mouse', 'e.button', 'Mouse button pressed (0 = left, 1 = middle, 2 = right)'],
              ['Keyboard', 'e.key / e.code', 'Typed character ("a", "Enter") vs. physical key ("KeyA")'],
              ['Keyboard', 'e.ctrlKey / e.shiftKey / e.altKey', 'Booleans indicating whether modifier keys were held'],
            ],
          },
        },
        {
          slideRef: 'Slide 13',
          heading: '5. event.target vs. event.currentTarget',
          body: 'When clicking a nested child element inside a parent container that holds the listener, **`e.target`** and **`e.currentTarget`** point to two different nodes!',
          code: `// HTML: <div id="parent"><button id="child">Click Me</button></div>
const parent = document.querySelector("#parent");

parent.addEventListener("click", (e) => {
  console.log("target:", e.target.id);               // "child"  (what was ACTUALLY clicked)
  console.log("currentTarget:", e.currentTarget.id); // "parent" (where addEventListener lives)
});`,
          callout: {
            type: 'insight',
            title: 'Memorize This Distinction for the Exam',
            text: 'e.target = the actual innermost element that originated the event. e.currentTarget = the element to which the currently executing addEventListener handler is attached.',
          },
        },
        {
          slideRef: 'Slide 15',
          heading: '6. Mouse Events & Coordinate Tracking',
          body: 'Combine `mouseenter`, `mouseleave`, `dblclick`, and `mousemove` to build hover states, tooltips, coordinate trackers, and drawing canvases.',
          code: `const box = document.querySelector("#box");
const coords = document.querySelector("#coords");

box.addEventListener("mouseenter", () => {
  box.style.background = "coral";
  box.textContent = "Inside!";
});
box.addEventListener("mouseleave", () => {
  box.style.background = "lightblue";
  box.textContent = "Hover me!";
});
box.addEventListener("mousemove", (e) => {
  coords.textContent = \`X: \${e.offsetX}, Y: \${e.offsetY}\`;
});`,
        },
        {
          slideRef: 'Slides 17–18',
          heading: '7. Keyboard Events (keydown, keyup) & e.key vs. e.code',
          body: '`keydown` fires when a key goes down; inspect **`e.key`** for the *character meaning* (affected by `Shift` and keyboard layout) or **`e.code`** for the *physical hardware key position*.',
          code: `const input = document.querySelector("#searchBox");

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    console.log("Searching for:", input.value);
  }
  // Custom Ctrl+K shortcut to clear search box:
  if (e.ctrlKey && e.key === "k") {
    e.preventDefault(); // Block browser's built-in Ctrl+K address bar shortcut!
    input.value = "";
  }
});`,
          table: {
            columns: ['Key Pressed', 'e.key (Character Typed)', 'e.code (Physical Key)', 'Key Note'],
            rows: [
              ['a', '"a"', '"KeyA"', 'Lowercase character'],
              ['Shift + a', '"A"', '"KeyA"', 'e.key changes case; e.code stays "KeyA"!'],
              ['1 (top row)', '"1"', '"Digit1"', 'Distinguishes top row from Numpad1'],
              ['Spacebar', '" "', '"Space"', 'e.key is a literal space string'],
              ['Enter / ArrowRight', '"Enter" / "ArrowRight"', '"Enter" / "ArrowRight"', 'Identical for navigation/action keys'],
            ],
          },
        },
        {
          slideRef: 'Slide 20',
          heading: '8. Form submit Events & Preventing Full-Page Reloads',
          body: 'Listen for `"submit"` on the **`<form>` element itself** *(not just the submit `<button>` click!)* so both button clicks and pressing `Enter` trigger your handler — and **always call `e.preventDefault()`**.',
          code: `const form = document.querySelector("#myForm");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // CRITICAL: stops browser from reloading the page!

  const name = document.querySelector("#nameInput").value.trim();
  const email = document.querySelector("#emailInput").value.trim();
  document.querySelector("#result").textContent = \`Name: \${name}, Email: \${email}\`;
});`,
          callout: {
            type: 'warning',
            title: 'What Happens If You Forget e.preventDefault() on Submit?',
            text: 'The browser performs a native HTTP navigation/refresh, immediately wiping out all in-memory JavaScript variables and dynamic DOM updates!',
          },
        },
        {
          slideRef: 'Slide 21',
          heading: '9. Form Field Events: input vs. change & focus / blur',
          body: 'For text fields, **`input`** fires *instantly on every keystroke/paste*, while **`change`** waits until the user *commits and leaves the field (`blur`)*.',
          code: `const search = document.querySelector("#search");
// 1. "input" -> fires live on EVERY character ("H", "He", "Hel"...)
search.addEventListener("input", (e) => {
  console.log("Live query:", e.target.value);
});

// 2. "change" -> fires on text inputs ONLY after value changed + field loses focus
//    (On checkboxes/radios/selects, "change" fires immediately upon toggle!)
const agreeCheckbox = document.querySelector("#agree");
agreeCheckbox.addEventListener("change", (e) => {
  console.log("Checked?", e.target.checked);
});`,
          bullets: [
            '**When to pick `input`:** Live search filtering, real-time character counters (`24 / 140`), password-strength meters.',
            '**When to pick `change`:** `<select>` dropdowns, checkboxes (`e.target.checked`), file uploads, and post-edit validation.',
            '**`focus` & `blur`:** Highlight active fields or validate when leaving; note that `focus` and `blur` do **not** bubble (`focusin`/`focusout` do).',
          ],
        },
        {
          slideRef: 'Slide 23',
          heading: '10. Event Bubbling Up the DOM Ancestor Chain',
          body: 'When an event occurs on a deeply nested element *(e.g. `<button>` inside `<div>` inside `<body>`)*, it first runs handlers on that `<button>`, then **bubbles upward** to `<div>`, `<body>`, `<html>`, and `document`.',
          code: `// Clicking <button> inside <div> triggers handlers in bottom-up order:
// 1. <button> click handler runs first
// 2. <div> click handler runs second
// 3. <body> / document click handlers run last`,
          bullets: [
            '**Almost all events bubble:** `click`, `keydown`, `input`, and `submit` all bubble upward (`focus` and `blur` are notable exceptions).',
            '**Why bubbling is awesome:** Bubbling is the exact browser mechanism that makes **Event Delegation** possible!',
          ],
        },
        {
          slideRef: 'Slide 24',
          heading: '11. stopPropagation() vs. preventDefault() — Know the Difference!',
          body: 'Students frequently confuse these two `Event` methods on exams — they control **completely independent** browser behaviors!',
          code: `// 1. e.stopPropagation() — Stops UPWARD DOM BUBBLING to parent listeners:
outer.addEventListener("click", () => console.log("Outer clicked"));
inner.addEventListener("click", (e) => {
  e.stopPropagation(); // Outer's click listener will NOT fire!
  console.log("Inner clicked only");
});

// 2. e.preventDefault() — Cancels NATIVE BROWSER ACTION (bubbling still happens!):
link.addEventListener("click", (e) => {
  e.preventDefault(); // Blocks <a href="..."> from navigating to URL
});
document.addEventListener("contextmenu", (e) => {
  e.preventDefault(); // Blocks right-click context menu
});`,
          table: {
            columns: ['Method', 'What It Stops', 'What Still Happens'],
            rows: [
              ['e.preventDefault()', 'Browser default action (form reload, link jump, right-click menu)', 'Event STILL bubbles up to parent elements!'],
              ['e.stopPropagation()', 'Upward bubbling to ancestor DOM event listeners', 'Browser default action STILL occurs unless preventDefault() is also called!'],
            ],
          },
        },
        {
          slideRef: 'Slides 26–27',
          heading: '12. Event Delegation (Static Menus & Dynamic Lists)',
          body: 'Instead of attaching 100 separate listeners to 100 `<li>` items *(which wastes memory and misses items created later!)*, **Event Delegation** attaches **ONE listener to the parent `<ul>`** and inspects `e.target` as clicks bubble up.',
          code: `// 1. Static Menu Delegation with data-* attributes (Slide 26):
document.querySelector("#menu").addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    console.log("Navigating to:", e.target.dataset.action); // reads data-action="..."
  }
});

// 2. Dynamic Todo Delete Delegation (Slide 27 — works on FUTURE items automatically!):
const todoList = document.querySelector("#todoList");

todoList.addEventListener("click", (e) => {
  if (e.target.classList.contains("deleteBtn")) {
    e.target.parentElement.remove(); // Removes the enclosing <li>!
  }
});`,
          callout: {
            type: 'tip',
            title: 'Three Big Wins of Event Delegation',
            text: '1) Better memory & startup performance (1 listener instead of N). 2) Automatically handles dynamically appended elements with zero extra wiring! 3) Cleaner, centralized handler logic.',
          },
        },
        {
          slideRef: 'Slide 29',
          heading: '13. Page Lifecycle Events: DOMContentLoaded vs. load',
          body: 'Browser loading fires two milestone events: **`DOMContentLoaded`** *(as soon as HTML is parsed into the DOM tree)* and **`window` `load`** *(only after every external image, stylesheet, and font finishes downloading)*.',
          code: `// Fires FAST — right after HTML parsing finishes (safe to query DOM!):
document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM is ready!");
  document.querySelector("#title").textContent = "Interactive Ready!";
});

// Fires LATER — waits for all heavy images, CSS, and subframes:
window.addEventListener("load", () => {
  console.log("All images and stylesheets finished loading!");
});`,
        },
        {
          slideRef: 'Slides 31–33',
          heading: '14. Applied Event Architectures: Validation, Shortcuts & Color Picker',
          body: 'Real web apps combine `submit` error arrays, `Map`-driven keyboard shortcut dispatchers, and delegated palette pickers.',
          code: `// 1. Multi-Rule Form Validation on Submit (Slide 31)
signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const errors = [];
  if (nameEl.value.trim().length < 2) errors.push("Name must be at least 2 characters");
  if (!emailEl.value.includes("@")) errors.push("Invalid email address");
  if (passEl.value.length < 8) errors.push("Password must be >= 8 characters");
  // Render errors or success feedback into #errors
});

// 2. Map-Driven Keyboard Shortcuts (Slide 32)
const shortcuts = new Map([
  ["s", { ctrl: true, run: () => console.log("Saving...") }],
  ["Escape", { ctrl: false, run: () => modal.classList.add("hidden") }],
]);
document.addEventListener("keydown", (e) => {
  const sc = shortcuts.get(e.key);
  if (!sc || (sc.ctrl && !e.ctrlKey)) return;
  e.preventDefault();
  sc.run();
});

// 3. Delegated Color Swatch Picker (Slide 33)
palette.addEventListener("click", (e) => {
  if (e.target.tagName === "SPAN") {
    preview.style.background = e.target.style.background;
  }
});`,
        },
      ],
      summary: [
        'Always attach listeners with `addEventListener(type, fn)` — it supports multiple handlers and clean `removeEventListener` (when given a named function reference).',
        '`e.target` is the exact innermost element clicked; `e.currentTarget` is the element holding the listener.',
        'For keyboard events, `e.key` reflects the typed character (`"a"` vs `"A"`), whereas `e.code` identifies the physical key (`"KeyA"`).',
        'For text inputs, `"input"` fires live on every keystroke, while `"change"` fires when the field loses focus after editing.',
        'Events bubble upward from child to parent; `e.stopPropagation()` halts upward bubbling, whereas `e.preventDefault()` cancels native browser actions (form reload, link jump).',
        'Event Delegation attaches one listener to a parent container so both existing and dynamically created child items are handled automatically; `DOMContentLoaded` fires as soon as HTML is parsed.',
      ],
      quiz: [
        {
          id: 'jl6-q1',
          question: 'A click listener is attached to `<ul id="list">`. When the user clicks a `<button class="del">` inside an `<li>`, what are `e.target` and `e.currentTarget`?',
          options: [
            '`e.target` is `<ul id="list">`; `e.currentTarget` is `<button class="del">`',
            '`e.target` is `<button class="del">`; `e.currentTarget` is `<ul id="list">`',
            'Both are `<button class="del">`',
            'Both are `<li>`',
          ],
          answerIndex: 1,
          explanation: '`e.target` points to the deepest element that actually triggered the click (`<button>`), while `e.currentTarget` points to the element where `addEventListener` was registered (`<ul>`).',
        },
        {
          id: 'jl6-q2',
          question: 'When the user holds `Shift` and presses the `a` key, what are `e.key` and `e.code` inside a `keydown` listener?',
          options: [
            '`e.key === "a"` and `e.code === "KeyA"`',
            '`e.key === "A"` and `e.code === "KeyA"`',
            '`e.key === "ShiftA"` and `e.code === "A"`',
            '`e.key === "KeyA"` and `e.code === "A"`',
          ],
          answerIndex: 1,
          explanation: '`e.key` reports the produced character (`"A"` with Shift held), whereas `e.code` always reports the physical key location (`"KeyA"`).',
        },
        {
          id: 'jl6-q3',
          question: 'What is the exact difference between `e.preventDefault()` and `e.stopPropagation()`?',
          options: [
            '`preventDefault()` stops DOM bubbling; `stopPropagation()` stops form reloads',
            '`preventDefault()` cancels the default action; `stopPropagation()` stops bubbling',
            'They are aliases for the exact same operation',
            '`stopPropagation()` removes the event listener permanently from memory',
          ],
          answerIndex: 1,
          explanation: '`preventDefault()` blocks native browser actions (e.g. form submission reload or link navigation), while `stopPropagation()` prevents parent/ancestor DOM listeners from firing.',
        },
        {
          id: 'jl6-q4',
          question: 'Why does `DOMContentLoaded` fire earlier than `window`’s `load` event?',
          options: [
            '`DOMContentLoaded` fires before the HTML file starts downloading',
            'It fires once the HTML is parsed, without waiting for images',
            '`load` only fires when the user clicks a button',
            '`DOMContentLoaded` skips executing `<script defer>` files',
          ],
          answerIndex: 1,
          explanation: '`DOMContentLoaded` triggers immediately once HTML parsing builds the DOM tree, whereas `window` `load` waits until all external images, stylesheets, and sub-resources complete.',
        },
        {
          id: 'jl6-q5',
          question: 'How do you remove a listener that was added with btn.addEventListener("click", handleClick)?',
          options: [
            'btn.removeEventListener("click", () => handleClick());',
            'btn.removeEventListener("click");',
            'btn.removeEventListener("click", handleClick);',
            'btn.onclick = null;',
          ],
          answerIndex: 2,
          explanation:
            'removeEventListener needs the same event type and the same function reference. A new arrow function is a different reference, so passing one removes nothing.',
        },
      ],
    },
  ],

  // ===========================================================================
  // DEDICATED INTERACTIVE LABS (Labs 1–4: Runnable JS, Labs 5–6: Live HTML/DOM)
  // ===========================================================================
  labs: require('./labs/javascript'), // story, steps and starter/solution files live in labs/javascript/

  // ===========================================================================
  // MODULE CHEAT SHEET, EXAM TRAPS & COMPREHENSIVE QUIZ
  // ===========================================================================
  quickTable: {
    title: 'Complete JavaScript Reference Matrix (Lectures 1–6)',
    columns: ['Topic / API', 'Deck', 'Core Syntax & Behavior'],
    rows: [
      ['const / let vs. var', 'L1', 'Block-scoped modern bindings (`{ }`) vs. legacy function-scoped `var`'],
      ['typeof & Strict ===', 'L1', '7 primitives + `object`; `typeof null === "object"`; always prefer `===` over `==`'],
      ['Coercion & Falsy Set', 'L1', '`"5" + 3 = "53"`, `"5" - 3 = 2`; falsy = `false, 0, "", null, undefined, NaN`'],
      ['Control Flow & switch', 'L2', '`if/else`, inline `cond ? a : b`, `switch` (`break` prevents fall-through), `do...while` runs >= 1x'],
      ['Functions & Arrows (=>)', 'L2', 'Declarations hoist; arrow `(x) => x * 2` implicitly returns ONLY without `{ }` braces'],
      ['Mutating vs. Pure Array Ops', 'L3', 'Mutates: `push, pop, shift, unshift, splice, sort`; Pure: `slice, concat, map, filter, [...a]`'],
      ['Declarative Array Pipeline', 'L3', '`map` (N->N), `filter` (0..N), `find` (1st/undefined), `reduce(fn, init)` (1 value), `some`/`every`'],
      ['Objects, this & Spread', 'L4', '`obj.key` vs dynamic `obj[k]`; shorthand methods bind `this`; `{ ...a, ...b }` later keys win'],
      ['ES6 Map, JSON & ?.', 'L4', '`new Map()` (any key type, `.size`); `JSON.stringify/parse`; safe nested `user?.profile?.city`'],
      ['DOM Selection & Content', 'L5', '`getElementsBy*` = live `HTMLCollection` vs `querySelectorAll` = static `NodeList`; `textContent` stops XSS'],
      ['DOM Styling, Nodes & Walk', 'L5', '`el.style.backgroundColor` (camelCase), `classList.toggle`, `createElement` + `append`, `remove()`'],
      ['Events, Bubbling & Delegation', 'L6', '`addEventListener`, `e.target` vs `e.currentTarget`, `preventDefault()` vs `stopPropagation()`, parent delegation'],
    ],
  },

  examTraps: [
    '`typeof null` returns `"object"` (historic JS bug) and `typeof [1, 2, 3]` returns `"object"` — use `val === null` and `Array.isArray(val)`!',
    '`"5" + 3` evaluates to `"53"` (string concatenation), whereas `"5" - 3` evaluates to `2` (numeric coercion), and `prompt()` ALWAYS returns `string | null`.',
    'Empty arrays `[]`, empty objects `{}`, `"0"`, and `"false"` are ALL **truthy**! Only `false`, `0`, `""`, `null`, `undefined`, and `NaN` are falsy.',
    '`NaN === NaN` is `false` and `0.1 + 0.2 === 0.3` is `false` — test `NaN` with `Number.isNaN(x)` / `isNaN(x)` and floats with `Math.abs(a - b) < 0.001`.',
    'Arrow functions with curly braces `(x) => { x * 2 }` return `undefined` unless you write an explicit `return` keyword; omitting `break` in `switch` causes fall-through!',
    'Default `[40, 100, 1, 5].sort()` mutates in place AND sorts alphabetically as strings (`[1, 100, 40, 5]`) — always pass `(a, b) => a - b` for numbers!',
    'Arrow functions do NOT bind their own `this` — never use arrow syntax for object methods that read `this.prop`; also `Map` object keys compare by memory reference (`{} !== {}`).',
    '`getElementsByClassName` / `TagName` return a **live** `HTMLCollection` (no `.forEach`), while `querySelectorAll` returns a **static** `NodeList` snapshot (has `.forEach`).',
    'Never assign user-supplied text to `element.innerHTML` (Cross-Site Scripting / XSS vulnerability) — always use `element.textContent`!',
    'Do not confuse `e.preventDefault()` (cancels browser action like form reload/link navigation) with `e.stopPropagation()` (stops upward DOM bubbling), or `e.target` with `e.currentTarget`!',
  ],

  moduleQuiz: [
    {
      id: 'jm-1',
      question: 'What do Math.ceil(4.1) and Math.floor(4.9) return?',
      options: [
        '4 and 4',
        '5 and 5',
        '5 and 4',
        '4 and 5',
      ],
      answerIndex: 2,
      explanation: 'Math.ceil rounds up and Math.floor rounds down (JS Lecture 1, Slide 28).',
    },
    {
      id: 'jm-2',
      question: 'Which arrow function accurately returns a new object `{ id: x }` using implicit return?',
      options: [
        '`const makeObj = (x) => { id: x };`',
        '`const makeObj = (x) => ({ id: x });`',
        '`const makeObj = (x) => return { id: x };`',
        '`function makeObj(x) => ({ id: x })`',
      ],
      answerIndex: 1,
      explanation: 'Bare `{ id: x }` after `=>` is parsed as a function statement block (returning `undefined`); wrapping `({ id: x })` in parentheses forces an object literal expression.',
    },
    {
      id: 'jm-3',
      question: 'Which pipeline computes the sum of grades of ONLY active students WITHOUT mutating `students`?',
      options: [
        '`students.filter(s => s.active).reduce((sum, s) => sum + s.grade, 0)`',
        '`students.map(s => s.active).sort()`',
        '`students.splice(0, students.length).reduce((sum, s) => sum + s.grade, 0)`',
        '`students.forEach(s => s.active ? s.grade : 0)`',
      ],
      answerIndex: 0,
      explanation: '`filter()` non-mutatingly selects active students and `reduce(..., 0)` folds their grades into a numeric total.',
    },
    {
      id: 'jm-4',
      question: 'Why might an ES6 `Map` be chosen over a plain JavaScript Object `{}` for a cache or lookup table?',
      options: [
        '`Map` can be sent directly over HTTP without any serialization step',
        '`Map` accepts any key type, keeps insertion order, and has a built-in `.size`',
        'Plain objects do not support string keys, so lookups need a Map',
        '`Map` automatically saves itself to `localStorage` on every page refresh',
      ],
      answerIndex: 1,
      explanation: 'Unlike `{}` (which coerces keys to strings/symbols), `Map` supports arbitrary key types, maintains insertion order, and tracks `.size` directly.',
    },
    {
      id: 'jm-5',
      question: 'Inside a mousemove listener, what do e.clientX and e.clientY give you?',
      options: [
        'The element\'s width and height in pixels',
        'The pointer\'s position relative to the viewport',
        'The keyboard key held during the move',
        'The number of clicks since the page loaded',
      ],
      answerIndex: 1,
      explanation:
        'clientX/clientY are viewport coordinates (pageX/pageY also include the scroll offset). They are used for tooltips and drag effects.',
    },
    {
      id: 'jm-6',
      question: 'How does Event Delegation handle click events on `<li>` items added dynamically AFTER page load?',
      options: [
        '`document.createElement("li")` automatically copies the listeners from the existing `<li>` siblings',
        'One listener on the parent `<ul>` catches clicks that bubble up from any `<li>`, even new ones',
        '`e.stopPropagation()` on `window` forwards each click down to the newly created `<li>` items',
        '`DOMContentLoaded` fires again every time a new `<li>` is appended, re-attaching the listeners',
      ],
      answerIndex: 1,
      explanation: 'Because click events bubble upward through the DOM tree, one listener on the parent `<ul>` handles clicks originating on any child added at any time.',
    },
    {
      id: 'jm-7',
      question: 'What do 5 == "5" and 5 === "5" evaluate to?',
      options: [
        'false and true',
        'false and false',
        'true and true',
        'true and false',
      ],
      answerIndex: 3,
      explanation:
        '== converts types before comparing (loose equality). === compares both value and type (strict equality), which is why === is preferred.',
    },
    {
      id: 'jm-8',
      question: 'Which declaration throws a TypeError when you try to reassign it?',
      options: [
        'var',
        'let',
        'All of them',
        'const',
      ],
      answerIndex: 3,
      explanation:
        'const bindings cannot be reassigned. let and var can be reassigned.',
    },
    {
      id: 'jm-9',
      question: 'What does let x; console.log(x); print?',
      options: [
        'null',
        '0',
        'undefined',
        'ReferenceError',
      ],
      answerIndex: 2,
      explanation:
        'A variable that is declared but not assigned holds undefined.',
    },
    {
      id: 'jm-10',
      question: 'What is the value of `Total: ${2 + 3}` (a template literal)?',
      options: [
        '"Total: ${2 + 3}"',
        'A syntax error',
        '"Total: 5"',
        '"Total: 23"',
      ],
      answerIndex: 2,
      explanation:
        'Template literals use backticks and evaluate each ${expression} inside the string.',
    },
    {
      id: 'jm-11',
      question: 'Which loop is the best fit for reading every VALUE of an array?',
      options: [
        'switch',
        'while (true)',
        'for...in',
        'for...of',
      ],
      answerIndex: 3,
      explanation:
        'for...of iterates values. for...in iterates keys (string indexes), so it is meant for objects, not arrays.',
    },
    {
      id: 'jm-12',
      question: 'What happens when you run if (true) { let msg = "hi"; } console.log(msg);?',
      options: [
        'It logs "hi"',
        'It logs undefined',
        'It logs null',
        'A ReferenceError',
      ],
      answerIndex: 3,
      explanation: 'let and const stay inside the { } block where they are declared. With var, msg would leak out and log "hi" (JS Lecture 1, Slides 34–35).',
    },
    {
      id: 'jm-13',
      question: 'Given function greet(name = "Student") { return "Hi " + name; }, what does greet() return?',
      options: [
        '"Hi "',
        '"Hi undefined"',
        '"Hi Student"',
        'A TypeError',
      ],
      answerIndex: 2,
      explanation:
        'Default parameters apply when the argument is missing or undefined.',
    },
    {
      id: 'jm-14',
      question: 'What does const arr = [3, 1, 2]; const out = arr.map(n => n * 2); give for out and arr?',
      options: [
        'out is [6, 2, 4] and arr also becomes [6, 2, 4]',
        'out is 12',
        'out is [6, 2, 4] and arr stays [3, 1, 2]',
        'out is [2, 4, 6]',
      ],
      answerIndex: 2,
      explanation:
        'map returns a new array of the same length and does not mutate the original.',
    },
    {
      id: 'jm-15',
      question: 'What does const copy = [...arr]; give you?',
      options: [
        'A sorted copy of arr, from smallest to largest',
        'A shallow copy, so pushing to copy does not change arr',
        'A deep copy, so nested objects are copied too',
        'An object whose keys are the array\'s indexes',
      ],
      answerIndex: 1,
      explanation:
        'Spread copies the top level only. Nested objects are still shared by reference.',
    },
    {
      id: 'jm-16',
      question: 'Given const user = { name: "Sara" }; const { name: fullName, age = 20 } = user;, what are fullName and age?',
      options: [
        'fullName is undefined and age is 20',
        'name is "Sara" and age is undefined',
        'A SyntaxError is thrown',
        'fullName is "Sara" and age is 20',
      ],
      answerIndex: 3,
      explanation:
        'name: fullName renames the extracted property, and age = 20 is a default used because user.age is undefined.',
    },
    {
      id: 'jm-17',
      question: 'Given const course = { code: "WEB101", show() { return this.code; } };, what does course.show() return?',
      options: [
        'undefined',
        'A TypeError',
        'The window object',
        '"WEB101"',
      ],
      answerIndex: 3,
      explanation:
        'When a regular method is called as obj.method(), this refers to obj. Arrow functions do not get their own this.',
    },
    {
      id: 'jm-18',
      question: 'Which DOM call creates a new <li> element in memory, ready to be appended?',
      options: [
        'document.newElement("li")',
        'document.querySelector("li").clone()',
        'document.innerHTML = "li"',
        'document.createElement("li")',
      ],
      answerIndex: 3,
      explanation:
        'createElement builds a detached node. Fill it (textContent) and insert it with append(), appendChild(), or before().',
    },
    {
      id: 'jm-19',
      question: 'Which event fires on a text input every time its value changes while the user types?',
      options: [
        'load',
        'submit',
        'change',
        'input',
      ],
      answerIndex: 3,
      explanation:
        'input fires on every edit. change fires only when the value is committed (for text fields, usually on blur).',
    },
    {
      id: 'jm-20',
      question: 'Why is listening for "submit" on a <form> better than listening for "click" on its submit button?',
      options: [
        'submit only fires on mobile devices',
        'It also catches Enter-key submissions',
        'click events are slower',
        'Buttons cannot have event listeners',
      ],
      answerIndex: 1,
      explanation:
        'The form\'s submit event covers every way of submitting the form, which makes it the right place for validation and preventDefault().',
    },
  ],
};
