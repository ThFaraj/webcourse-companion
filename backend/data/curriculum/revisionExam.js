// backend/data/curriculum/revisionExam.js — 80-Question Module-by-Module Revision Exam
// Walks through all 5 modules in order, 16 questions each: HTML5 → CSS3 → JavaScript → React → Node.js.
// (The former Midterm questions, ids mt-1 … mt-30, now live here under their modules.)

module.exports = {
  title: "Module-by-Module Revision Exam",
  subtitle: "80 Questions · 16 per Module · HTML5 → CSS3 → JavaScript → React → Node.js",
  passingPercent: 60,
  questions: [
    {
      id: "rv-html5-1",
      moduleSlug: "html5",
      moduleLabel: "HTML5",
      question: "From index.html, which href links to about.html in the same folder?",
      options: [
        "href=\"C:/site/about.html\"",
        "href=\"http://about.html\"",
        "href=\"about.html\"",
        "href=\"#about.html\"",
      ],
      answerIndex: 2,
      explanation:
        "Relative URLs are resolved from the current page's location, so they keep working after the site is deployed. Local disk paths break online.",
    },
    {
      id: "rv-html5-2",
      moduleSlug: "html5",
      moduleLabel: "HTML5",
      question: "Which is the correct syntax for an HTML comment?",
      options: [
        "// Navigation starts here",
        "<comment>Navigation starts here</comment>",
        "/* Navigation starts here */",
        "<!-- Navigation starts here -->",
      ],
      answerIndex: 3,
      explanation:
        "HTML comments are not displayed but remain visible in the page source, so never put secrets in them.",
    },
    {
      id: "rv-html5-3",
      moduleSlug: "html5",
      moduleLabel: "HTML5",
      question: "Which markup is INVALID HTML nesting?",
      options: [
        "<p>Intro <strong>bold</strong></p>",
        "<li><a href=\"/\">Home</a></li>",
        "<p>Intro <div>Box</div></p>",
        "<div><p>Intro</p></div>",
      ],
      answerIndex: 2,
      explanation:
        "A <p> may only contain inline (phrasing) content. The browser closes the <p> early when it meets a <div>, producing an unexpected DOM tree.",
    },
    {
      id: "rv-html5-4",
      moduleSlug: "html5",
      moduleLabel: "HTML5",
      question: "How does the Web relate to the Internet?",
      options: [
        "They are two names for exactly the same network",
        "The Web is the physical cables and routers",
        "The Internet routes data; the Web is one service running on it",
        "The Internet is one service running on top of the Web",
      ],
      answerIndex: 2,
      explanation:
        "Email and many other services also use the Internet. The Web is the application-layer system of linked documents and apps.",
    },
    {
      id: "rv-html5-5",
      moduleSlug: "html5",
      moduleLabel: "HTML5",
      question: "Which alt text follows the Lecture 2 guidelines for an informative team photo?",
      options: [
        "alt=\"image of team photo png\"",
        "No alt attribute at all",
        "alt=\"project team\"",
        "alt=\"photo\"",
      ],
      answerIndex: 2,
      explanation:
        "Describe the image's purpose and avoid redundant phrases like \"image of\". Use alt=\"\" only for decorative images (Lecture 2, Slides 11–12).",
    },
    {
      id: "rv-html5-6",
      moduleSlug: "html5",
      moduleLabel: "HTML5",
      question: "With <input name=\"studentId\" pattern=\"[0-9]{9}\" required>, what happens when the user enters 44123?",
      options: [
        "Submission is blocked with a format message",
        "The value is accepted, because it only contains digits",
        "The browser pads the value with zeros up to 9 digits",
        "Nothing happens in the browser; only the server rejects it",
      ],
      answerIndex: 0,
      explanation:
        "pattern must match the whole value, so 5 digits fail and submission is blocked (Lecture 3, Slide 13). The server must still validate too.",
    },
    {
      id: "mt-1",
      moduleSlug: "html5",
      moduleLabel: "HTML5",
      question: "Which element sets the text shown in the browser tab?",
      options: [
        "<header> at the top of <body>",
        "<meta name=\"title\"> in <head>",
        "<h1> as the first line in <body>",
        "<title> inside <head>",
      ],
      answerIndex: 3,
      explanation:
        "<title> is required metadata. It is shown in the tab, in bookmarks, and in search results.",
    },
    {
      id: "mt-2",
      moduleSlug: "html5",
      moduleLabel: "HTML5",
      question: "What does lang=\"en\" on the <html> element help with?",
      options: [
        "Enabling JavaScript for English pages",
        "Loading the right CSS file for the language",
        "Choosing the character encoding for text",
        "Screen readers, translation tools and search engines",
      ],
      answerIndex: 3,
      explanation:
        "lang tells assistive technology and browsers which language the content is in. Use lang=\"ar\" (with dir=\"rtl\") for Arabic pages.",
    },
    {
      id: "mt-3",
      moduleSlug: "html5",
      moduleLabel: "HTML5",
      question: "Why should <meta charset=\"UTF-8\"> appear early in <head>?",
      options: [
        "It protects the page against XSS attacks in forms",
        "It makes the page load noticeably faster on mobile",
        "So the browser decodes all text, including Arabic, correctly",
        "CSS rules can't be applied until the charset is set",
      ],
      answerIndex: 2,
      explanation:
        "UTF-8 covers every Unicode character. Declaring it early prevents garbled text.",
    },
    {
      id: "mt-4",
      moduleSlug: "html5",
      moduleLabel: "HTML5",
      question: "When are internal anchor links (href=\"#section-id\") most useful?",
      options: [
        "To open the user's email app",
        "To link to pages on other websites",
        "On long pages such as documentation",
        "To make large images load faster",
      ],
      answerIndex: 2,
      explanation:
        "Add an id to important sections and link with href=\"#section-id\" so readers can jump around long pages (Lecture 1, Slide 22).",
    },
    {
      id: "mt-5",
      moduleSlug: "html5",
      moduleLabel: "HTML5",
      question: "Which markup provides a video in two formats with a text fallback?",
      options: [
        "<video controls src=\"lec.mp4, lec.webm\">Your browser does not support video.</video>",
        "<video controls><track src=\"lec.webm\" kind=\"video\"><track src=\"lec.mp4\" kind=\"video\"></video>",
        "<media type=\"video\" controls><source src=\"lec.webm\"><source src=\"lec.mp4\">No video</media>",
        "<video controls><source src=\"lec.webm\" type=\"video/webm\"><source src=\"lec.mp4\" type=\"video/mp4\">No video</video>",
      ],
      answerIndex: 3,
      explanation:
        "The browser plays the first <source> it supports. The text inside is shown only when <video> itself isn't supported.",
    },
    {
      id: "mt-6",
      moduleSlug: "html5",
      moduleLabel: "HTML5",
      question: "What does the <caption> element provide for a table?",
      options: [
        "A footer row for the table's totals",
        "A tooltip shown when hovering each cell",
        "The row of column headers for the table",
        "A visible title describing the table",
      ],
      answerIndex: 3,
      explanation:
        "<caption> must be the first child of <table>. Column and row headers use <th> instead.",
    },
    {
      id: "mt-7",
      moduleSlug: "html5",
      moduleLabel: "HTML5",
      question: "For <select name=\"dept\"><option value=\"swe\">Software Engineering</option></select>, what is submitted when that option is chosen?",
      options: [
        "select=swe",
        "dept=swe",
        "Nothing, because select fields are not submitted",
        "dept=Software Engineering",
      ],
      answerIndex: 1,
      explanation:
        "The form submits the option's value attribute. The text between the option tags is only what the user sees.",
    },
    {
      id: "mt-8",
      moduleSlug: "html5",
      moduleLabel: "HTML5",
      question: "Which input type shows a native date picker?",
      options: [
        "type=\"datetime-picker\"",
        "type=\"calendar\"",
        "type=\"time-date\"",
        "type=\"date\"",
      ],
      answerIndex: 3,
      explanation:
        "type=\"date\" gives a date picker and a YYYY-MM-DD value. Unknown types fall back to a plain text field.",
    },
    {
      id: "mt-9",
      moduleSlug: "html5",
      moduleLabel: "HTML5",
      question: "What does <input type=\"email\" name=\"email\" required> give you without any JavaScript?",
      options: [
        "It only changes the keyboard layout, without checking the value at all",
        "The server automatically checks that the email address really exists",
        "The browser blocks submission until the value looks like an email",
        "The browser encrypts the value before sending it over the network",
      ],
      answerIndex: 2,
      explanation:
        "Input types add built-in format checks (and suitable mobile keyboards). The server must still validate the data.",
    },
    {
      id: "mt-10",
      moduleSlug: "html5",
      moduleLabel: "HTML5",
      question: "Which attribute turns off native browser validation for a form so JavaScript can handle it?",
      options: [
        "autocomplete=\"off\"",
        "novalidate on the <form>",
        "disabled on the <form>",
        "validate=\"false\"",
      ],
      answerIndex: 1,
      explanation:
        "novalidate skips the built-in validation bubbles while keeping the constraint attributes available to the Constraint Validation API.",
    },
    {
      id: "rv-css3-1",
      moduleSlug: "css3",
      moduleLabel: "CSS3",
      question: "A .card has width: 50%; inside an 800px-wide container. How wide is the card?",
      options: [
        "800px",
        "400px",
        "50px",
        "50% of the viewport",
      ],
      answerIndex: 1,
      explanation:
        "Percentages make layouts fluid, so the card scales as its parent resizes.",
    },
    {
      id: "rv-css3-2",
      moduleSlug: "css3",
      moduleLabel: "CSS3",
      question: "Which property displays a heading in capital letters without changing the HTML text?",
      options: [
        "font-style: capital;",
        "text-transform: uppercase;",
        "text-decoration: uppercase;",
        "font-weight: caps;",
      ],
      answerIndex: 1,
      explanation:
        "text-transform accepts uppercase, lowercase and capitalize (CSS Lecture 1, Slide 24).",
    },
    {
      id: "rv-css3-3",
      moduleSlug: "css3",
      moduleLabel: "CSS3",
      question: "Which declaration paints a navy-to-teal gradient as a background?",
      options: [
        "background-image: linear-gradient(navy, teal)",
        "background: navy + teal gradient;",
        "gradient: linear(navy to teal);",
        "background-color: linear-gradient(navy, teal)",
      ],
      answerIndex: 0,
      explanation:
        "Gradients are generated images, so they go in background-image (or the background shorthand), not background-color.",
    },
    {
      id: "rv-css3-4",
      moduleSlug: "css3",
      moduleLabel: "CSS3",
      question: "What does overflow: auto; do on a fixed-height container whose content is too tall?",
      options: [
        "It grows the container to fit all the content",
        "It shrinks the text until everything fits",
        "It adds a scrollbar only when the content overflows",
        "It always hides the extra content, with no scrollbar",
      ],
      answerIndex: 2,
      explanation:
        "overflow: hidden clips, overflow: scroll always shows scrollbars, and overflow: auto shows them only when needed.",
    },
    {
      id: "rv-css3-5",
      moduleSlug: "css3",
      moduleLabel: "CSS3",
      question: "What does background-repeat: repeat-x; do?",
      options: [
        "Tiles the background image horizontally only",
        "Tiles the background image vertically only",
        "Shows the background image once, with no tiling",
        "Tiles the background image in both directions",
      ],
      answerIndex: 0,
      explanation:
        "repeat-x tiles horizontally, repeat-y vertically, repeat (the default) both ways, and no-repeat shows the image once (CSS Lecture 3, Slide 18).",
    },
    {
      id: "rv-css3-6",
      moduleSlug: "css3",
      moduleLabel: "CSS3",
      question: "Which hex color is the same as #ffffff?",
      options: [
        "#ff",
        "#ffff",
        "#f0f0f0",
        "#fff",
      ],
      answerIndex: 3,
      explanation:
        "Three-digit hex doubles each digit: #fff is #ffffff (white) and #09c is #0099cc.",
    },
    {
      id: "mt-11",
      moduleSlug: "css3",
      moduleLabel: "CSS3",
      question: "Which is the correct anatomy of a CSS rule?",
      options: [
        "property { selector: value; }",
        "selector { property: value; }",
        "selector(property = value)",
        "<style property=\"value\">",
      ],
      answerIndex: 1,
      explanation:
        "A rule is a selector followed by a declaration block of property: value; pairs.",
    },
    {
      id: "mt-12",
      moduleSlug: "css3",
      moduleLabel: "CSS3",
      question: "How does an inline style=\"...\" compare with an ID selector in specificity?",
      options: [
        "The ID selector wins",
        "It depends on the browser",
        "The inline style wins",
        "They are equal, so the later one wins",
      ],
      answerIndex: 2,
      explanation:
        "Only !important (or another inline style) beats an inline style. That is why inline styles make CSS hard to override.",
    },
    {
      id: "mt-13",
      moduleSlug: "css3",
      moduleLabel: "CSS3",
      question: "How do you give h1, h2 and h3 the same color with one rule?",
      options: [
        "h1 h2 h3 { color: navy; }",
        "h1, h2, h3 { color: navy; }",
        "h1.h2.h3 { color: navy; }",
        "h1 + h2 + h3 { color: navy; }",
      ],
      answerIndex: 1,
      explanation:
        "Commas group separate selectors into one rule. Spaces would mean \"an h3 inside an h2 inside an h1\".",
    },
    {
      id: "mt-14",
      moduleSlug: "css3",
      moduleLabel: "CSS3",
      question: "Which selector targets the first <li> of each list?",
      options: [
        "li:first-child",
        "li::first-item",
        "li:nth(1)",
        "li:first-of",
      ],
      answerIndex: 0,
      explanation:
        ":first-child is a structural pseudo-class. :nth-child(1) is equivalent.",
    },
    {
      id: "mt-15",
      moduleSlug: "css3",
      moduleLabel: "CSS3",
      question: "What does height: 100vh; do?",
      options: [
        "It sets the element's height to exactly 100 pixels",
        "It makes the element as tall as the full browser viewport",
        "It hides the element by collapsing it vertically",
        "It sets the height to 100% of the parent's width",
      ],
      answerIndex: 1,
      explanation:
        "1vh is 1% of the viewport's height (and 1vw is 1% of its width). It is common for full-screen hero sections.",
    },
    {
      id: "mt-16",
      moduleSlug: "css3",
      moduleLabel: "CSS3",
      question: "Which declaration turns a square 80px × 80px avatar into a circle?",
      options: [
        "shape: round;",
        "border: circle 1px;",
        "radius: 80px 80px;",
        "border-radius: 50%;",
      ],
      answerIndex: 3,
      explanation:
        "border-radius rounds the corners, and 50% on a square element makes a perfect circle.",
    },
    {
      id: "mt-17",
      moduleSlug: "css3",
      moduleLabel: "CSS3",
      question: "Which position value shifts an element visually with top/left while keeping its original space in the flow?",
      options: [
        "relative",
        "fixed",
        "static",
        "absolute",
      ],
      answerIndex: 0,
      explanation:
        "A relative element is offset from where it would be, and other elements still treat it as being in its original spot.",
    },
    {
      id: "mt-18",
      moduleSlug: "css3",
      moduleLabel: "CSS3",
      question: "What does justify-content: space-between do in a row flex container?",
      options: [
        "Stretches every item so together they fill the whole row",
        "Adds equal space around every item, including both outer edges",
        "First item at the start, last at the end, equal gaps between",
        "Packs all the items together in the center of the row",
      ],
      answerIndex: 2,
      explanation:
        "space-between leaves no space at the edges; space-around and space-evenly do add space there.",
    },
    {
      id: "mt-19",
      moduleSlug: "css3",
      moduleLabel: "CSS3",
      question: "Which selector creates zebra stripes by styling every odd table row?",
      options: [
        "tr:odd",
        "tr::nth(odd)",
        "tr:nth-child(odd)",
        "tr:first-child(odd)",
      ],
      answerIndex: 2,
      explanation:
        ":nth-child() accepts odd, even, or formulas like 2n+1, and counts among siblings.",
    },
    {
      id: "mt-20",
      moduleSlug: "css3",
      moduleLabel: "CSS3",
      question: "Which pseudo-class styles an input while it has keyboard or mouse focus?",
      options: [
        "::focus",
        ":hover",
        ":active",
        ":focus",
      ],
      answerIndex: 3,
      explanation:
        ":focus applies while an element is focused. Never remove focus outlines without giving a visible replacement.",
    },
    {
      id: "rv-javascript-1",
      moduleSlug: "javascript",
      moduleLabel: "JavaScript",
      question: "What does \"html,css,js\".split(\",\") return?",
      options: [
        "[\"html\", \"css\", \"js\"]",
        "[\"html,css,js\"]",
        "3",
        "[\"h\", \"t\", \"m\", \"l\", ...]",
      ],
      answerIndex: 0,
      explanation:
        "split() breaks a string into an array at each separator. join(\",\") does the reverse.",
    },
    {
      id: "rv-javascript-2",
      moduleSlug: "javascript",
      moduleLabel: "JavaScript",
      question: "Which expression generates a random integer from 1 to 100?",
      options: [
        "Math.random(1, 100)",
        "Math.floor(Math.random() * 100) + 1",
        "Math.round(Math.random() * 100)",
        "Math.ceil(Math.random()) * 100",
      ],
      answerIndex: 1,
      explanation:
        "Math.random() returns a number in [0, 1). Multiply by 100, round down with Math.floor, then add 1 to shift the range to 1–100 (JS Lecture 1, Slides 28 and 38).",
    },
    {
      id: "rv-javascript-3",
      moduleSlug: "javascript",
      moduleLabel: "JavaScript",
      question: "What does NaN === NaN return, and how do the slides check for NaN?",
      options: [
        "true; use value === NaN",
        "false; use isNaN(value)",
        "false; use typeof value === \"NaN\"",
        "true; use value == NaN",
      ],
      answerIndex: 1,
      explanation:
        "NaN is never equal to itself, so equality checks can't detect it. Use isNaN() (JS Lecture 1, Slide 29).",
    },
    {
      id: "rv-javascript-4",
      moduleSlug: "javascript",
      moduleLabel: "JavaScript",
      question: "Given const name = \"Sara\"; const gpa = 3.8;, what does const s = { name, gpa }; create?",
      options: [
        "[\"Sara\", 3.8]",
        "A SyntaxError",
        "{ name: \"name\", gpa: \"gpa\" }",
        "{ name: \"Sara\", gpa: 3.8 }",
      ],
      answerIndex: 3,
      explanation:
        "Shorthand properties use the variable's name as the key and its value as the value.",
    },
    {
      id: "rv-javascript-5",
      moduleSlug: "javascript",
      moduleLabel: "JavaScript",
      question: "After const c = { code: \"WEB101\", credits: 3 }; delete c.credits;, what is Object.keys(c).length?",
      options: [
        "1",
        "2",
        "0",
        "undefined",
      ],
      answerIndex: 0,
      explanation:
        "delete removes a property completely, and Object.keys() lists only the remaining own keys.",
    },
    {
      id: "rv-javascript-6",
      moduleSlug: "javascript",
      moduleLabel: "JavaScript",
      question: "What does this log? let x = 1; function f() { let x = 2; return x; } console.log(f(), x);",
      options: [
        "2 1",
        "2 2",
        "1 1",
        "1 2",
      ],
      answerIndex: 0,
      explanation:
        "The inner x shadows the outer one only inside f, so the outer x is unchanged.",
    },
    {
      id: "mt-21",
      moduleSlug: "javascript",
      moduleLabel: "JavaScript",
      question: "What does typeof NaN return?",
      options: [
        "\"number\"",
        "\"undefined\"",
        "\"object\"",
        "\"NaN\"",
      ],
      answerIndex: 0,
      explanation:
        "NaN (\"Not a Number\") is a special numeric value. Check for it with Number.isNaN().",
    },
    {
      id: "mt-22",
      moduleSlug: "javascript",
      moduleLabel: "JavaScript",
      question: "let a = prompt(\"First number\"); let b = prompt(\"Second number\"); The user types 5 and 3. What does a + b give?",
      options: [
        "8",
        "\"53\"",
        "NaN",
        "An error",
      ],
      answerIndex: 1,
      explanation:
        "prompt() always returns a string (or null), so + concatenates. Wrap each value in Number() to add them (JS Lecture 1, Slides 31–32).",
    },
    {
      id: "mt-23",
      moduleSlug: "javascript",
      moduleLabel: "JavaScript",
      question: "After let a = 5; let b = a++;, what are a and b?",
      options: [
        "a is 6 and b is 6",
        "a is 6 and b is 5",
        "a is 5 and b is 5",
        "a is 5 and b is 6",
      ],
      answerIndex: 1,
      explanation:
        "Post-increment (a++) returns the old value and then increases a. Pre-increment (++a) increases first and returns the new value.",
    },
    {
      id: "mt-24",
      moduleSlug: "javascript",
      moduleLabel: "JavaScript",
      question: "Given const label = score >= 60 ? \"Pass\" : \"Fail\"; with score = 59, what is label?",
      options: [
        "undefined",
        "\"Pass\"",
        "true",
        "\"Fail\"",
      ],
      answerIndex: 3,
      explanation:
        "The ternary returns the value after : when the condition is false.",
    },
    {
      id: "mt-25",
      moduleSlug: "javascript",
      moduleLabel: "JavaScript",
      question: "What does \"  web101  \".trim().toUpperCase() return?",
      options: [
        "An error, because string methods cannot be chained",
        "\"  WEB101  \"",
        "\"web101\"",
        "\"WEB101\"",
      ],
      answerIndex: 3,
      explanation:
        "trim() removes surrounding whitespace and toUpperCase() returns an upper-case copy. Strings are immutable, so each method returns a new string.",
    },
    {
      id: "mt-26",
      moduleSlug: "javascript",
      moduleLabel: "JavaScript",
      question: "What does [\"html\", \"css\", \"js\"].indexOf(\"react\") return?",
      options: [
        "null",
        "undefined",
        "-1",
        "3",
      ],
      answerIndex: 2,
      explanation:
        "indexOf returns the index of the first match, or -1 when the value is not found. includes() returns true or false instead.",
    },
    {
      id: "mt-27",
      moduleSlug: "javascript",
      moduleLabel: "JavaScript",
      question: "How many times does console.log run in for (let i = 0; i < 3; i++) { for (let j = 0; j < 2; j++) { console.log(i, j); } }?",
      options: [
        "6",
        "3",
        "5",
        "2",
      ],
      answerIndex: 0,
      explanation:
        "The inner loop runs 2 times for each of the 3 outer iterations: 3 × 2 = 6.",
    },
    {
      id: "mt-28",
      moduleSlug: "javascript",
      moduleLabel: "JavaScript",
      question: "Which expression checks whether the object user has an email key?",
      options: [
        "\"email\" in user",
        "user.contains(\"email\")",
        "user.has(\"email\")",
        "user[\"email\"] === true",
      ],
      answerIndex: 0,
      explanation:
        "The in operator checks whether a key exists (Object.hasOwn(user, \"email\") also works). Map objects use .has(), not plain objects.",
    },
    {
      id: "mt-29",
      moduleSlug: "javascript",
      moduleLabel: "JavaScript",
      question: "What does document.querySelector(\".card\") return?",
      options: [
        "It throws an error when no element matches",
        "The first matching element, or null if none matches",
        "An array of every element with class card",
        "A NodeList containing all matching elements",
      ],
      answerIndex: 1,
      explanation:
        "querySelector returns one element. Use querySelectorAll for every match.",
    },
    {
      id: "mt-30",
      moduleSlug: "javascript",
      moduleLabel: "JavaScript",
      question: "A <button> inside a <div> has a click listener, and so does the <div>. When the button is clicked, what happens?",
      options: [
        "Only the div's listener runs, not the button's",
        "The div's listener runs first, then the button's",
        "The button's listener runs first, then the div's",
        "Only the button's listener runs, not the div's",
      ],
      answerIndex: 2,
      explanation:
        "Events bubble from the target up through its ancestors unless e.stopPropagation() is called.",
    },
    {
      id: "rv-react-1",
      moduleSlug: "react",
      moduleLabel: "React",
      question: "How should a component show \"No courses found\" when the courses array is empty?",
      options: [
        "{courses.length === 0 ? <p>No courses found</p> : <ul>{courses.map(...)}</ul>}",
        "{courses.map(c => <li key={c.id}>{c.title}</li>) || <p>No courses found</p>}",
        "{courses ? <ul>{courses.map(...)}</ul> : <p>No courses found</p>}",
        "{!courses && <p>No courses found</p>}{courses && <ul>{courses.map(...)}</ul>}",
      ],
      answerIndex: 0,
      explanation:
        "An empty array is truthy, so !courses never catches it. Compare the length explicitly to render an empty state.",
    },
    {
      id: "rv-react-2",
      moduleSlug: "react",
      moduleLabel: "React",
      question: "How do you add the class \"active\" only when isActive is true?",
      options: [
        "className=\"tab {isActive ? active : ''}\"",
        "className={isActive ? \"tab active\" : \"tab\"}",
        "style=\"active: isActive\"",
        "class={isActive && \"active\"}",
      ],
      answerIndex: 1,
      explanation:
        "className accepts any expression, so a ternary or a template literal can build the class string.",
    },
    {
      id: "rv-react-3",
      moduleSlug: "react",
      moduleLabel: "React",
      question: "How do you disable a submit button until the email field has been filled in?",
      options: [
        "<button type=\"submit\" if={email !== \"\"}>Send</button>",
        "<button type=\"submit\" disabled=\"email.trim() === ''\">Send</button>",
        "<button type=\"submit\" onClick={disable(email)}>Send</button>",
        "<button type=\"submit\" disabled={email.trim() === \"\"}>Send</button>",
      ],
      answerIndex: 3,
      explanation:
        "Boolean props accept expressions. A value derived from state keeps the button in sync on every render.",
    },
    {
      id: "rv-react-4",
      moduleSlug: "react",
      moduleLabel: "React",
      question: "What does navigate(-1) do in React Router v6?",
      options: [
        "It goes back one step in history",
        "It reloads the current page",
        "It navigates to the URL \"/-1\"",
        "It goes back to the home page",
      ],
      answerIndex: 0,
      explanation:
        "The function from useNavigate accepts either a path or a number of history steps (-1 back, 1 forward).",
    },
    {
      id: "rv-react-5",
      moduleSlug: "react",
      moduleLabel: "React",
      question: "Why add the end prop to <NavLink to=\"/\" end>?",
      options: [
        "To place the link at the far end of the navbar, after every other link",
        "To end the user's session when they click the Home link in the navbar",
        "So the link is only active on exactly \"/\", not on every URL that starts with \"/\"",
        "To stop React Router from navigating when the link is clicked twice",
      ],
      answerIndex: 2,
      explanation:
        "Without end, a NavLink is active for its path and every nested path, so the home link would always look active.",
    },
    {
      id: "rv-react-6",
      moduleSlug: "react",
      moduleLabel: "React",
      question: "How does React pass props to a function component?",
      options: [
        "As one object, usually destructured",
        "As separate positional arguments",
        "As an array of strings",
        "Through global variables",
      ],
      answerIndex: 0,
      explanation:
        "<Card title=\"SWE\" credits={3} /> calls Card({ title: \"SWE\", credits: 3 }).",
    },
    {
      id: "rv-react-7",
      moduleSlug: "react",
      moduleLabel: "React",
      question: "A button calls setCount(count + 1) three times in one click handler. count was 0. What is count after the re-render?",
      options: [
        "3",
        "1",
        "0",
        "It throws an error",
      ],
      answerIndex: 1,
      explanation:
        "Each call reads the same count (0) from this render, so all three schedule 0 + 1. Use the functional form setCount((prev) => prev + 1) when the new value depends on the old one.",
    },
    {
      id: "rv-react-8",
      moduleSlug: "react",
      moduleLabel: "React",
      question: "Which update adds a new course to the courses state array correctly?",
      options: [
        "courses.push(newCourse); setCourses(courses);",
        "setCourses([...courses, newCourse]);",
        "courses[courses.length] = newCourse;",
        "setCourses(courses.concat).push(newCourse);",
      ],
      answerIndex: 1,
      explanation:
        "State must be replaced, never mutated. Spreading into a NEW array gives React a new reference, so it knows to re-render. push() changes the same array, so React may skip the update.",
    },
    {
      id: "rv-react-9",
      moduleSlug: "react",
      moduleLabel: "React",
      question: "A SearchBar and a CourseList are siblings, and the list must filter by what is typed in the search bar. Where should the query state live?",
      options: [
        "Inside SearchBar only",
        "Inside CourseList only",
        "In their closest common parent, passed down as props",
        "In a global variable outside React",
      ],
      answerIndex: 2,
      explanation:
        "Lifting state up: the parent owns the query, passes it down to both, and gives SearchBar a callback (onSearch) to change it. One source of truth, no syncing.",
    },
    {
      id: "rv-react-10",
      moduleSlug: "react",
      moduleLabel: "React",
      question: "What makes an <input> a CONTROLLED input in React?",
      options: [
        "It has a name attribute",
        "Its value comes from state and onChange updates that state",
        "It is inside a <form> element",
        "It uses defaultValue",
      ],
      answerIndex: 1,
      explanation:
        "value={name} + onChange={(e) => setName(e.target.value)} means React state is the single source of truth for what the field shows.",
    },
    {
      id: "rv-react-11",
      moduleSlug: "react",
      moduleLabel: "React",
      question: "What does the {count > 0 && <Badge count={count} />} pattern protect against, compared with {count && <Badge />}?",
      options: [
        "Nothing — they behave the same",
        "Rendering a stray 0 on the page when count is 0",
        "Rendering the badge twice",
        "A missing key warning",
      ],
      answerIndex: 1,
      explanation:
        "With count && ..., when count is 0 the expression evaluates to 0, and React renders the number 0. A real boolean (count > 0) renders nothing when false.",
    },
    {
      id: "rv-react-12",
      moduleSlug: "react",
      moduleLabel: "React",
      question: "useEffect(() => { ... }, [userId]) — when does this effect run?",
      options: [
        "Only once, before the first render",
        "After every render",
        "After the first render and again whenever userId changes",
        "Only when the component unmounts",
      ],
      answerIndex: 2,
      explanation:
        "The dependency array lists the values the effect uses. React runs it after mounting, then re-runs it only when one of those values changes. [] means “once after mount”.",
    },
    {
      id: "rv-react-13",
      moduleSlug: "react",
      moduleLabel: "React",
      question: "Why return () => clearInterval(id) from an effect that starts a setInterval?",
      options: [
        "To make the interval run faster",
        "So the timer stops when the component unmounts or the effect re-runs",
        "Because effects must always return a value",
        "To restart the interval immediately",
      ],
      answerIndex: 1,
      explanation:
        "The cleanup function runs before the effect re-runs and when the component unmounts. Without it, the interval keeps running in the background (a memory leak) and may update state that no longer exists.",
    },
    {
      id: "rv-react-14",
      moduleSlug: "react",
      moduleLabel: "React",
      question: "A user clicks User 1, then quickly User 2. Why does the fetch effect use an AbortController and return () => controller.abort()?",
      options: [
        "To make both requests finish faster",
        "So the older, slower request cannot overwrite the newer user’s data",
        "Because fetch requires a signal",
        "To retry the request automatically",
      ],
      answerIndex: 1,
      explanation:
        "When userId changes, the cleanup aborts the previous request. Its late response is ignored (AbortError), so the screen never shows stale data from a race condition.",
    },
    {
      id: "rv-react-15",
      moduleSlug: "react",
      moduleLabel: "React",
      question: "What problem does the Context API solve?",
      options: [
        "Making components render faster",
        "Passing the same data through many layers of components that do not use it (prop drilling)",
        "Fetching data from an API",
        "Replacing useState in every component",
      ],
      answerIndex: 1,
      explanation:
        "A Provider shares a value with every component below it; any of them can read it with useContext (or a custom hook like useAuth) without props being threaded through each level.",
    },
    {
      id: "rv-react-16",
      moduleSlug: "react",
      moduleLabel: "React",
      question: "On the route path=\"courses/:id\", the URL is /courses/101. What does const { id } = useParams() give you?",
      options: [
        "The number 381",
        "The string \"381\"",
        "An object { id: 381 }",
        "undefined, because params are only for query strings",
      ],
      answerIndex: 1,
      explanation:
        "URL parameters are always strings. Convert with Number(id) before comparing to numeric ids, otherwise c.id === id is false (381 !== \"381\").",
    },
    {
      id: "rv-nodejs-1",
      moduleSlug: "nodejs",
      moduleLabel: "Node.js",
      question: "What does npm init -y do?",
      options: [
        "It installs every dependency listed",
        "It starts the server with default settings",
        "It creates a package.json file with default values",
        "It deletes and rebuilds node_modules",
      ],
      answerIndex: 2,
      explanation:
        "package.json records the project's name, scripts and dependencies. The -y flag accepts all the defaults.",
    },
    {
      id: "rv-nodejs-2",
      moduleSlug: "nodejs",
      moduleLabel: "Node.js",
      question: "In package.json, what does \"express\": \"^4.18.2\" allow npm to install?",
      options: [
        "Any version at all, including 5.x and later",
        "Any 4.x.x version from 4.18.2, but not 5.0.0",
        "Only versions below 4.18.2, never newer ones",
        "Exactly 4.18.2, with no updates of any kind",
      ],
      answerIndex: 1,
      explanation:
        "Semantic versioning is MAJOR.MINOR.PATCH. The caret allows non-breaking updates within the same major version.",
    },
    {
      id: "rv-nodejs-3",
      moduleSlug: "nodejs",
      moduleLabel: "Node.js",
      question: "What does nodemon do during development?",
      options: [
        "Installs missing npm packages automatically",
        "Connects the server to MongoDB on startup",
        "Restarts the server when you save a file",
        "Bundles the React app for production",
      ],
      answerIndex: 2,
      explanation:
        "nodemon watches your files and restarts Node on save, so you don't have to stop and rerun node index.js (Lecture 10, Slides 23–24).",
    },
    {
      id: "rv-nodejs-4",
      moduleSlug: "nodejs",
      moduleLabel: "Node.js",
      question: "In config/db.js, why call process.exit(1) when mongoose.connect() fails?",
      options: [
        "To restart the MongoDB server",
        "To clear the database and retry",
        "To keep retrying the connection",
        "The app can't run without it",
      ],
      answerIndex: 3,
      explanation:
        "Exit code 1 signals failure, so hosting platforms and tools like nodemon can report the crash or restart the process.",
    },
    {
      id: "rv-nodejs-5",
      moduleSlug: "nodejs",
      moduleLabel: "Node.js",
      question: "Which pair maps SQL terms to MongoDB terms correctly?",
      options: [
        "Row → schema, and table → model",
        "Table → document, and row → field",
        "Database → collection, and column → table",
        "Table → collection, and row → document",
      ],
      answerIndex: 3,
      explanation:
        "A collection holds documents, which are JSON-like objects whose keys are fields (similar to columns).",
    },
    {
      id: "rv-nodejs-6",
      moduleSlug: "nodejs",
      moduleLabel: "Node.js",
      question: "What is the difference between 4xx and 5xx status codes?",
      options: [
        "4xx is a client error; 5xx is a server error",
        "5xx is only used for authentication",
        "4xx is for success and 5xx is for redirects",
        "They mean the same thing",
      ],
      answerIndex: 0,
      explanation:
        "For example, 400, 401, 403 and 404 are client errors, while 500 signals an unexpected failure on the server.",
    },
    {
      id: "rv-nodejs-7",
      moduleSlug: "nodejs",
      moduleLabel: "Node.js",
      question: "Why is fs.readFile(path, callback) preferred over fs.readFileSync(path) inside a running web server?",
      options: [
        "readFile returns the data faster",
        "readFile does not block the event loop, so other requests keep being served while the file is read",
        "readFileSync cannot read text files",
        "readFile does not need a file path",
      ],
      answerIndex: 1,
      explanation:
        "Node runs JavaScript on a single thread. A synchronous read freezes that thread until the disk answers; the asynchronous version hands the work off and runs your callback when the data is ready.",
    },
    {
      id: "rv-nodejs-8",
      moduleSlug: "nodejs",
      moduleLabel: "Node.js",
      question: "utils/math.js ends with module.exports = { add, subtract };. How does another file use add?",
      options: [
        "import add from \"./utils/math\";",
        "const { add } = require(\"./utils/math\");",
        "const add = require(\"add\");",
        "require(\"./utils/math\").default.add",
      ],
      answerIndex: 1,
      explanation:
        "require() returns whatever was assigned to module.exports — here an object — so you can destructure it. Local modules need a relative path starting with ./ or ../.",
    },
    {
      id: "rv-nodejs-9",
      moduleSlug: "nodejs",
      moduleLabel: "Node.js",
      question: "Inside routes/courseRoutes.js (mounted with app.use(\"/api/courses\", router)), which line handles GET /api/courses/5?",
      options: [
        "router.get(\"/api/courses/:id\", ...)",
        "router.get(\"/:id\", ...)",
        "router.get(\"/courses/:id\", ...)",
        "app.get(\"/:id\", ...)",
      ],
      answerIndex: 1,
      explanation:
        "Paths inside a router are relative to its mount point. Writing the full prefix again would create /api/courses/api/courses/:id.",
    },
    {
      id: "rv-nodejs-10",
      moduleSlug: "nodejs",
      moduleLabel: "Node.js",
      question: "A POST route destructures const { title } = req.body; and crashes with “Cannot destructure property of undefined”. What is the most likely cause?",
      options: [
        "The route should be GET",
        "app.use(express.json()) is missing or registered after the routes",
        "title is a reserved word",
        "The client sent too many fields",
      ],
      answerIndex: 1,
      explanation:
        "express.json() reads the JSON body and fills req.body. Without it (or if it runs after the route), req.body is undefined.",
    },
    {
      id: "rv-nodejs-11",
      moduleSlug: "nodejs",
      moduleLabel: "Node.js",
      question: "A custom logger middleware logs every request, but now every request hangs forever. What did it most likely forget?",
      options: [
        "To call next()",
        "To return a value",
        "To use async",
        "To call res.status(200)",
      ],
      answerIndex: 0,
      explanation:
        "Middleware must either send a response or call next() to pass control to the next function. Doing neither leaves the request waiting forever.",
    },
    {
      id: "rv-nodejs-12",
      moduleSlug: "nodejs",
      moduleLabel: "Node.js",
      question: "How does Express know that (err, req, res, next) => { ... } is an error-handling middleware?",
      options: [
        "Its variable name must be errorHandler",
        "It has exactly four parameters",
        "It must be registered with app.error()",
        "It must throw an error itself",
      ],
      answerIndex: 1,
      explanation:
        "Express checks the function’s parameter count. Four parameters mark it as an error handler, which is skipped for normal requests and reached only via next(err).",
    },
    {
      id: "rv-nodejs-13",
      moduleSlug: "nodejs",
      moduleLabel: "Node.js",
      question: "In Express 4, an async route does await Course.findById(id) and the database throws. There is no try/catch. What happens?",
      options: [
        "Express automatically sends a 500 response",
        "The error is passed to the global error handler",
        "The promise rejects unhandled and the request hangs with no response",
        "The server restarts",
      ],
      answerIndex: 2,
      explanation:
        "Express 4 does not catch rejected promises from async handlers. Wrap the body in try/catch and call next(err) so the global error handler can answer.",
    },
    {
      id: "rv-nodejs-14",
      moduleSlug: "nodejs",
      moduleLabel: "Node.js",
      question: "Why is cors({ origin: process.env.FRONTEND_URL }) safer than cors() with no options?",
      options: [
        "It makes requests faster",
        "Only the listed frontend origin may read responses in a browser, instead of every website",
        "It encrypts the response",
        "It blocks Postman requests",
      ],
      answerIndex: 1,
      explanation:
        "Plain cors() sends Access-Control-Allow-Origin: *, letting any site’s JavaScript read the API’s responses. A whitelist limits that to your own frontend. (CORS is enforced by browsers, not by tools like Postman.)",
    },
    {
      id: "rv-nodejs-15",
      moduleSlug: "nodejs",
      moduleLabel: "Node.js",
      question: "A logged-in student calls an admin-only route. protect accepts their token, then isAdmin rejects them. Which status code should isAdmin send?",
      options: [
        "401 Unauthorized",
        "403 Forbidden",
        "404 Not Found",
        "400 Bad Request",
      ],
      answerIndex: 1,
      explanation:
        "401 means “we don’t know who you are” (no/invalid token). 403 means “we know who you are, but you are not allowed”. Authentication comes first, authorization second.",
    },
    {
      id: "rv-nodejs-16",
      moduleSlug: "nodejs",
      moduleLabel: "Node.js",
      question: "Why does the password field in the User schema use select: false?",
      options: [
        "So the password is not saved to the database",
        "So normal queries do not return the password hash; the login route asks for it with .select(\"+password\")",
        "So the password cannot be changed",
        "So bcrypt skips hashing it",
      ],
      answerIndex: 1,
      explanation:
        "The hash is still stored, but find(), findById() and friends leave it out by default, so it is never accidentally sent in an API response.",
    },
  ],
};
