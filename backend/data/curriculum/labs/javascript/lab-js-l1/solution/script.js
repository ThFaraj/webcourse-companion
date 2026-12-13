// JS Lab 1 — The Bootcamp Registration Desk
// Every value below came from a form or prompt(), so every one of them is a STRING.
const rawName = '   saad AL-QAHTANI  ';
const rawAge = '20';
const rawWorkshops = '3';
const rawPricePerWorkshop = '149.99';
const rawCoupon = ''; // the student left the coupon box empty
const VAT_RATE = 0.15;

// ── Part 1: predict, then check ─────────────────────────────────────────────
console.log(rawWorkshops + 1, typeof (rawWorkshops + 1)); // "31" string  — + with a string joins text
console.log(rawWorkshops - 1, typeof (rawWorkshops - 1)); // 2 number     — - forces numbers
console.log(rawWorkshops == 3, rawWorkshops === 3); //        true false   — == coerces, === does not
console.log(0.1 + 0.2 === 0.3); //                            false        — floating-point rounding
console.log(Boolean(rawCoupon), Boolean('0')); //             false true   — only '' is a falsy string
console.log(typeof null); //                                   "object"     — a famous, permanent JS bug
console.log(5 === '5', Boolean('')); //                        false false

// ── Part 2: build the receipt ───────────────────────────────────────────────
// 1. Clean the name (strings are immutable: each method returns a NEW string)
const trimmed = rawName.trim();
const studentName = trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();

// 2. Explicit conversion
const age = Number(rawAge);
const workshops = Number(rawWorkshops);
const price = Number(rawPricePerWorkshop);

if (Number.isNaN(age) || Number.isNaN(workshops) || Number.isNaN(price)) {
  console.error('Invalid number in the form — please check age, workshops and price.');
} else {
  // 3. Money maths (keep full precision until printing)
  const subtotal = workshops * price;
  const coupon = rawCoupon.trim().toUpperCase() || 'NONE'; // '' is falsy → 'NONE'
  let discount = 0;
  if (coupon === 'SAVE10') {
    discount = subtotal * 0.1;
  }
  const vat = (subtotal - discount) * VAT_RATE;
  const total = subtotal - discount + vat;

  // 4. Random ticket number: 1000 … 9999
  const ticket = Math.floor(Math.random() * 9000) + 1000;

  // 5. One template literal for the whole receipt
  const isAdult = age >= 18;
  console.log(`
==============================
  SUMMER CODING BOOTCAMP
==============================
Ticket     : #${ticket}
Student    : ${studentName} (${isAdult ? 'adult' : 'minor — guardian signature needed'})
Workshops  : ${workshops} × ${price.toFixed(2)} SAR
Subtotal   : ${subtotal.toFixed(2)} SAR
Coupon     : ${coupon} (−${discount.toFixed(2)} SAR)
VAT 15%    : ${vat.toFixed(2)} SAR
TOTAL      : ${total.toFixed(2)} SAR
==============================`);

  console.log('typeof total is', typeof total, '— typeof total.toFixed(2) is', typeof total.toFixed(2));
}

// ── Part 3: the Lecture 1 practice set (Slide 38) ───────────────────────────
const myName = 'Saad';
let myAge = 20; // let: it will change on my birthday
const amStudent = true;
console.log(`${myName} is ${myAge} years old. Student: ${amStudent}`);

const promptA = '24';
const promptB = '16';
const a = Number(promptA);
const b = Number(promptB);
console.log(`Sum: ${a + b}, product: ${a * b}, average: ${(a + b) / 2}`); // 40, 384, 20

console.log('Random 1–100:', Math.floor(Math.random() * 100) + 1);
