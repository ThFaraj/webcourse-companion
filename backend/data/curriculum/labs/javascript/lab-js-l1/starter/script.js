// JS Lab 1 — The Bootcamp Registration Desk
// Every value below came from a form or prompt(), so every one of them is a STRING.
const rawName = '   saad AL-QAHTANI  ';
const rawAge = '20';
const rawWorkshops = '3';
const rawPricePerWorkshop = '149.99';
const rawCoupon = ''; // the student left the coupon box empty
const VAT_RATE = 0.15;

// ── Part 1: predict, then check ─────────────────────────────────────────────
// Write your prediction in each comment FIRST, then uncomment and press Run.
// console.log(rawWorkshops + 1, typeof (rawWorkshops + 1));   // prediction:
// console.log(rawWorkshops - 1, typeof (rawWorkshops - 1));   // prediction:
// console.log(rawWorkshops == 3, rawWorkshops === 3);         // prediction:
// console.log(0.1 + 0.2 === 0.3);                             // prediction:
// console.log(Boolean(rawCoupon), Boolean('0'));              // prediction:
// console.log(typeof null);                                   // prediction:
// console.log(5 === '5', Boolean(''));                        // prediction:

// ── Part 2: build the receipt ───────────────────────────────────────────────
// TODO 1: clean the name — remove the outer spaces, then make it Title Case
//         ("Saad al-qahtani"): first letter upper-case + the rest lower-case.

// TODO 2: convert age, workshops and price EXPLICITLY with Number().
//         If any of them is NaN (check with Number.isNaN), log an error and stop building the receipt.

// TODO 3: work out subtotal, discount, VAT and total.
//         - only the coupon "SAVE10" (any letter case, any spaces) gives 10% off the subtotal
//         - an empty coupon should print as "NONE" (use the fact that '' is falsy)
//         - VAT is 15% of (subtotal - discount)

// TODO 4: make a random 4-digit ticket number from 1000 to 9999 (Math.floor + Math.random).

// TODO 5: print the whole receipt with ONE multi-line template literal.
//         Show money with 2 decimals using .toFixed(2) — only when printing!
//         Also print whether the student is an adult (age >= 18).

// ── Part 3: the Lecture 1 practice set (Slide 38) ───────────────────────────
// TODO 6: declare your name, age and whether you are a student (pick const or let for each),
//         then print all three with ONE template literal.
// TODO 7: prompt() always returns text. Pretend the user typed these two numbers:
const promptA = '24';
const promptB = '16';
//         convert them and print their sum, product and average.
// TODO 8: print a random integer between 1 and 100 (both included).
