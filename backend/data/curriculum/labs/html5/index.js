// labs/html5/index.js — HTML5 module labs (Lectures 1–3).
// Each lab: a story, short steps (hints, not answers), and — behind the "Show solution" button —
// the detailed walkthrough plus the reference solution. Code lives in ./<lab-id>/starter|solution.
const { labFiles } = require('../loadLab');

module.exports = [
  {
    id: 'lab-html-l1',
    lectureId: 'html-l1',
    number: 'Lab 1',
    lectureNumber: 'Lecture 1',
    title: 'Semantic Personal Profile & Accessible Landmarks',
    estimatedTime: '20 min',
    mode: 'html',
    concepts: ['semantic landmarks', 'heading hierarchy', 'skip link', 'anchor links', 'secure external links', 'mailto: & tel:'],
    story: [
      "Welcome to your first week on the **College of Computing Student Web Team**. Your first ticket looks simple: Saad, a senior SWE student, needs his portfolio page fixed before the career fair on Thursday.",
      "The page *looks* fine in the preview — but open it with a screen reader or a keyboard and it falls apart. Everything is built from generic `<div>`s, there is no way to skip the navigation, the GitHub link opens a new tab without protection, and recruiters can't tap to email or call him.",
      "Your job is to turn this page into one a browser, a search engine and an assistive technology can all *understand*. Edit the code in the middle panel — the preview on the right updates as you type, and links you click are reported in the Console tab.",
    ],
    steps: [
      "Give keyboard users a way to jump straight to the main content, and make sure it lands on the right element.",
      "Let visitors jump to the **Projects** section from the navigation.",
      "Add Saad's GitHub link so it opens in a new tab **safely**.",
      "Each project is a self-contained piece of content — give it the right element and keep the heading levels in order.",
      "Make the footer contact details tappable: one link that starts an email, one that starts a call.",
    ],
    files: labFiles('html5', 'lab-html-l1', ['index.html']),
    walkthrough: [
      "Add `<a class=\"skip-link\" href=\"#main\">Skip to main content</a>` at the very top and ensure `<main id=\"main\">` carries the matching `id` *(without `#`!)*.",
      "Inside `<nav aria-label=\"Profile sections\">`, add an internal anchor link `<a href=\"#projects\">Jump to Projects</a>` that scrolls to `<section id=\"projects\">`.",
      "Add a secure external GitHub link using `target=\"_blank\"` AND `rel=\"noopener noreferrer\"` so `window.opener` cannot be hijacked.",
      "Wrap each project showcase inside a semantic `<article>` with an `<h3>` title *(preserving `h1 → h2 → h3` hierarchy)* rather than generic `<div>` tags.",
      "Inside `<footer>`, add working `mailto:` and `tel:` contact links for the student.",
    ],
    pitfalls: [
      "The `#` goes ONLY in `href=\"#projects\"`, while the `<section>` gets `id=\"projects\"`.",
      "Every `target=\"_blank\"` link requires `rel=\"noopener noreferrer\"`.",
      "Use `<article>` for self-contained project cards inside `<section id=\"projects\">`.",
    ],
  },
  {
    id: 'lab-html-l2',
    lectureId: 'html-l2',
    number: 'Lab 2',
    lectureNumber: 'Lecture 2',
    title: 'Product Showcase with Nested Lists, Responsive Media & Accessible Table',
    estimatedTime: '25 min',
    mode: 'html',
    concepts: ['nested lists', 'description lists', '<figure> + srcset', 'accessible tables', '<video> + <track>', 'HTML entities'],
    story: [
      "The **College of Computing Innovation Lab** is launching a *Smart Lab Kit* that students can borrow for IoT projects, and the team lead has asked you to build its product page.",
      "Marketing sent a messy brief: a feature list with sub-features, a glossary of technical terms, one product photo that must stay sharp on phones *and* big screens, a benchmark table that screen-reader users must be able to navigate cell by cell, and a short demo video for students who prefer Arabic captions.",
      "Each of those needs a different HTML structure — and choosing the right one is the whole point of this lab. Build the page piece by piece and watch it come together in the preview.",
    ],
    steps: [
      "Put the **Sensors** and **Connectivity** sub-features *inside* the Hardware item, not next to it.",
      "Show the product photo in a `<figure>` with a caption, and let the browser pick the right image size for the screen.",
      "Build the benchmark table so every header cell says whether it labels a column or a row — and give the table a title.",
      "Embed the demo video with controls, a fallback message, and an Arabic captions track.",
      "Finish the footer with a price in euros and the copyright sign — using entities, not pasted symbols.",
    ],
    files: labFiles('html5', 'lab-html-l2', ['index.html']),
    walkthrough: [
      "Complete the nested feature `<ul>` so the inner sub-list (`Sensors`, `Connectivity`) is nested **inside** the `Hardware` `<li>` element.",
      "Add a `<figure>` containing an `<img>` with `alt`, `srcset`, and `sizes=\"(max-width: 600px) 90vw, 600px\"`, followed by a `<figcaption>`.",
      "Build an accessible product rating `<table>` starting with `<caption>Benchmark Ratings</caption>`, `<thead>` with `<th scope=\"col\">`, and `<tbody>` rows using `<th scope=\"row\">`.",
      "Embed a `<video controls preload=\"metadata\">` player with a `<source type=\"video/mp4\">` and an Arabic `<track kind=\"captions\" srclang=\"ar\">` placeholder plus fallback text.",
      "Add a footer line using HTML entities (`&euro;` and `&copy;`) separated by a thematic `<hr />`.",
    ],
    pitfalls: [
      "A nested `<ul>` must sit INSIDE an `<li>` — never directly inside another `<ul>`.",
      "`<caption>` must be the FIRST child of `<table>`.",
      "Text between `<video>` and `</video>` is only shown by browsers that cannot play video.",
    ],
  },
  {
    id: 'lab-html-l3',
    lectureId: 'html-l3',
    number: 'Lab 3',
    lectureNumber: 'Lecture 3',
    title: 'Graduation Project Proposal Form & Live Validation',
    estimatedTime: '30 min',
    mode: 'html',
    concepts: ['<label for>', 'input types', 'pattern & required', '<fieldset> + radios', 'aria-describedby', 'setCustomValidity()'],
    story: [
      "Every semester the SWE department collects graduation-project proposals by email — and every semester half of them are missing a student ID, have the wrong team size, or are three pages long.",
      "The department head wants an online **Project Proposal Form** that refuses bad input *before* it is sent. No server code yet: everything you need is already built into HTML5 — input types, `required`, `pattern`, length limits — plus a few lines of JavaScript for the messages.",
      "Fill the form in the preview as you build it. Try to break it: a 7-digit ID, an empty email, a 600-character idea. When the browser lets the form through, the Console tab shows exactly what would have been submitted.",
    ],
    steps: [
      "Connect every control to a visible label, and give every control a `name` (that is what gets submitted).",
      "Make the student ID accept exactly 9 digits, point it at its help text, and show your own friendly error message.",
      "Add the email, the submission date and a team-size dropdown — all required.",
      "Group the three project-track radio buttons so they behave as one question.",
      "Limit the idea to 500 characters with a live counter, and require the terms checkbox.",
    ],
    files: labFiles('html5', 'lab-html-l3', ['index.html']),
    walkthrough: [
      "Bind every `<input>`, `<select>`, and `<textarea>` to a programmatic `<label>` and include `name=\"...\"` keys on all controls.",
      "Configure `studentId` with `pattern=\"[0-9]{9}\"`, `minlength=\"9\"`, `maxlength=\"9\"`, `aria-describedby=\"id-help\"`, and a JS `input` listener calling `setCustomValidity(\"\")` before enforcing `/^\\d{9}$/`.",
      "Add `<input type=\"email\" required>`, `<input type=\"date\" required>`, and a `<select name=\"teamSize\">` dropdown (`3`, `4`, or `5` members).",
      "Group `Frontend`, `Backend`, and `Full-Stack` radio buttons inside `<fieldset>` + `<legend>Project Track</legend>` sharing `name=\"track\"`.",
      "Add `<textarea id=\"idea\" name=\"idea\" maxlength=\"500\" required>` with a live `0/500` JavaScript character counter plus a required terms `<input type=\"checkbox\">`.",
    ],
    pitfalls: [
      "A `<label for=\"x\">` only works when the control has `id=\"x\"` — `name` is not enough.",
      "Radio buttons are grouped by sharing the SAME `name`; give each a different `value`.",
      "Call `setCustomValidity(\"\")` first on every input event, or the field stays invalid forever.",
    ],
  },
];
