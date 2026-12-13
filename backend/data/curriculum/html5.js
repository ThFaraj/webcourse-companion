// backend/data/curriculum/html5.js — Complete Full-Slide HTML5 Module (All 3 Decks / 95 Slides + 3 Dedicated Labs)

module.exports = {
  slug: 'html5',
  title: 'HTML5 Foundations, Media & Forms',
  shortLabel: 'HTML5',
  accent: '#004475',
  lecturesLabel: 'Lectures 1–3 (All 3 Decks · 95 Slides)',
  summary:
    'Master every slide of HTML5: browser-server HTTP lifecycle, standards-mode skeletons, semantic landmarks, accessible lists, responsive media, relational tables, and native client-side form validation.',
  // Short bullet points shown on the home-page module card
  highlights: [
    'Document structure, semantic landmarks & accessible links',
    'Lists, responsive images, data tables & captioned media',
    'Accessible forms with native client-side validation',
    'How browsers load pages over HTTP in standards mode',
  ],
  lectures: [
    // =========================================================================
    // LECTURE 1 — lecture1-html5-foundations.pdf (32 Slides)
    // =========================================================================
    {
      id: 'html-l1',
      labId: 'lab-html-l1',
      number: 'Lecture 1',
      totalSlides: 32,
      title: 'HTML5 Foundations and Document Structure',
      subtitle:
        'Browser-server cycle, living standards, doctype, head vs body, DOM nesting, links, semantic landmarks, and skip links',
      sections: [
        {
          slideRef: 'Slides 1–4',
          heading: '1. Course Foundations & Learning Outcomes',
          body: 'Unit 1 establishes **engineering-grade HTML5** as the structural backbone of modern web applications — focusing on *valid markup*, *maintainable semantic structure*, *accessibility*, and *Search Engine Optimization (SEO)* right from day one.',
          bullets: [
            '**Request/Response mastery:** explain the complete *browser-to-server HTTP lifecycle* from URL entry to pixel rendering.',
            '**Standards-compliant authoring:** build valid HTML5 documents from scratch using **W3C validation** and clean DOM trees.',
            '**Semantic architecture:** structure pages with meaningful landmarks rather than unmaintainable `<div>` soup.',
            '**Early quality:** bake *keyboard accessibility* and *SEO metadata* into every page before writing CSS or JavaScript.',
          ],
        },
        {
          slideRef: 'Slide 5',
          heading: '2. From Internet Infrastructure to Web Applications',
          body: 'The **Internet** and the **Web** are distinct architectural layers. In this course, our focus goes beyond static brochures to *engineering robust, maintainable full-stack web applications*.',
          table: {
            columns: ['Layer / Pillar', 'Core Protocols & Technologies', 'Role in Web Engineering'],
            rows: [
              [
                '**Internet**',
                '`IP` *(Internet Protocol)*, routing, `TCP` transport',
                'Global hardware & packet-routing network infrastructure connecting machines worldwide.',
              ],
              [
                '**The Web**',
                '`HTTP` / `HTTPS`, `URLs`, browsers, web servers',
                'Application-layer service running *on top of* the Internet to exchange hypertext & APIs.',
              ],
              [
                '**Frontend Trio**',
                '`HTML` *(structure)* + `CSS` *(presentation)* + `JS` *(behavior)*',
                'Complementary client-side layers — always keep structure, styling, and logic cleanly separated.',
              ],
            ],
          },
        },
        {
          slideRef: 'Slide 6',
          heading: '3. How a Browser Loads and Renders a Web Page',
          body: 'Every visit to a URL such as `https://www.example.edu/` follows a deterministic **4-step client-server cycle** between the **User**, the **Browser**, and the **Web Server**.',
          code: `// 4-Step Browser-Server Page Load Pipeline (Slide 6)
// [User] ──(1. Open URL)──▶ [Browser] ──(2. HTTP Request)──▶ [Web Server]
// [Browser] ◀──(4. Rendered Page)── [Browser Engine] ◀──(3. HTML, CSS, JS)── [Web Server]

GET / HTTP/1.1
Host: www.example.edu
Accept: text/html`,
          bullets: [
            '**Step 1 — Open URL:** the user types or clicks a `URL` *(Uniform Resource Locator)* in the address bar.',
            '**Step 2 — HTTP Request:** the browser resolves DNS and sends an `HTTP` / `HTTPS` request to the target server.',
            '**Step 3 — Server Response:** the web server responds with the `HTML` document, triggering follow-up requests for `CSS` and `JS` assets.',
            '**Step 4 — Parse & Render:** the browser parses HTML into the **DOM tree**, applies CSS rules, executes scripts, and paints the rendered page.',
          ],
        },
        {
          slideRef: 'Slides 7–8',
          heading: '4. Living Standards (WHATWG) & Authoring Workflow',
          body: 'HTML is no longer versioned as static snapshots — it is a **living standard** continuously maintained by the **WHATWG** *(Web Hypertext Application Technology Working Group)*. Professional teams pair standards mode with disciplined authoring tools.',
          bullets: [
            '**Progressive enhancement:** guarantee that *core content and forms remain usable* everywhere, then layer modern enhancements after checking browser compatibility.',
            '**Core toolchain:** **VS Code** *(authoring)* + **Browser DevTools** *(Elements, Network & Accessibility inspection)* + **W3C Validator**.',
            '**Three mandatory engineering checks:** verify *syntax validity*, *accessibility compliance*, and *load performance* on every feature.',
            '**Version control discipline:** use small, atomic **Git commits** and structured *peer code reviews* rather than giant unreviewed file dumps.',
          ],
        },
        {
          slideRef: 'Slides 10–11',
          heading: '5. Minimal Valid HTML5 Skeleton & Role of <!DOCTYPE html>',
          body: 'Every compliant HTML5 document begins on **line 1** with `<!doctype html>` *(case-insensitive, typically written `<!DOCTYPE html>`)*. Its sole job is to switch the browser into **standards mode**.',
          code: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1"
    />
    <title>My First Page</title>
  </head>
  <body>
    <h1>Welcome to HTML5</h1>
  </body>
</html>`,
          bullets: [
            '**Standards mode vs. Quirks mode:** omitting `<!doctype html>` forces browsers into legacy *quirks mode*, causing unpredictable CSS box-sizing and cross-browser layout bugs.',
            '**Root language (`lang="en"`):** declares the primary human language so *screen readers load the right voice profile* and search engines index accurately.',
            '**Character encoding (`charset="utf-8"`):** prevents garbled text across English, Arabic, math symbols, and emojis.',
            '**Mobile viewport meta:** `width=device-width, initial-scale=1` instructs mobile browsers to match the device screen width instead of zooming out to a 980px desktop canvas.',
          ],
          callout: {
            type: 'warning',
            title: 'Quirks Mode Exam Trap',
            text: '<!DOCTYPE html> is NOT an HTML tag and does NOT fetch a DTD file over the network — it is a browser switch instruction that guarantees predictable CSS rendering in standards mode.',
          },
        },
        {
          slideRef: 'Slide 12',
          heading: '6. Conceptual Split: <head> vs. <body>',
          body: 'A clean HTML document strictly separates **machine/browser configuration** (`<head>`) from **visible, interactive user content** (`<body>`) so tooling and teammates always know where every element belongs.',
          table: {
            columns: ['Document Region', 'What Goes Inside', 'User Visibility & Purpose'],
            rows: [
              [
                '`<head>`',
                '`<meta charset>`, `<meta viewport>`, `<title>`, `<link rel="stylesheet">`, metadata',
                '**Not rendered in the page canvas** *(except `<title>` on the browser tab)*; configures how browsers, search engines, and social cards interpret and optimize the document.',
              ],
              [
                '`<body>`',
                'Landmarks (`<header>`, `<main>`, `<footer>`), headings, links, media, tables, forms',
                '**Visible & interactive canvas** containing everything users read, navigate, click, and submit.',
              ],
            ],
          },
        },
        {
          slideRef: 'Slides 13–14',
          heading: '7. Comments, Readability & Valid DOM Tree Nesting',
          body: 'HTML elements form an in-memory parent/child hierarchy called the **Document Object Model (DOM)**. Proper LIFO *(last-opened, first-closed)* nesting and concise comments keep that tree predictable.',
          code: `<body>
  <!-- Primary navigation for semester resources -->
  <nav>
    <a href="/syllabus.html">Syllabus</a>
    <a href="/labs.html">Labs</a>
  </nav>

  <article>
    <h2>Release Notes</h2>
    <p>Version 2.1 published for student testing.</p>
  </article>
</body>`,
          bullets: [
            '**Document intent, never secrets:** `<!-- comments -->` explain structural choices to teammates, but they are **shipped in plain text** to every browser (`View Page Source`) — *never* leave API keys, passwords, or internal URLs inside HTML comments!',
            '**Valid DOM nesting:** close inner tags before outer tags (`<article><h2>...</h2><p>...</p></article>`). Crossed or invalid nesting *(like putting a `<section>` inside a `<p>`)* forces the parser to auto-repair the DOM, breaking CSS selectors and screen readers.',
          ],
        },
        {
          slideRef: 'Slide 15',
          heading: '8. W3C Validation Workflow & Continuous Integration',
          body: 'Treat HTML syntax errors just like compiler errors. Validating markup *before* debugging CSS layouts or JavaScript DOM queries saves hours of wasted troubleshooting.',
          bullets: [
            '**Validate during development:** run pages through the **W3C Markup Validation Service** (`validator.w3.org`) whenever changing page templates.',
            '**Debug order rule:** *always* fix unclosed tags, duplicate `id` values, and illegal nesting **before** investigating broken CSS Flexbox/Grid or `querySelector` bugs.',
            '**Automate in CI:** add HTML validation checks to **Continuous Integration (CI)** pipelines on team projects for a cleaner DOM and zero cross-browser surprises.',
          ],
        },
        {
          slideRef: 'Slides 17–18',
          heading: '9. Heading Hierarchy (h1–h6) & Inline Text Semantics',
          body: 'Headings (`<h1>` through `<h6>`) model **document outline depth**, *never* visual font size. Likewise, `<strong>` and `<em>` communicate semantic meaning to assistive technologies beyond bold or italic pixels.',
          code: `<h1>Web Development Course</h1>
<h2>Unit 2: HTML5</h2>
<h3>Lecture 1: Foundations</h3>

<p>
  HTML gives <strong>importance</strong> and
  <em>stress emphasis</em> semantic meaning beyond visual style.
</p>`,
          bullets: [
            '**Sequential outline:** step down one level at a time (`h1` → `h2` → `h3`). Need smaller text on an `<h2>`? Change `font-size` in CSS rather than jumping to `<h5>`!',
            '**`<strong>` vs. `<b>`:** `<strong>` marks *high importance, urgency, or seriousness*; `<b>` is purely stylistic offset without extra importance.',
            '**`<em>` vs. `<i>`:** `<em>` adds *vocal stress emphasis* that changes sentence nuance (`I *must* submit today`), while `<i>` marks technical terms or foreign phrases.',
          ],
        },
        {
          slideRef: 'Slides 19–20',
          heading: '10. Absolute vs. Relative URLs & Secure External Linking',
          body: 'Anchor elements (`<a href="...">`) power hypertext navigation across external domains and internal project routes. Opening third-party tabs requires explicit security attributes.',
          code: `<!-- Absolute URL: points to an external domain -->
<a href="https://developer.mozilla.org/">MDN Docs</a>

<!-- Relative URL: navigates within the current project -->
<a href="labs/week1.html">Week 1 Lab</a>

<!-- Secure new-tab external link (Slide 20) -->
<a
  href="https://example.org"
  target="_blank"
  rel="noopener noreferrer"
>
  Open reference
</a>`,
          bullets: [
            '**Absolute URLs** include protocol + host (`https://developer.mozilla.org/`) for external sites; **relative URLs** (`labs/week1.html`, `/syllabus.html`) resolve relative to your current site so staging and production work identically.',
            'Exam Trap: Whenever you use `target="_blank"`, ALWAYS pair it with `rel="noopener noreferrer"` to block **tabnabbing** (`window.opener` hijacking) and prevent `Referer` header privacy leaks!',
          ],
        },
        {
          slideRef: 'Slides 21–23',
          heading: '11. Action Links (mailto:, tel:) & Internal Page Anchors (#id)',
          body: 'Beyond web pages, `<a href>` delegates directly to native device mail/phone apps via URI schemes and scrolls smoothly to in-page sections via fragment identifiers (`#section-id`).',
          code: `<!-- Email & Telephone URI schemes (Slide 21) -->
<a href="mailto:instructor@example.edu">Contact instructor</a>
<a href="tel:+966 11 555 0100">Call course office</a>

<!-- Internal Page Anchor Jump (Slides 22–23) -->
<a href="#grading">Jump to grading</a>
<!-- ... long syllabus content ... -->
<h2 id="grading">Grading Policy</h2>`,
          bullets: [
            '**`mailto:` & `tel:`:** trigger the user’s email client (`To: instructor@example.edu`) or mobile dialer (`+966 11 555 0100`) automatically.',
            '**Internal anchors:** attach a unique `id="grading"` to the target heading or section, then link to `href="#grading"` *(resulting URL: `/syllabus#grading`)*.',
            'Exam Trap: Put the `#` symbol ONLY inside `href="#grading"`, NEVER inside `id="grading"` — writing `id="#grading"` breaks anchor scrolling!',
          ],
        },
        {
          slideRef: 'Slides 25–26',
          heading: '12. Semantic Page Regions & Why Semantics Matter in SWE',
          body: 'HTML5 provides dedicated **landmark elements** that replace generic `<div id="header">` wrappers, giving assistive technology, search engines, and teammates an instant map of your layout.',
          code: `<body>
  <header>...</header>
  <nav>...</nav>
  <main>
    <section>...</section>
    <article>...</article>
  </main>
  <footer>...</footer>
</body>`,
          table: {
            columns: ['Semantic Element', 'ARIA Landmark Role', 'Correct Engineering Usage'],
            rows: [
              ['`<header>`', '`banner` *(when top-level)*', 'Introductory site branding, course title, or article header.'],
              ['`<nav>`', '`navigation`', 'Primary or secondary groups of navigation links (`aria-label` if multiple).'],
              ['`<main>`', '`main`', '**Unique primary content** of the document *(only ONE visible `<main>` per page)*.'],
              ['`<section>`', '`region` *(when titled)*', 'Thematic grouping of related content, almost always introduced by a heading (`<h2>`).'],
              ['`<article>`', '`article`', 'Self-contained, independently reusable item *(announcement card, blog post, comment)*.'],
              ['`<footer>`', '`contentinfo` *(top-level)*', 'Copyright, institutional info, and secondary footer links.'],
            ],
          },
        },
        {
          slideRef: 'Slide 27',
          heading: '13. Skip Links & DevTools Accessibility Tree',
          body: 'Keyboard-only and screen-reader users shouldn’t have to press `Tab` through 20 navbar links on every single page load. Placing a **Skip Link** as the very first focusable element inside `<body>` lets them jump straight to `<main id="main">`.',
          code: `<body>
  <a class="skip-link" href="#main">Skip to main content</a>
  <header>...</header>
  <nav>...</nav>
  <main id="main">...</main>
  <footer>...</footer>
</body>`,
          bullets: [
            '**DevTools inspection:** open Chrome/Firefox **DevTools → Elements → Accessibility Tree** to verify exposed landmarks: `banner` (`header`), `navigation` (`nav`), `main`, and `contentinfo` (`footer`).',
            '**UX pattern:** visually hide `.skip-link` off-screen until it receives `:focus`, then display it prominently at the top corner when `Tab` is pressed.',
          ],
        },
        {
          slideRef: 'Slides 28, 30 & 32',
          heading: '14. Common Pitfalls & Pre-Commit HTML Code Review Checklist',
          body: 'Before opening a Pull Request or moving on to CSS styling, run every HTML file through the **Lecture 1 Code Review Checklist** and eliminate the four classic anti-patterns.',
          bullets: [
            'Avoid **multiple unrelated `<h1>` headings** competing within the same document context.',
            'Never attach click handlers to a plain `<div>` (`<div onclick="...">`) — use a real `<button type="button">` so Enter/Space keys and screen readers work natively!',
            'Never skip `alt` text on informative images or `<label>` elements on form controls.',
            'Avoid overusing `style="..."` inline attributes instead of maintainable external CSS stylesheets.',
            '**4-Point PR Checklist (Slide 30):** *(1)* Is the document W3C-valid and semantic? *(2)* Are links descriptive *(not "click here")* and secure (`noopener noreferrer`)? *(3)* Does `Tab` keyboard-only navigation reach every control? *(4)* Are `<meta charset>`, `<meta viewport>`, `<title>`, and `<html lang>` present?',
          ],
        },
      ],
      summary: [
        '**Web vs. Internet:** the Internet handles `IP/TCP` packet routing, while the Web runs `HTTP/HTTPS` + `URLs` + `HTML/CSS/JS` at the application layer.',
        '**Standards mode skeleton:** always include `<!DOCTYPE html>`, `<html lang="en">`, `<meta charset="UTF-8">`, `<meta name="viewport" ...>`, and `<title>` inside `<head>`.',
        '**Meaningful links:** pair `target="_blank"` with `rel="noopener noreferrer"`, use `mailto:` / `tel:` for contact actions, and point `href="#id"` to `id="..."` *(never `id="#..."`)*.',
        '**Semantic landmarks & accessibility:** structure layouts with `<header>`, `<nav>`, `<main>` *(unique)*, `<section>`, `<article>`, `<footer>`, and a top `<a class="skip-link" href="#main">` link.',
      ],
      quiz: [
        {
          id: 'hl1-q1',
          question: 'What happens if you omit <!DOCTYPE html> from line 1 of an HTML document?',
          options: [
            'The browser refuses to render the file and shows an HTTP 500 error to the visitor instead',
            'The browser falls back into legacy quirks mode, causing inconsistent CSS box-sizing and layout behavior',
            'The browser renders normally, but every external link stops working until the doctype is added',
            'The browser automatically disables JavaScript and blocks all <script> tags on the page',
          ],
          answerIndex: 1,
          explanation:
            '<!DOCTYPE html> switches modern browsers into standards mode; omitting it triggers quirks mode to mimic 1990s rendering bugs.',
        },
        {
          id: 'hl1-q2',
          question: 'Which attribute pair MUST accompany target="_blank" on external links for security and privacy?',
          options: [
            'alt="external link"',
            'target="_self" method="post"',
            'rel="noopener noreferrer"',
            'rel="external nofollow"',
          ],
          answerIndex: 2,
          explanation:
            'rel="noopener noreferrer" blocks the newly opened tab from accessing window.opener (tabnabbing) and hides referrer headers.',
        },
        {
          id: 'hl1-q3',
          question: 'Which markup correctly creates an internal page jump to a Grading Policy heading?',
          options: [
            '<a href="#grading">Jump</a> ... <h2 id="grading">Grading Policy</h2>',
            '<a href="grading">Jump</a> ... <h2 id="#grading">Grading Policy</h2>',
            '<a id="#grading">Jump</a> ... <h2 href="grading">Grading Policy</h2>',
            '<link src="#grading">Jump</link>',
          ],
          answerIndex: 0,
          explanation:
            'The # fragment prefix belongs ONLY in href="#grading", while the target element carries id="grading" without #.',
        },
        {
          id: 'hl1-q4',
          question: 'In the browser Accessibility Tree, why should you add <a class="skip-link" href="#main"> as the first child of <body>?',
          options: [
            'To preload CSS files faster on mobile networks',
            'So keyboard users can jump straight to <main>',
            'Because W3C rejects pages without at least five links',
            'To replace the <title> element inside <head>',
          ],
          answerIndex: 1,
          explanation:
            'Skip links let keyboard-only users press Tab once and jump directly to the main landmark instead of tabbing through every menu link.',
        },
        {
          id: 'hl1-q5',
          question: 'Which element belongs inside <head> rather than <body>?',
          options: [
            '<nav aria-label="Primary navigation links for the site">',
            '<footer class="site-footer">© 2026 College of Computing</footer>',
            '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
            '<main id="main" class="page-content container">',
          ],
          answerIndex: 2,
          explanation:
            '<head> holds page metadata (charset, viewport, <title>, stylesheet links). Visible content and landmarks such as <nav>, <main>, and <footer> belong inside <body>.',
        },
      ],
    },

    // =========================================================================
    // LECTURE 2 — lecture2-content-models-media-tables.pdf (31 Slides)
    // =========================================================================
    {
      id: 'html-l2',
      labId: 'lab-html-l2',
      number: 'Lecture 2',
      totalSlides: 31,
      title: 'Lists, Media, and Data Presentation',
      subtitle:
        'Unordered/ordered/definition lists, modern image formats, responsive srcset/sizes, semantic tables, spans, entities, and accessible audio/video',
      sections: [
        {
          slideRef: 'Slides 1–5',
          heading: '1. Learning Outcomes & Choosing the Right List Element',
          body: 'Lists encode **structural relationships** between items — never pick a list tag merely for bullets or indentation! Choose between `<ul>`, `<ol>`, and `<dl>` strictly by whether sequence or term-definition pairing carries meaning.',
          table: {
            columns: ['List Element', 'Child Elements Allowed', 'When to Use (Slide 5)'],
            rows: [
              [
                '`<ul>` *(Unordered List)*',
                'Only `<li>` direct children',
                'Unordered facts, feature bullets, navigation links, tags *(swapping item order does NOT change meaning)*.',
              ],
              [
                '`<ol>` *(Ordered List)*',
                'Only `<li>` direct children',
                'Deployment procedures, ranked leaderboards, recipe/setup steps *(sequence strictly matters)*.',
              ],
              [
                '`<dl>` *(Definition List)*',
                '`<dt>` *(term)* + `<dd>` *(description)*',
                'Technical glossaries, specifications, metadata key-value pairs.',
              ],
            ],
          },
        },
        {
          slideRef: 'Slides 6–7',
          heading: '2. Ordered Checklists & Properly Nested Hierarchy Lists',
          body: 'Use `<ol>` for numbered workflows and nest inner lists **inside an existing `<li>` element** *(never as a direct sibling of `<li>` inside `<ul>`)* to model tree hierarchies cleanly.',
          code: `<!-- Ordered procedure (Slide 6) -->
<h2>Deployment Checklist</h2>
<ol>
  <li>Run tests</li>
  <li>Build assets</li>
  <li>Deploy to staging</li>
</ol>

<!-- Valid nested list hierarchy — inner <ul> sits INSIDE <li> (Slide 7) -->
<ul>
  <li>Frontend
    <ul>
      <li>HTML templates</li>
      <li>CSS components</li>
    </ul>
  </li>
</ul>`,
          callout: {
            type: 'warning',
            title: 'Nested List Exam Trap',
            text: 'Writing <ul><li>Frontend</li><ul><li>HTML</li></ul></ul> is INVALID HTML5! Only <li> elements may be direct children of <ul> or <ol> — always place the nested <ul> inside the parent <li> before its closing </li> tag.',
          },
        },
        {
          slideRef: 'Slide 8',
          heading: '3. Definition Lists (<dl>, <dt>, <dd>) for Technical Glossaries',
          body: 'When presenting technical vocabulary or key-value specs, `<dl>` binds each **definition term (`<dt>`)** to one or more **definition descriptions (`<dd>`)** semantically.',
          code: `<dl>
  <dt>DOM</dt>
  <dd>
    In-memory representation of the document tree.
  </dd>
  <dt>WHATWG</dt>
  <dd>
    Standards body maintaining HTML as a living specification.
  </dd>
</dl>`,
          bullets: [
            '**Flexible pairing:** a single `<dt>` can be followed by multiple `<dd>` explanations, or multiple synonymous `<dt>` terms can share one `<dd>`.',
          ],
        },
        {
          slideRef: 'Slide 10',
          heading: '4. Choosing Modern Web Image Formats (PNG, JPEG, WebP, AVIF, SVG)',
          body: 'Images are often the **heaviest part of a page**. Matching each asset to the right image format directly improves loading speed and visual sharpness.',
          table: {
            columns: ['Format', 'Compression / Type', 'Best SWE Use Case'],
            rows: [
              ['`PNG` *(Portable Network Graphics)*', 'Lossless raster + alpha transparency', 'UI screenshots, sharp badges, graphics needing crisp transparent edges.'],
              ['`JPEG` *(Joint Photographic Experts Group)*', 'Lossy raster *(no transparency)*', 'Complex photographs and real-world camera scenes *(legacy universal baseline)*.'],
              ['`WebP` / `AVIF`', 'Next-gen high-efficiency compression', 'Primary web delivery for photos & hero banners — **better compression** than JPEG/PNG for faster loading'],
              ['`SVG` *(Scalable Vector Graphics)*', 'XML-based mathematical vectors', 'Icons, logos, architecture diagrams — infinitely sharp at any zoom and stylable via CSS.'],
            ],
          },
        },
        {
          slideRef: 'Slides 11–13',
          heading: '5. Accessible Figures (<figure>), Good Alt Text & Image Links',
          body: 'Pair standalone illustrations with `<figure>` and `<figcaption>`, craft purposeful `alt` text, and describe the **destination** whenever wrapping an `<img>` inside an `<a>` link.',
          code: `<!-- Semantic Figure + Caption (Slide 11) -->
<figure>
  <img
    src="team-photo.webp"
    alt="project team"
    width="720"
  />
  <figcaption>Team presenting Sprint 2.</figcaption>
</figure>

<!-- Clickable Image Hyperlink — alt describes the ACTION/TARGET! (Slide 13) -->
<a href="project-showcase.html">
  <img src="thumb.webp" alt="Open project showcase" />
</a>`,
          bullets: [
            '**Describe purpose, not every pixel (Slide 12):** keep `alt` concise and meaningful (`alt="project team"`).',
            '**Decorative images:** use an **empty `alt=""`** *(do NOT delete the `alt` attribute!)* so screen readers skip decorative dividers silently instead of reading out the ugly filename `"divider-blue-v2.png"`.',
            '**Avoid redundancy:** never start `alt` with `"Image of..."` or `"Picture of..."` — screen readers already announce that the element is an image!',
            '**Clickable images:** when an `<img>` is the sole child of `<a href="...">`, its `alt` text acts as the **link label** (`alt="Open project showcase"`).',
          ],
        },
        {
          slideRef: 'Slides 14–15',
          heading: '6. Responsive Images with srcset and sizes (Core Web Vitals)',
          body: 'Serving a 1200px desktop hero image to a 390px phone wastes bandwidth and hurts **Core Web Vitals (LCP)**. Combining `srcset` *(available image widths `w`)* with `sizes` *(rendered slot width per viewport)* lets the browser download the smallest crisp file automatically.',
          code: `<img
  src="hero-800.jpg"
  srcset="
    hero-480.jpg 480w,
    hero-800.jpg 800w,
    hero-1200.jpg 1200w
  "
  sizes="(max-width: 600px) 90vw, 800px"
  alt="Dashboard hero"
/>`,
          bullets: [
            '**How the browser decides:** on a mobile screen (`<= 600px`), `sizes` tells the browser the image will occupy `90vw` → it picks `hero-480.jpg`. On a high-DPI desktop screen, it picks `hero-1200.jpg`.',
            '**Always keep `src`:** `src="hero-800.jpg"` acts as the mandatory fallback for older user agents.',
          ],
        },
        {
          slideRef: 'Slides 17–18',
          heading: '7. Semantic Data Tables (<table>, <caption>, <thead>, <tbody>)',
          body: 'Use HTML `<table>` **exclusively for relational rows-and-columns datasets** *(grades, schedules, pricing matrices)*. Never use tables for page layout — CSS Flexbox and Grid own page layout!',
          code: `<table>
  <caption>Lab Scores</caption>
  <thead>
    <tr>
      <th>Student</th>
      <th>Lab 1</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Reem</td>
      <td>9/10</td>
    </tr>
  </tbody>
</table>`,
          bullets: [
            '**`<caption>` first:** `<caption>` must be the **very first child** inside `<table>` to give both sighted and screen-reader users a clear dataset title.',
            '**Structural sections:** group column headers in `<thead>`, data rows in `<tbody>`, and optional summary totals in `<tfoot>`.',
          ],
        },
        {
          slideRef: 'Slides 19–20',
          heading: '8. Complex Spans (rowspan, colspan) & Screen-Reader scope',
          body: 'Multi-level headers merge cells vertically with `rowspan` or horizontally with `colspan`, while `scope="col"` and `scope="row"` explicitly bind headers to data cells for assistive technology.',
          code: `<!-- Merging cells across rows & columns (Slide 19) -->
<table>
  <caption>Sprint Velocity Report</caption>
  <thead>
    <tr>
      <th rowspan="2" scope="col">Team</th>
      <th colspan="2" scope="colgroup">Sprint Velocity</th>
    </tr>
    <tr>
      <th scope="col">Planned</th>
      <th scope="col">Done</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Alpha</th>
      <td>42</td>
      <td>39</td>
    </tr>
  </tbody>
</table>`,
          bullets: [
            '**`rowspan="2"`** stretches `Team` vertically across 2 header rows *(so row 2 omits that first cell!)*.',
            '**`colspan="2"`** stretches `Sprint Velocity` horizontally across `Planned` and `Done`.',
            '**Screen reader announcement (Slide 20):** adding `scope="col"` on column headers and `scope="row"` on row headers lets assistive tools announce *"Row Reem, column Lab 1: 9 out of 10"* instead of reading blind numbers.',
          ],
        },
        {
          slideRef: 'Slides 22–24',
          heading: '9. UTF-8 Encoding, Character Entities, <hr /> & Modern Spacing',
          body: 'With `UTF-8` active, you can type Arabic and international symbols directly, reserving **HTML character entities** primarily for characters that clash with HTML syntax (`<`, `>`, `&`) or quick typographic symbols.',
          code: `<p>Use &lt;section&gt; &amp; &lt;article&gt; for semantic layout.</p>
<p>Tuition fee: 1200 &euro;</p>
<hr />
<p>&copy; 2026 College of Computing</p>`,
          table: {
            columns: ['Entity', 'Rendered Symbol', 'Why / When Required'],
            rows: [
              ['`&lt;` / `&gt;`', '`<` / `>`', '**Mandatory** when displaying literal angle brackets in text so HTML doesn’t parse them as tags.'],
              ['`&amp;`', '`&`', '**Mandatory** when writing literal ampersands that could look like an entity start.'],
              ['`&copy;` / `&euro;`', '`©` / `€`', 'Convenient named entities for copyright and currency symbols (`UTF-8` literals also work).'],
            ],
          },
          bullets: [
            '**`<hr />`** marks a *thematic break* between paragraphs/topics; **never stack `<br><br><br>`** to fake vertical margins — use CSS `margin` and `gap` instead (Slide 24)!',
          ],
        },
        {
          slideRef: 'Slides 25–27, 30 & 31',
          heading: '10. Accessible HTML5 <video> & <audio> Elements + Common Errors',
          body: 'HTML5 embeds native media without plugins via `<video>` and `<audio>`, supporting multiple codec `<source>` fallbacks and synchronized `<track>` WebVTT captions.',
          code: `<!-- Accessible Video with preload + Arabic WebVTT captions (Slide 25) -->
<video controls width="720" preload="metadata">
  <source src="demo.mp4" type="video/mp4" />
  <track
    kind="captions"
    src="demo-ar.vtt"
    srclang="ar"
    label="Arabic"
  />
  Sorry, your browser does not support embedded video.
</video>

<!-- Multi-codec Audio Player (Slide 26) -->
<audio controls>
  <source src="intro.ogg" type="audio/ogg" />
  <source src="intro.mp3" type="audio/mpeg" />
  Your browser does not support audio playback.
</audio>`,
          bullets: [
            '**Media accessibility rules (Slide 27):** always provide `<track kind="captions">` for videos and text transcripts for podcasts; **never autoplay media with sound**; always expose native `controls` and fallback text.',
            'Exam Trap: Three most common student deductions (Slide 30) — *(1)* missing `alt` on informative images, *(2)* styling `<td>` bold instead of using real `<th scope="col">`, and *(3)* misusing `<ul>` purely to indent paragraphs.',
          ],
        },
      ],
      summary: [
        '**List semantics:** `<ul>` for unordered sets, `<ol>` for sequential steps, `<dl>` (`<dt>` + `<dd>`) for glossaries — and nest sub-lists *inside* `<li>`.',
        '**Images & responsiveness:** pick `WebP`/`AVIF` for photos and `SVG` for icons, write purposeful `alt` text (`alt=""` if decorative), and pair `srcset` + `sizes` for adaptive mobile loading.',
        '**Accessible data tables:** reserve `<table>` for relational data with `<caption>`, `<thead>`, `<tbody>`, `rowspan`/`colspan`, and `<th scope="col|row">`.',
        '**Entities & native media:** escape `<`, `>`, `&` as `&lt;`, `&gt;`, `&amp;`, avoid `<br>` layout hacks, and include `controls`, `<source>`, and `<track kind="captions">` on `<video>`/`<audio>`.',
      ],
      quiz: [
        {
          id: 'hl2-q1',
          question: 'How should you set the alt attribute on a purely decorative background flourish <img>?',
          options: [
            'Delete the alt attribute completely so the HTML stays shorter',
            'Set an empty alt="" so screen readers skip the decorative image silently',
            'Set alt="decorative image png" so screen readers know its type',
            'Set role="heading" so screen readers treat it as a section title',
          ],
          answerIndex: 1,
          explanation:
            'Omitting alt makes screen readers read the raw image filename aloud; empty alt="" explicitly marks the image as decorative.',
        },
        {
          id: 'hl2-q2',
          question: 'Where MUST a nested <ul> be placed inside an outer unordered list to be valid HTML5?',
          options: [
            'Directly inside the outer <ul>, between two sibling <li> elements',
            'Inside the parent <li> element, right before its closing </li> tag',
            'Inside a <caption> element placed right after the outer <ul>',
            'Inside a separate <ol> that wraps the outer <ul> as its parent',
          ],
          answerIndex: 1,
          explanation:
            'Only <li> elements are valid direct children of <ul> or <ol>; nested lists always live inside an <li>.',
        },
        {
          id: 'hl2-q3',
          question: 'Which HTML attribute ties a <th> table header to its column or row cells for screen readers?',
          options: [
            'scope="col" / scope="row"',
            'rel="col" / rel="row"',
            'headers="top" / span="all"',
            'srcset="480w" / sizes="col"',
          ],
          answerIndex: 0,
          explanation:
            'scope="col" and scope="row" allow screen readers to announce both the row and column headers for every data cell.',
        },
        {
          id: 'hl2-q4',
          question: 'Which element inside <video controls> provides synchronized closed captions (e.g., Arabic .vtt subtitles)?',
          options: [
            '<figcaption kind="captions" src="demo-ar.vtt" lang="ar" />',
            '<track kind="captions" src="demo-ar.vtt" srclang="ar" />',
            '<meta name="captions" content="demo-ar.vtt" lang="ar" />',
            '<source kind="subtitles" src="demo-ar.vtt" type="text" />',
          ],
          answerIndex: 1,
          explanation:
            '<track kind="captions" src="..." srclang="..."> loads WebVTT subtitle/caption tracks into native HTML5 video players.',
        },
        {
          id: 'hl2-q5',
          question: 'Which image format is the best choice for a crisp logo or icon that must scale to any size without blurring?',
          options: [
            'PNG',
            'AVIF',
            'SVG',
            'JPEG',
          ],
          answerIndex: 2,
          explanation:
            'SVG is a vector format, so it stays sharp at every resolution. JPEG, PNG, WebP, and AVIF are raster (pixel) formats that blur when enlarged.',
        },
      ],
    },

    // =========================================================================
    // LECTURE 3 — lecture3-forms-validation.pdf (32 Slides)
    // =========================================================================
    {
      id: 'html-l3',
      labId: 'lab-html-l3',
      number: 'Lecture 3',
      totalSlides: 32,
      title: 'HTML5 Forms and Client-Side Validation',
      subtitle:
        'GET vs POST, multipart uploads, semantic input types, pattern/length constraints, fieldset, Constraint Validation API, ARIA, fetch JSON, and form security',
      sections: [
        {
          slideRef: 'Slides 1–6',
          heading: '1. Why Forms Matter & The Accessible Form Skeleton',
          body: 'Forms are the **primary user-to-system data channel** in web applications. Poorly engineered forms cause high user error rates, abandoned sign-ups, and security holes. Every form begins with three non-negotiable pieces: `<form>`, `<label for>`, and `<button type="submit">`.',
          code: `<form action="/register" method="post">
  <label for="name">Name</label>
  <input id="name" name="name" type="text" />
  <button type="submit">Create account</button>
</form>`,
          bullets: [
            '**`for` ↔ `id` binding:** `<label for="name">` links programmatically to `<input id="name">` — clicking the label focuses the input *(larger tap target!)* and screen readers announce `"Name, edit text"`.',
            '**`id` vs. `name`:** `id` is unique in the DOM *(for `<label for>` and JS/CSS)*, whereas **`name="name"` is the payload key** sent to the server! An input without `name` is silently omitted from traditional form submissions.',
          ],
        },
        {
          slideRef: 'Slide 7',
          heading: '2. HTTP GET vs. POST Form Submissions',
          body: 'Choosing `method="get"` vs. `method="post"` dictates *where* user input travels across HTTP and whether the URL can be safely bookmarked or shared.',
          code: `<!-- GET: appends ?q=html5 to the visible URL -->
<form action="/search" method="get">
  <input name="q" value="html5" />
</form>
<!-- Resulting address bar: https://www.example.edu/search?q=html5 -->`,
          table: {
            columns: ['Aspect', 'method="get"', 'method="post"'],
            rows: [
              ['**Where data travels**', 'Appended to the URL query string (`?q=html5`)', 'Inside the HTTP **request body** *(not visible in the URL)*'],
              ['**Browser history & logs**', 'Saved in URL bar, bookmarks, history & proxy logs', 'Not exposed in the URL or bookmarkable query string'],
              ['**Correct use cases**', 'Idempotent reads: search boxes, course filters, pagination', 'Logins, passwords, creating/updating database records, file uploads'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Never Use GET for Passwords or State Changes',
            text: 'Sending a login form via GET leaks the password directly into the browser address bar (?password=secret123), browser history, Referer headers, and server access logs!',
          },
        },
        {
          slideRef: 'Slides 8–9',
          heading: '3. Essential <form> Attributes & Multipart File Uploads',
          body: 'Configure `<form>` behavior explicitly with `action`, `method`, `enctype`, `autocomplete`, `accept-charset`, and `novalidate` *(reserved strictly for custom JS validation UIs)*.',
          code: `<!-- Binary PDF Upload Form (Slide 9) -->
<form
  action="/submit-report"
  method="post"
  enctype="multipart/form-data"
  accept-charset="utf-8"
>
  <label for="report">Upload report (PDF)</label>
  <input
    id="report"
    name="report"
    type="file"
    accept="application/pdf"
  />
  <button type="submit">Upload PDF</button>
</form>`,
          bullets: [
            '**`enctype="multipart/form-data"`:** **mandatory** whenever a form contains `<input type="file">`, alongside `method="post"`. Without it, only the filename string is sent, never the file bytes!',
            '**`accept="application/pdf"`:** filters the OS file picker to PDFs *(remember to still verify MIME type & file size on the backend!)*.',
            '**`autocomplete`** helps password managers and autofill speed up legitimate user entry; **`novalidate`** disables native browser bubbles only when your own accessible JS error summary replaces them.',
          ],
        },
        {
          slideRef: 'Slides 11–12',
          heading: '4. Semantic HTML5 Input Types & Mobile Keyboards',
          body: 'Replacing generic `type="text"` with specific HTML5 input types gives users **tailored mobile virtual keyboards** (`@` key for email, numeric pad for phone) and **free format validation** before data ever hits your API.',
          code: `<label for="email">University Email</label>
<input id="email" name="email" type="email" placeholder="name@example.edu" required />

<label for="start">Project Start Date</label>
<input id="start" name="start" type="date" />

<label for="repo">GitHub Repository URL</label>
<input id="repo" name="repo" type="url" placeholder="https://github.com/..." />

<label for="phone">Contact Mobile</label>
<input id="phone" name="phone" type="tel" />

<label for="members">Team Size (2–5)</label>
<input id="members" name="members" type="number" min="2" max="5" />`,
          bullets: [
            '**`type="email"` & `type="url"`:** automatically check `@`/domain syntax and `https://` scheme validity.',
            '**`type="date"` & `type="number"`:** render native calendar pickers and numeric steppers constrained by `min`, `max`, and `step`.',
          ],
        },
        {
          slideRef: 'Slide 13',
          heading: '5. Native Constraints: required, pattern, minlength & maxlength',
          body: 'Enforce domain-specific formats — such as a **9-digit Student ID** — declaratively in HTML using regular expression `pattern` and length bounds.',
          code: `<label for="studentId">9-Digit Student ID</label>
<input
  id="studentId"
  name="studentId"
  type="text"
  pattern="[0-9]{9}"
  minlength="9"
  maxlength="9"
  title="Enter your 9-digit Student ID (e.g., 443101234)"
  required
/>`,
          bullets: [
            '**How `pattern` works:** anchored implicitly to the entire input value (`^(?:[0-9]{9})$`). Entering `44123` blocks submission with *"Please match the requested format"*.',
            '**Pair `pattern` with `title`:** browsers include your `title="..."` hint inside the native validation message so users know how to fix the error.',
          ],
        },
        {
          slideRef: 'Slides 14–16',
          heading: '6. Checkboxes, Radio Groups, <select>, <textarea> & <fieldset>',
          body: 'Selection controls, multi-line text areas, and grouped radio choices rely on shared `name` attributes and `<fieldset>` + `<legend>` accessibility containers.',
          code: `<!-- Checkbox, Select & Textarea with maxlength (Slides 14–15) -->
<label>
  <input type="checkbox" id="terms" name="terms" required />
  I accept the academic integrity policy
</label>

<label for="teamSize">Team Size</label>
<select id="teamSize" name="teamSize">
  <option value="3">3 members</option>
  <option value="4">4 members</option>
</select>

<label for="idea">Project Idea (max 500 chars)</label>
<textarea id="idea" name="idea" rows="5" maxlength="500"></textarea>

<!-- Accessible Radio Button Group using <fieldset> + <legend> (Slide 16) -->
<fieldset>
  <legend>Contact Preference</legend>
  <label>
    <input type="radio" name="contact" value="email" checked /> Email
  </label>
  <label>
    <input type="radio" name="contact" value="phone" /> Phone
  </label>
</fieldset>`,
          bullets: [
            '**Radio mutual exclusion:** radio buttons become a single pick-one group when they share the **exact same `name="contact"`** *(each carry distinct `value="email"` / `value="phone"` and unique `id`s if needed)*.',
            '**`<fieldset>` + `<legend>`:** announces the group prompt (*"Contact Preference"*) before reading individual `"Email"` or `"Phone"` radio labels.',
          ],
        },
        {
          slideRef: 'Slides 18–20',
          heading: '7. Native Constraint Validation API, CSS :valid/:invalid & setCustomValidity()',
          body: 'Browsers continuously track every control’s `ValidityState`, exposing CSS pseudo-classes (`:valid`, `:invalid`) and JavaScript hooks (`checkValidity()`, `reportValidity()`, `setCustomValidity()`).',
          code: `/* CSS Validation Feedback (Slide 19) */
input:invalid {
  border: 2px solid #b00020;
}
input:valid {
  border: 2px solid #00695c;
}`,
          bullets: [
            '**`el.checkValidity()`** returns `true`/`false` silently; **`el.reportValidity()`** returns `true`/`false` *and* displays the validation bubble to the user.',
            '**`el.setCustomValidity(msg)` (Slide 20):** passing a non-empty string (`"Student ID must be 9 digits."`) marks the field **invalid** with that custom message; **critical rule:** always reset `el.setCustomValidity("")` at the start of the `input` listener so valid edits can pass again!',
          ],
        },
        {
          slideRef: 'Slides 20–23',
          heading: '8. Custom Validation JS, Error UX Rules & aria-describedby',
          body: 'Great form engineering combines clear **action-oriented error messages**, preserved user inputs, and programmatic **ARIA (`aria-describedby`)** links between fields and helper/error text.',
          code: `<!-- Linking helper/requirement text via aria-describedby (Slide 22) -->
<label for="pw">Password</label>
<input
  id="pw"
  name="password"
  type="password"
  minlength="8"
  aria-describedby="pw-help"
  required
/>
<p id="pw-help">Minimum 8 characters.</p>

<script>
  // Custom Validation Message Pattern (Slide 20)
  const idInput = document.querySelector('[name="studentId"]');
  idInput.addEventListener('input', () => {
    idInput.setCustomValidity(''); // 1. Reset previous error state first!
    if (!/^\\d{9}$/.test(idInput.value)) {
      idInput.setCustomValidity('Student ID must be 9 digits.');
    }
  });
</script>`,
          bullets: [
            '**3 Error Design Rules (Slide 21):** *(1)* place errors right next to the offending field *and* summarize at the top of long forms; *(2)* explain **how to fix** the input, not just `"Invalid input"`; *(3)* **never wipe out** what the user already typed when validation fails!',
            '**Screen reader announcement (Slide 22):** `aria-describedby="pw-help"` causes assistive tech to read *"Password, edit text, Minimum 8 characters."* automatically on focus.',
          ],
        },
        {
          slideRef: 'Slides 25–26',
          heading: '9. Frontend-to-Backend Integration & Posting JSON with fetch()',
          body: 'Modern single-page apps progressively enhance `<form>` submission by intercepting `submit`, building a clean object payload, and sending `application/json` via `fetch()` — while the backend re-validates every single field.',
          code: `form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const payload = {
    email: form.email.value,
    track: form.track.value,
  };

  const res = await fetch('/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  // DevTools Network Panel -> POST /api/register -> 201 Created
  // Response: {"email":"amal@example.edu","track":"frontend"}
});`,
          bullets: [
            '**Never trust the client (Slide 25):** anyone can bypass HTML5 `required`/`pattern` using DevTools, `curl`, or Postman — **server-side validation is mandatory** for security and database integrity.',
            '**Structured API errors:** return clear JSON field errors (`400 Bad Request`) so the frontend can highlight exact controls cleanly.',
          ],
        },
        {
          slideRef: 'Slides 27–28, 31 & 32',
          heading: '10. Form Security Essentials, Data Minimization & Submission Checklist',
          body: 'Every form handling personal or institutional data must satisfy strict security, transport encryption, and privacy minimization standards before deployment.',
          bullets: [
            '**Transport & backend security (Slide 27):** enforce **HTTPS** on all pages and submissions, defend against **CSRF** *(Cross-Site Request Forgery)* and SQL/NoSQL injection server-side, and avoid caching sensitive credentials in `localStorage`.',
            '**Privacy & data minimization (Slide 28):** collect **only** fields genuinely needed for the feature, explain *why* sensitive fields are requested, and align with institutional/national data-protection policies.',
            '**Pre-submission review checklist (Slide 31):** *(1)* every control has a `<label>` and radio/checkbox groups use `<fieldset>` + `<legend>`; *(2)* `:invalid` states and error messages are descriptive; *(3)* `method`, `enctype`, and endpoint match the action (`GET` search vs `POST` mutation).',
          ],
        },
      ],
      summary: [
        '**Labels & keys:** bind `<label for="id">` to `<input id="...">`, always include `name="..."` for form serialization, and group radios/checkboxes inside `<fieldset>` + `<legend>`.',
        '**HTTP transport:** use `GET` only for safe searches/filters, `POST` for logins and mutations, and `POST` + `enctype="multipart/form-data"` for `<input type="file">` uploads.',
        '**Native & custom validation:** combine `type="email|date|url|number"`, `required`, `pattern`, `minlength`, `:valid`/`:invalid`, `aria-describedby`, and `setCustomValidity()` *(resetting to `""` first!)*.',
        '**Defense in depth:** post JSON cleanly with `fetch()`, enforce **HTTPS**, practice **data minimization**, and **re-validate every field on the Node.js backend**.',
      ],
      quiz: [
        {
          id: 'hl3-q1',
          question: 'Why must a login or registration form NEVER use method="get"?',
          options: [
            'GET cannot transmit <input type="email"> or password fields',
            'GET puts the fields, including passwords, in the URL',
            'GET disables the CSS :invalid styling on all login inputs',
            'GET requests only work on localhost, not on a real server',
          ],
          answerIndex: 1,
          explanation:
            'GET serializes form inputs into the URL (?email=...&password=...), leaking sensitive credentials in plain text.',
        },
        {
          id: 'hl3-q2',
          question: 'Which two <form> attributes are mandatory when uploading a PDF via <input type="file">?',
          options: [
            'method="get" and target="_blank"',
            'method="post" and enctype="multipart/form-data"',
            'novalidate and enctype="text/plain"',
            'method="post" and accept-charset="pdf"',
          ],
          answerIndex: 1,
          explanation:
            'File bytes require an HTTP POST body encoded as multipart/form-data.',
        },
        {
          id: 'hl3-q3',
          question: 'When using input.setCustomValidity("...") inside an input event listener, why must you call input.setCustomValidity("") first?',
          options: [
            'To clear the user’s typed text on every keystroke',
            'A non-empty message keeps the field invalid until reset',
            'To reload the CSS stylesheet',
            'Because checkValidity() deletes the name attribute',
          ],
          answerIndex: 1,
          explanation:
            'Any non-empty string passed to setCustomValidity marks the element invalid; resetting to "" allows native validity to pass once fixed.',
        },
        {
          id: 'hl3-q4',
          question: 'Which attribute programmatically links <p id="pw-help">Minimum 8 characters.</p> to <input id="pw"> for screen readers?',
          options: [
            'aria-describedby="pw-help"',
            'for="pw-help" on the input',
            'aria-label="pw-help" on the <p>',
            'scope="pw-help" on the input',
          ],
          answerIndex: 0,
          explanation:
            'aria-describedby references the id of helper or error text so screen readers announce it right after the field label.',
        },
        {
          id: 'hl3-q5',
          question: 'Which input type shows a phone keypad on mobile devices for a phone-number field?',
          options: [
            'type="phone"',
            'type="tel"',
            'type="number"',
            'type="text"',
          ],
          answerIndex: 1,
          explanation:
            'type="tel" opens the telephone keypad. type="number" is meant for quantities (it adds spinners and drops leading zeros), and type="phone" is not a valid HTML input type.',
        },
      ],
    },
  ],

  // ===========================================================================
  // DEDICATED PRACTICAL LABS (1 Comprehensive Multi-Task Lab per Lecture = 3 Labs)
  // ===========================================================================
  labs: require('./labs/html5'), // story, steps and starter/solution files live in labs/html5/

  // ===========================================================================
  // CHEAT SHEET, EXAM TRAPS & MODULE QUIZ
  // ===========================================================================
  quickTable: {
    title: 'Complete HTML5 Reference Matrix (All 3 Decks · 95 Slides)',
    columns: ['Element / Attribute', 'Deck & Slide', 'Engineering Rule & Purpose'],
    rows: [
      ['`<!DOCTYPE html>`', 'L1 · Slides 10–11', 'Line 1 switch that enables predictable **standards mode** *(prevents quirks mode)*'],
      ['`<head>` vs `<body>`', 'L1 · Slide 12', '`<head>` holds metadata, `<title>`, and CSS links; `<body>` holds visible/interactive UI'],
      ['`target="_blank"` + `rel="noopener noreferrer"`', 'L1 · Slide 20', 'Mandatory security companion preventing `window.opener` tabnabbing & referrer leaks'],
      ['`<a class="skip-link" href="#main">`', 'L1 · Slide 27', 'First focusable element in `<body>` letting keyboard users jump straight to `<main id="main">`'],
      ['`<ul>` / `<ol>` / `<dl>`', 'L2 · Slides 5–8', 'Unordered sets, ordered steps, and `<dt>`/`<dd>` glossaries *(nest sub-lists inside `<li>`)*'],
      ['`<img srcset="..." sizes="..." alt="...">`', 'L2 · Slides 12–15', 'Adaptive responsive image loading for Core Web Vitals (`alt=""` for decorative images)'],
      ['`<table>`, `<caption>`, `<th scope="col|row">`', 'L2 · Slides 17–20', 'Accessible relational datasets with `rowspan`/`colspan` *(never use tables for layout)*'],
      ['`<video controls>` + `<track kind="captions">`', 'L2 · Slides 25–27', 'Native media playback with synchronized `.vtt` captions & zero sound-autoplay'],
      ['`method="get"` vs `method="post"`', 'L3 · Slide 7', '`GET` puts search queries in URL (`?q=`); `POST` hides credentials/mutations in request body'],
      ['`enctype="multipart/form-data"`', 'L3 · Slide 9', 'Required with `method="post"` whenever uploading files via `<input type="file">`'],
      ['`required`, `pattern`, `setCustomValidity()`', 'L3 · Slides 13–20', 'Constraint Validation API *(always reset `setCustomValidity("")` before re-testing!)*'],
      ['`aria-describedby="help-id"`', 'L3 · Slide 22', 'Binds helper or validation hint text programmatically to an input for screen readers'],
    ],
  },
  examTraps: [
    'Internal anchor jump links put `#` ONLY in `href="#grading"`, NEVER in `id="grading"`.',
    'Always pair `target="_blank"` with `rel="noopener noreferrer"` to prevent `window.opener` attacks.',
    'Only `<li>` is valid as a direct child of `<ul>` or `<ol>` — place nested `<ul>` lists *inside* the parent `<li>`.',
    'Decorative images still need an empty `alt=""` attribute; deleting `alt` causes screen readers to read the filename aloud.',
    'Never replace `<label for="...">` with `placeholder` — placeholders disappear on typing and are not programmatic labels.',
    'An `<input>` with `id` but NO `name` attribute is completely excluded from native `<form>` submission payloads.',
    'When calling `setCustomValidity("msg")`, you MUST reset `setCustomValidity("")` first on `input` events or the field stays invalid forever.',
    'Client-side HTML5 validation improves UX only — attackers can bypass the browser with `curl`/Postman, so Node.js backend validation is mandatory.',
  ],
  moduleQuiz: [
    {
      id: 'hm-1',
      question: 'Which HTML5 landmark element must appear as a unique visible container for the primary content of a page?',
      options: ['<section>', '<main>', '<article>', '<header>'],
      answerIndex: 1,
      explanation:
        'Each document should expose a single visible <main> landmark (targeted by the skip link href="#main").',
    },
    {
      id: 'hm-2',
      question: 'How does the browser use srcset and sizes on an <img> element (Lecture 2, Slides 14–15)?',
      options: [
        'It downloads every listed image at once and shows whichever finishes loading first',
        'It compares the sizes rules with the srcset widths and downloads the best-fitting file',
        'It always picks the largest file in srcset so the image looks sharp on every screen',
        'It uses sizes to resize one image file on the server before it is sent to the browser',
      ],
      answerIndex: 1,
      explanation:
        'srcset + sizes allow mobile devices to fetch smaller image files while desktops receive crisp high-resolution assets.',
    },
    {
      id: 'hm-3',
      question: 'In a complex table where "Team" spans two header rows vertically and "Sprint Velocity" spans two columns horizontally, which attributes are used?',
      options: [
        '<th rowspan="2">Team</th> and <th colspan="2">Sprint Velocity</th>',
        '<th colspan="2">Team</th> and <th rowspan="2">Sprint Velocity</th>',
        '<th vspan="2">Team</th> and <th hspan="2">Sprint Velocity</th>',
        '<th scope="2">Team</th> and <th merge="2">Sprint Velocity</th>',
      ],
      answerIndex: 0,
      explanation:
        'rowspan="2" merges vertically across 2 rows; colspan="2" merges horizontally across 2 columns.',
    },
    {
      id: 'hm-4',
      question: 'What happens if an <input> inside a traditional HTML <form> has id="email" and required, but NO name attribute?',
      options: [
        'Its value is omitted from the submitted form key-value payload',
        'The browser automatically copies the id value into a matching name attribute',
        'The form switches from POST to GET because the field has no name to post',
        'The required check is skipped, but the value is still sent under its id',
      ],
      answerIndex: 0,
      explanation:
        'id links to <label for="..."> and DOM selectors, whereas name defines the key transmitted in form submissions.',
    },
    {
      id: 'hm-5',
      question: 'How do you group three radio buttons ("Frontend", "Backend", "Full-Stack") accessibly so only one can be chosen?',
      options: [
        'Give all three the exact same id="track" and wrap them in a single <div>',
        'Wrap them in <fieldset> + <legend> and give all three the exact same name="track"',
        'Put each radio button inside its own <form> so they can\'t both be checked',
        'Wrap them in <fieldset> and give each one a different name, like track1–track3',
      ],
      answerIndex: 1,
      explanation:
        'Shared name="track" enforces mutual exclusion, while <fieldset> + <legend> announces the group label to assistive technologies.',
    },
    {
      id: 'hm-6',
      question: 'Even if your HTML5 form uses required, type="email", and pattern="[0-9]{9}", why MUST your backend API validate every field again?',
      options: [
        'HTTP POST removes HTML validation attributes in transit',
        'Clients can bypass browser validation (DevTools, curl, Postman)',
        'CSS :valid and :invalid only work in Firefox and Chrome',
        'Backend validation is only needed when HTTPS is disabled',
      ],
      answerIndex: 1,
      explanation:
        'Never trust the client: HTML5 validation enhances UX, while server-side validation enforces security and data integrity.',
    },
    {
      id: 'hm-7',
      question: 'Which element should wrap a website\'s main navigation links?',
      options: [
        '<menu>',
        '<div class="links">',
        '<nav>',
        '<links>',
      ],
      answerIndex: 2,
      explanation:
        '<nav> is the semantic landmark for major navigation blocks, so screen-reader users can jump straight to it.',
    },
    {
      id: 'hm-8',
      question: 'Which link opens the user\'s email app with the recipient already filled in?',
      options: [
        '<a href="email:advisor@example.edu">Email Advisor</a>',
        '<a href="mailto:advisor@example.edu">Email Advisor</a>',
        '<a href="https://mailto/advisor@example.edu">Email Advisor</a>',
        '<a mail="advisor@example.edu">Email Advisor</a>',
      ],
      answerIndex: 1,
      explanation:
        'The mailto: scheme opens the default mail client; tel: works the same way for phone calls.',
    },
    {
      id: 'hm-9',
      question: 'Which list element fits step-by-step installation instructions where the order matters?',
      options: [
        '<ul>',
        '<dl>',
        '<menu>',
        '<ol>',
      ],
      answerIndex: 3,
      explanation:
        '<ol> is an ordered (numbered) list for sequences. <ul> is for items whose order doesn\'t matter, and <dl> is for term–definition pairs.',
    },
    {
      id: 'hm-10',
      question: 'In a <dl> glossary, which elements hold the term and its definition?',
      options: [
        '<dt> holds the term and <dd> holds the definition',
        '<li> holds the term and <p> holds the definition',
        '<dd> holds the term and <dt> holds the definition',
        '<th> holds the term and <td> holds the definition',
      ],
      answerIndex: 0,
      explanation:
        'A description list pairs each <dt> (description term) with one or more <dd> (description details).',
    },
    {
      id: 'hm-11',
      question: 'What does <figcaption> do inside a <figure>?',
      options: [
        'It replaces the alt attribute, so the image no longer needs one',
        'It makes the image inside the figure load lazily when scrolled to',
        'It provides a visible caption that is programmatically linked to the figure',
        'It shows the caption as a tooltip only when the user hovers over',
      ],
      answerIndex: 2,
      explanation:
        '<figcaption> is the figure\'s visible caption. The <img> inside still needs its own alt text.',
    },
    {
      id: 'hm-12',
      question: 'In the Lecture 2 responsive image example (srcset with hero-480, hero-800 and hero-1200), which file does a mobile viewport load?',
      options: [
        'hero-800.jpg, because it is the src fallback',
        'hero-480.jpg',
        'All three files, so the browser can choose later',
        'hero-1200.jpg, because it is the sharpest',
      ],
      answerIndex: 1,
      explanation: 'With srcset and sizes="(max-width: 600px) 90vw, 800px", a small mobile screen gets the smallest file that still looks crisp: hero-480.jpg (Lecture 2, Slide 15).',
    },
    {
      id: 'hm-13',
      question: 'For <label for="email">Email</label> to work, what must the input have?',
      options: [
        'placeholder="email"',
        'id="email"',
        'name="email"',
        'type="label"',
      ],
      answerIndex: 1,
      explanation:
        'The for attribute points at the input\'s id. Clicking the label then focuses the input, and screen readers announce the label as the field\'s name.',
    },
    {
      id: 'hm-14',
      question: 'Why is placeholder="Email" NOT a replacement for a <label>?',
      options: [
        'Placeholders only display in Chrome and Edge',
        'Placeholder text is sent to the server as the value',
        'It disappears while typing and isn\'t a reliable label',
        'Placeholders force strict validation on the field',
      ],
      answerIndex: 2,
      explanation:
        'Labels stay visible and are the accessible name of the field. A placeholder is only a hint and vanishes during typing.',
    },
    {
      id: 'hm-15',
      question: 'Which attributes limit a password field to between 8 and 20 characters?',
      options: [
        'min="8" max="20"',
        'minlength="8" maxlength="20"',
        'size="8" length="20"',
        'pattern="8-20" required',
      ],
      answerIndex: 1,
      explanation:
        'minlength and maxlength limit text length. min and max apply to numeric and date values, not to text length.',
    },
    {
      id: 'hm-16',
      question: 'What should replace stacked <br><br><br> tags used to create vertical space?',
      options: [
        'More <br> tags with a class name',
        'CSS spacing such as margin or padding',
        'An empty <table> with fixed height',
        'Several &nbsp; entities on each line',
      ],
      answerIndex: 1,
      explanation: 'Lecture 2, Slide 24: avoid excessive <br> for layout and use CSS spacing instead, keeping content (HTML) separate from appearance (CSS).',
    },
    {
      id: 'hm-17',
      question: 'Why should you never put passwords or secrets inside HTML comments?',
      options: [
        'Browsers run comments as hidden JavaScript',
        'The W3C validator rejects pages with comments',
        'Anyone can read them with View Page Source',
        'Comments are stored in the browser\'s cookies',
      ],
      answerIndex: 2,
      explanation: 'Comments document intent for teammates, but they ship with the page and are visible in the source (Lecture 1, Slide 13).',
    },
    {
      id: 'hm-18',
      question: 'Why should headings follow a logical order (<h1>, then <h2>, then <h3>)?',
      options: [
        'Browsers refuse to render pages that skip a level',
        'Heading levels only control the default font size',
        'Screen readers and search engines rely on the heading outline',
        'CSS selectors stop matching when a level is skipped',
      ],
      answerIndex: 2,
      explanation:
        'Heading levels describe document structure, not appearance. Style sizes with CSS and keep the outline logical.',
    },
    {
      id: 'hm-19',
      question: 'Which element is semantically correct for a self-contained blog post that could be shared on its own?',
      options: [
        '<aside>',
        '<section>',
        '<div>',
        '<article>',
      ],
      answerIndex: 3,
      explanation:
        '<article> represents independent, reusable content (posts, news items, comments). <section> is a thematic group within a page, and <aside> is tangential content.',
    },
    {
      id: 'hm-20',
      question: 'Which <form> attribute value helps keep international (e.g. Arabic) input intact when it is submitted?',
      options: [
        'accept-charset="utf-8"',
        'enctype="text/plain"',
        'autocomplete="off"',
        'method="get"',
      ],
      answerIndex: 0,
      explanation: 'Lecture 3, Slide 8 lists accept-charset="utf-8" for international data integrity.',
    },
  ],
};
