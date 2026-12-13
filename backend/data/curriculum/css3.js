// backend/data/curriculum/css3.js — Complete CSS3 Module (All 4 Lectures & 4 Labs from Slides)

module.exports = {
  slug: 'css3',
  title: 'CSS3 Selectors, Cascade, Box Model & Modern Layouts',
  shortLabel: 'CSS3',
  accent: '#005a32',
  lecturesLabel: 'Lectures 4–7 (All 4 Decks · 134 Slides)',
  summary:
    'Master CSS3 syntax, evolution from CSS1 to modular CSS3, selector combinators, cascade precedence, specificity calculations, relative & viewport units, pseudo-classes & pseudo-elements, attribute selectors, CSS variables, media queries, the box model, backgrounds & gradients, modern positioning, Flexbox, and CSS Grid.',

  // Short bullet points shown on the home-page module card
  highlights: [
    'Selectors, combinators, the cascade & specificity',
    'Units, pseudo-classes, pseudo-elements, variables & media queries',
    'The box model, backgrounds, gradients & positioning',
    'Modern layouts with Flexbox & CSS Grid',
  ],
  lectures: [
    // =========================================================================
    // LECTURE 1 — CSS3 Foundations (34 Slides)
    // =========================================================================
    {
      id: 'css-l1',
      labId: 'lab-css-l1',
      number: 'Lecture 1',
      title: 'CSS3 Foundations, Selectors & Typography',
      subtitle:
        'Syntax, CSS1-to-CSS3 evolution, W3C validation, inline vs. embedded vs. external style sheets, selectors, combinators, typography, inheritance, and DevTools',
      sections: [
        {
          slideRef: 'Slides 3, 6',
          heading: '1. What Is CSS & Separation of Concerns',
          body: '**Cascading Style Sheets (CSS)** is the style sheet language used to describe the *visual presentation* of a document written in **HTML5**. Modern web engineering relies on strict **separation of concerns**: HTML defines *semantic structure and content* (headings, paragraphs, lists, images), whereas CSS defines *appearance* (colors, typography, spacing, and layout).',
          bullets: [
            '**Maintainability & reuse:** Keeping presentation separate from markup lets teams redesign an entire multi-page application without rewriting HTML.',
            '**Why it matters in this course:** Every modern web interface — from static landing pages to component-driven **React** or **Vue** front ends — ultimately renders HTML styled by CSS.',
          ],
          callout: {
            type: 'insight',
            title: 'Structure vs. Presentation',
            text: 'HTML answers "What does this content mean?" while CSS answers "How should this content look on screen, paper, or dark mode?"',
          },
        },
        {
          slideRef: 'Slides 5, 7',
          heading: '2. Evolution from CSS1 to Modular CSS3 & Validation',
          body: 'CSS evolved from a single monolithic specification into **independent CSS3 modules** standardized by the **W3C** (*World Wide Web Consortium*) so features like **Selectors**, **Flexbox**, **Grid**, **Transitions**, and **Animations** can advance and gain browser support at their own pace.',
          table: {
            columns: ['Era / Level', 'Years', 'Major Capabilities Introduced'],
            rows: [
              ['CSS1', '1996', 'Basic fonts, foreground/background colors, text alignment, and elementary box properties'],
              ['CSS2 / CSS2.1', '1998–2011', 'Element positioning, media types (screen vs. print), and z-index stacking'],
              ['CSS3 & Modern CSS', '~2011–Present', 'Independent modules: Selectors L3/L4, Flexbox, Grid L1/L2, Custom Properties, Container Queries'],
            ],
          },
          bullets: [
            '**W3C CSS Validator (`jigsaw.w3.org/css-validator`):** Upload a `.css` file, paste CSS rules, or submit a live URL to check conformance against official CSS3 specifications.',
            '**Silent failure behavior:** Browsers *silently ignore* unknown properties or syntax typos (such as writing `colr: red;` instead of `color: red;`), making early validation critical.',
            '**Authoritative references:** Consult **W3C Specifications**, **MDN Web Docs**, and interactive sandboxes to verify modern property support.',
          ],
        },
        {
          slideRef: 'Slides 8, 10',
          heading: '3. Three Ways to Add CSS & Inline Style Syntax',
          body: 'CSS can be attached to an HTML5 document at three levels: **inline styles** on a single element, **embedded (internal) style sheets** inside `<head>`, or **external style sheets** linked from a dedicated `.css` file. Inline styles place declarations directly inside an element’s `style` attribute.',
          code: `<!-- 1. Inline style: applies ONLY to this single <p> element -->
<p style="font-size: 20pt; color: blue;">
  This paragraph uses an inline style.
</p>

<p>This paragraph falls back to the browser default style.</p>`,
          bullets: [
            '**Declaration syntax:** Each inline rule follows `property: value;` and multiple declarations are separated by **semicolons (`;`)**.',
            '**Rule of thumb:** Reserve inline styles for quick one-off demos or HTML emails; prefer **external style sheets** for real software projects.',
          ],
        },
        {
          slideRef: 'Slide 11',
          heading: '4. The color Property & Modern Color Notations',
          body: 'The `color` property sets the **foreground text color** of an element (and also serves as the default `currentColor` for borders and icons). CSS3 supports **named keywords**, **hexadecimal RGB**, **functional RGB/RGBA**, and perceptual **HSL/HSLA** notation.',
          code: `<p style="color: red;">Named color keyword</p>
<p style="color: #ff8800;">Hexadecimal (#RRGGBB)</p>
<p style="color: rgb(0, 128, 0);">Functional RGB (0–255 channels)</p>
<p style="color: rgba(0, 128, 0, 0.75);">RGBA with alpha transparency (0–1)</p>
<p style="color: hsl(200, 80%, 40%);">HSL (Hue 0–360, Saturation %, Lightness %)</p>`,
          table: {
            columns: ['Notation', 'Example', 'How Values Work'],
            rows: [
              ['Named Color', 'red, navy, teal, crimson', 'Standard CSS color keywords (~140+ named colors)'],
              ['Hexadecimal', '#ff8800 or #f80', 'Two hex digits (00–ff) each for Red, Green, and Blue'],
              ['RGB / RGBA', 'rgb(0, 128, 0) / rgba(0, 128, 0, 0.5)', 'Decimal channels 0–255 plus optional alpha opacity 0.0–1.0'],
              ['HSL / HSLA', 'hsl(200, 80%, 40%)', 'Hue angle (0–360°), Saturation %, Lightness % (+ optional alpha)'],
            ],
          },
        },
        {
          slideRef: 'Slides 13–14',
          heading: '5. Embedded Style Sheets & Anatomy of a CSS Rule',
          body: 'An **embedded (internal) style sheet** places CSS rules inside a `<style>` element within the HTML5 `<head>`, styling every matching element across that single document. Every CSS rule consists of a **selector** followed by a **declaration block** enclosed in curly braces `{ }`.',
          code: `<head>
  <style type="text/css">
    /* CSS Rule = Selector + Declaration Block */
    em {
      color: navy;       /* property: value; */
      font-size: 1.2em;
    }
    p {
      font-family: Arial, sans-serif;
    }
  </style>
</head>`,
          bullets: [
            '**MIME type:** `type="text/css"` declares the style sheet MIME type (*optional in HTML5*, where `text/css` is the default, though still valid).',
            '**Semicolons:** Always terminate every `property: value;` declaration with `;` so adding subsequent declarations never causes parse errors.',
            '**CSS comments:** Use `/* ... */` inside inline, embedded, or external CSS. Never use HTML `<!-- -->` or JS `//` comments inside CSS!',
          ],
          callout: {
            type: 'warning',
            title: 'Exam Trap: No // Single-Line Comments in CSS',
            text: 'CSS ONLY supports /* multi-line style */ comments. Writing // comment inside a .css file invalidates the rule that follows it!',
          },
        },
        {
          slideRef: 'Slides 15–16',
          heading: '6. Basic Type (Element) & Class Selectors',
          body: '**Type selectors** match every instance of an HTML tag name site-wide, whereas **class selectors** (`.classname`) begin with a period (`.`) and style any elements carrying that `class` token.',
          code: `/* Type (element) selectors — broad, affect ALL matching tags */
p {
  color: navy;
  font-size: 1.2em;
}
h1 {
  color: darkred;
}

/* Class selector — reusable across any tag types */
.highlight {
  background-color: yellow;
  font-weight: bold;
}`,
          bullets: [
            '**Reusable across tag types:** Both `<p class="highlight">` and `<span class="highlight">` receive `.highlight` styles.',
            '**Multiple classes on one element:** Separate class names with spaces inside HTML (`<div class="highlight big">`), and chain without spaces in CSS (`.highlight.big`) when requiring both.',
          ],
        },
        {
          slideRef: 'Slide 17',
          heading: '7. ID Selectors (#id) vs. Class Selectors (.class)',
          body: 'An **ID selector** begins with a hash (`#`) and targets the **single unique element** whose `id` attribute matches that identifier in the HTML document.',
          code: `#mainHeading {
  color: white;
  background-color: teal;
  padding: 0.5rem 1rem;
}

<!-- HTML: id must be unique within the page -->
<h1 id="mainHeading">Welcome to Web Development</h1>`,
          bullets: [
            '**Uniqueness rule:** An `id` value **MUST** be unique per HTML document — never assign the same `id` to two elements.',
            '**When to choose `.class` vs. `#id`:** Prefer **classes** for reusable visual styling (cards, buttons, badges) and reserve **IDs** for one-of-a-kind page landmarks, internal `#anchor` links, `<label for="...">` bindings, or specific JavaScript hooks.',
          ],
        },
        {
          slideRef: 'Slides 18–19',
          heading: '8. Grouping Selectors & DOM Tree Combinators',
          body: '**Grouping** (`,`) shares an identical declaration block across several selectors without code duplication, while **combinators** target elements based on their *structural relationship* in the HTML DOM tree.',
          code: `/* Grouping (,): shares declarations across h1, h2, and h3 */
h1, h2, h3 {
  font-family: Georgia, serif;
  color: #2f4f4f;
}

/* 1. Descendant combinator (space): ANY depth inside <nav> */
nav a { text-decoration: none; color: teal; }

/* 2. Child combinator (>): DIRECT children of <ul> only */
nav ul > li { display: inline; list-style: square; }

/* 3. Adjacent sibling (+): ONLY the first <p> immediately after <h2> */
h2 + p { font-weight: bold; }

/* 4. General sibling (~): EVERY <p> after <h2> sharing the same parent */
h2 ~ p { color: gray; }`,
          table: {
            columns: ['Syntax', 'Name', 'Example', 'Elements Matched'],
            rows: [
              ['A, B', 'Selector Group', 'h1, h2', 'All <h1> elements AND all <h2> elements'],
              ['A B', 'Descendant Combinator', 'nav a', 'Any <a> nested inside <nav> at any depth'],
              ['A > B', 'Child Combinator', 'ul > li', 'Only <li> elements whose immediate parent is <ul>'],
              ['A + B', 'Adjacent Sibling', 'h2 + p', 'The single <p> that immediately follows <h2> under the same parent'],
              ['A ~ B', 'General Sibling', 'h2 ~ p', 'All <p> siblings that appear anywhere after <h2> under the same parent'],
            ],
          },
        },
        {
          slideRef: 'Slide 21',
          heading: '9. Typography I: font-family Stacks & Generic Fallbacks',
          body: 'The `font-family` property accepts a prioritized **font stack** — a comma-separated list of typefaces. The browser scans left-to-right and renders using the **first font installed** on the user’s device (or loaded via web fonts).',
          code: `p {
  font-family: "Segoe UI", Arial, sans-serif;
}

h1 {
  font-family: Georgia, "Times New Roman", serif;
}

code, pre {
  font-family: Consolas, monospace;
}`,
          bullets: [
            '**Quote multi-word font names:** Wrap font names containing spaces in quotes (`"Segoe UI"`, `"Times New Roman"`).',
            '**Five standard generic families:** Always end every font stack with an *unquoted* generic fallback keyword: `serif`, `sans-serif`, `monospace`, `cursive`, or `fantasy`.',
            '**Custom web fonts:** Use `@font-face` or hosted font services like **Google Fonts** (`<link>` in `<head>`) to guarantee consistent typography across operating systems.',
          ],
        },
        {
          slideRef: 'Slide 22',
          heading: '10. Typography II: font-size Keywords, Pixels & Relative Units',
          body: 'The `font-size` property controls character height using **size keywords**, **absolute units** (`px`, `pt`), or **scalable relative units** (`em`, `%`, `rem`).',
          code: `p.small    { font-size: small; }
p.normal   { font-size: medium; }   /* Browser default (~16px) */
p.big      { font-size: x-large; }
p.pixels   { font-size: 22px; }     /* Fixed pixel height */
p.relative { font-size: 1.5em; }    /* 1.5x parent font size */`,
          bullets: [
            '**Keyword scale:** Absolute-size keywords run from `xx-small`, `x-small`, `small`, `medium`, `large`, `x-large`, to `xx-large`, plus relative keywords `smaller` and `larger`.',
            '**Accessibility best practice:** Prefer relative units (`rem`, `em`, `%`) over fixed `px` or `pt` so text scales smoothly when users increase their browser’s default font size.',
          ],
        },
        {
          slideRef: 'Slide 23',
          heading: '11. Typography III: font-weight & font-style',
          body: 'Control stroke thickness with `font-weight` and italic slant with `font-style`. Numeric weights from `100` to `900` map directly to variable or multi-weight web font families.',
          code: `p.bold    { font-weight: bold; }     /* Equivalent to 700 */
p.normal  { font-weight: normal; }   /* Equivalent to 400 */
p.bolder  { font-weight: bolder; }   /* One step heavier than parent */
p.w300    { font-weight: 300; }      /* Light weight */
p.w700    { font-weight: 700; }      /* Bold numeric weight */

em.italic  { font-style: italic; }   /* True cursive/italic glyph */
em.oblique { font-style: oblique; }  /* Slanted version of normal glyph */`,
          bullets: [
            '**Key numeric weights to memorize:** `400` = `normal` and `700` = `bold` (`100` is Thin, `300` is Light, `900` is Black).',
            '**`italic` vs. `oblique`:** `italic` selects the typeface’s dedicated cursive glyphs, while `oblique` mechanically slants upright characters.',
          ],
        },
        {
          slideRef: 'Slide 24',
          heading: '12. Typography IV: text-decoration & text-transform',
          body: 'Use `text-decoration` to add or remove underlines and strikethroughs (especially on navigation links), and `text-transform` to standardize capitalization visually without altering the underlying HTML text.',
          code: `a.plain   { text-decoration: none; }         /* Removes default link underline */
p.under   { text-decoration: underline; }
p.over    { text-decoration: overline; }
p.strike  { text-decoration: line-through; } /* Discounted old prices */

h2.caps   { text-transform: uppercase; }     /* ALL CAPS HEADING */
p.lower   { text-transform: lowercase; }     /* all lowercase */
p.cap1st  { text-transform: capitalize; }    /* Capitalizes First Letter Of Each Word */`,
          bullets: [
            '**Historical trivia:** `text-decoration: blink` existed in early browsers but is deprecated and ignored by all modern rendering engines.',
            '**Clean markup:** Prefer `text-transform: uppercase` for badge/kicker headings instead of typing SHOUTING ALL-CAPS in HTML (which screen readers may spell out as acronyms!).',
          ],
        },
        {
          slideRef: 'Slide 25',
          heading: '13. CSS Inheritance, inherit & initial',
          body: 'In CSS, **most text and typography properties automatically inherit** down the DOM tree from parent to child, whereas **most box-model and layout properties do NOT inherit** by default (imagine the chaos if every `<span>` inherited its parent `<div>`’s `border` and `padding`!).',
          code: `p {
  font-size: 20px;
  color: black;
  border: 1px solid #cbd5e1; /* NOT inherited by <em> */
}

em {
  color: crimson; /* Overrides inherited black color; keeps inherited 20px font-size! */
}

.child-box {
  border: inherit; /* Explicitly forces inheritance of parent's border */
  color: initial;  /* Resets property back to CSS spec initial value */
}`,
          table: {
            columns: ['Naturally Inherited (Text / List)', 'NOT Inherited by Default (Box / Layout)'],
            rows: [
              ['color, font-family, font-size, font-weight, font-style', 'margin, padding, border, border-radius'],
              ['line-height, text-align, text-transform, list-style', 'width, height, background, position, display'],
            ],
          },
        },
        {
          slideRef: 'Slides 27–29, 31',
          heading: '14. External Style Sheets, <link> & Conditional Media Sheets',
          body: 'An **external style sheet** is a standalone `.css` file containing **pure CSS rules only** (never `<style>` tags or HTML). Link it inside `<head>` with `<link rel="stylesheet" href="styles.css">`. You can also attach multiple or conditional style sheets using the `media` attribute.',
          code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Web Dev Portal</title>
  <!-- Base site-wide stylesheet (cached across pages!) -->
  <link rel="stylesheet" type="text/css" href="base.css">
  <!-- Conditional print stylesheet -->
  <link rel="stylesheet" href="print.css" media="print">
  <!-- OS dark-mode preference stylesheet -->
  <link rel="stylesheet" href="dark-theme.css" media="(prefers-color-scheme: dark)">
</head>`,
          table: {
            columns: ['Feature', 'Inline', 'Embedded (Internal)', 'External'],
            rows: [
              ['Scope', 'One single element', 'One HTML document', 'Entire multi-page website'],
              ['Location', 'style="..." attribute', '<style> inside <head>', 'Separate .css file via <link>'],
              ['Reusable?', 'No', 'Within same page only', 'Yes — shared & cached across pages'],
              ['Best For', 'Quick one-off tweak, HTML email', 'Single-file demo or prototype', 'Production websites & web apps'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'Skinning & Browser Caching',
            text: 'External style sheets enable "skinning" (updating one .css file re-themes hundreds of pages simultaneously) and allow the browser to cache the stylesheet after the first page load.',
          },
        },
        {
          slideRef: 'Slides 32–34',
          heading: '15. Styled Card Component & Browser Developer Tools (F12)',
          body: 'Combining external CSS, class selectors (`.card`), descendant combinators (`.card h2`), and typography rules keeps HTML semantic and concise. Every modern browser (**Chrome**, **Edge**, **Firefox**) includes **Developer Tools (`F12` or Right-Click → Inspect)** to inspect and live-edit CSS.',
          code: `/* card.css */
.card {
  font-family: Arial, sans-serif;
  color: white;
  background-color: #005f3a;
  padding: 1rem;
}
.card h2 {
  text-transform: uppercase;
}

<!-- index.html -->
<link rel="stylesheet" href="card.css">
<div class="card">
  <h2>WEB 101</h2>
  <p>Web Applications Development</p>
</div>`,
          bullets: [
            '**Inspecting the DOM & Styles pane:** Click any element to see every CSS rule matching it, including crossed-out declarations that were overridden.',
            '**Live-editing CSS:** Toggle checkboxes or edit values directly in DevTools to preview changes instantly before copying them back to your `.css` file.',
            '**Debugging broken rules:** Quickly spot invalid property typos (marked with a warning icon), wrong selectors, or unexpected inheritance.',
          ],
        },
      ],
      appendix: [
        { syntax: 'selector { property: value; }', desc: 'Anatomy of a CSS rule: selector + curly-brace declaration block.' },
        { syntax: '<link rel="stylesheet" href="styles.css">', desc: 'Attaches an external CSS file inside <head>.' },
        { syntax: 'A B | A > B | A + B | A ~ B', desc: 'Descendant, direct child, adjacent sibling, and general sibling combinators.' },
        { syntax: 'color: #ff8800 | rgb(0,128,0) | hsl(200,80%,40%)', desc: 'Hexadecimal, RGB, and HSL color notations.' },
        { syntax: 'property: inherit | initial;', desc: 'Explicitly inherit parent value or reset to CSS specification default.' },
      ],
      summary: [
        '**CSS separates presentation from HTML5 structure**; always prefer **external `.css` style sheets** in production for clean markup, site-wide skinning, and browser caching.',
        'A CSS rule consists of a **selector** and a **declaration block** (`{ property: value; }`); invalid declarations are silently ignored, so validate with the **W3C CSS Validator**.',
        '**Core selectors & combinators:** type (`p`), class (`.card`), unique ID (`#hero`), grouping (`,`), descendant (`space`), direct child (`>`), adjacent sibling (`+`), and general sibling (`~`).',
        '**Typography toolkit:** `color` (named, hex, `rgb`/`rgba`, `hsl`/`hsla`), `font-family` (ending with a generic family), `font-size` (prefer `rem`/`em`), `font-weight` (`400`/`700`), `font-style`, `text-decoration`, and `text-transform`.',
        '**Inheritance rule:** Most text properties (`color`, `font-family`, `font-size`) inherit automatically down the DOM tree, whereas box properties (`margin`, `padding`, `border`, `width`) do **not** inherit unless set to `inherit`.',
      ],
      quiz: [
        {
          id: 'cl1-q1',
          question: 'Which CSS selector targets ONLY <p> elements that immediately follow an <h2> element under the same parent?',
          options: ['h2 p', 'h2 > p', 'h2 + p', 'h2 ~ p'],
          answerIndex: 2,
          explanation:
            'The adjacent sibling combinator (+) matches only the single <p> immediately following <h2>, whereas ~ matches all subsequent <p> siblings.',
        },
        {
          id: 'cl1-q2',
          question: 'What happens in a browser when a CSS declaration contains a property typo such as colr: navy;?',
          options: [
            'The browser stops rendering the whole page and shows a CSS syntax error message',
            'The browser silently ignores that invalid declaration and continues applying valid declarations',
            'The browser auto-corrects colr to color and applies navy to the element anyway',
            'The browser ignores every rule in that stylesheet, not just the broken declaration',
          ],
          answerIndex: 1,
          explanation:
            'CSS error handling is forgiving by design: invalid properties or values are silently ignored, which is why W3C validation and DevTools inspection are essential.',
        },
        {
          id: 'cl1-q3',
          question: 'Which of the following CSS properties is naturally inherited by child elements by default?',
          options: ['border-color', 'padding-top', 'font-family', 'margin-left'],
          answerIndex: 2,
          explanation:
            'Text-related properties such as font-family, font-size, and color are inherited automatically; box-model properties (border, padding, margin) are not.',
        },
        {
          id: 'cl1-q4',
          question: 'Which HTML element correctly links an external stylesheet named theme.css so it applies ONLY when printing?',
          options: [
            '<style src="theme.css" print="true"></style>',
            '<link rel="stylesheet" href="theme.css" media="print">',
            '<script type="text/css" href="theme.css"></script>',
            '<css href="theme.css" target="print">',
          ],
          answerIndex: 1,
          explanation:
            '<link rel="stylesheet" href="theme.css" media="print"> inside <head> loads an external CSS file conditionally for print media.',
        },
        {
          id: 'cl1-q5',
          question: 'Which way of adding CSS is preferred for a multi-page website?',
          options: [
            'One external .css file linked from every page with <link rel="stylesheet">',
            'An embedded <style> block copied into the <head> of every single page',
            'Inline style attributes on every element so each page is self-contained',
            'One stylesheet per page, each linked with its own <style src="page.css">',
          ],
          answerIndex: 0,
          explanation:
            'An external stylesheet keeps content and presentation separate, is downloaded and cached once by the browser, and lets one edit restyle every page.',
        },
      ],
    },

    // =========================================================================
    // LECTURE 2 — Cascade, Specificity & Modern CSS Units (36 Slides)
    // =========================================================================
    {
      id: 'css-l2',
      labId: 'lab-css-l2',
      number: 'Lecture 2',
      title: 'Cascade, Specificity, Units, Variables & Media Queries',
      subtitle:
        'Style origins, !important precedence, specificity math & tie-breaks, absolute vs. relative units, LVHA & structural pseudo-classes, ::before/::after, attribute selectors, CSS variables, and @media',
      sections: [
        {
          slideRef: 'Slides 3, 5',
          heading: '1. Why "Cascading" Style Sheets? The Three Style Origins',
          body: 'An element’s final computed appearance is shaped by CSS declarations arriving from **three distinct origins**. When multiple declarations target the **same element and property**, the browser runs an algorithm called **the cascade** to pick a single winning value.',
          bullets: [
            '**1. User-agent styles:** The browser’s built-in default style sheet (e.g., bold `<h1>` margins, blue underlined `<a>` links).',
            '**2. User styles:** Custom style rules configured by the reader (accessibility preferences, minimum font sizes, custom reader extensions).',
            '**3. Author styles:** The CSS written by the web application developer (*us!*).',
          ],
        },
        {
          slideRef: 'Slides 6–7',
          heading: '2. Cascade Order of Precedence & the !important Keyword',
          body: 'Before comparing selector specificity, the cascade ranks declarations by **origin and importance** from lowest priority (1) to highest priority (5). Appending `!important` elevates a declaration above normal rules.',
          code: `/* Reader's accessibility user stylesheet */
p { font-size: 18pt !important; }

/* Web developer's author stylesheet */
p { font-size: 12pt !important; } /* Loses! User !important outranks Author !important */
p { font-size: 14pt; }            /* Normal author rule */`,
          table: {
            columns: ['Priority Rank (Lowest → Highest)', 'Origin & Importance', 'Typical Purpose'],
            rows: [
              ['1 (Lowest)', 'User-agent normal declarations', 'Browser default fallback formatting'],
              ['2', 'User normal declarations', 'Reader’s baseline browser preferences'],
              ['3', 'Author normal declarations', 'Standard developer CSS stylesheets'],
              ['4', 'Author !important declarations', 'Developer override (use very sparingly!)'],
              ['5 (Highest)', 'User !important declarations', 'Protects critical reader accessibility needs (e.g., large fonts)'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Why User !important Beats Author !important',
            text: 'CSS intentionally gives the highest precedence to User !important rules so visually impaired users can enforce readable font sizes or high-contrast colors that no website can override. Avoid !important in author CSS whenever clean selector specificity can solve the problem.',
          },
        },
        {
          slideRef: 'Slides 9–10',
          heading: '3. What Is Specificity & How Weights Are Calculated',
          body: 'When two declarations share the **same origin and importance**, the browser awards the win to the selector with the **higher specificity**. You can score any selector using a 4-column weight system `(Inline, ID, Class/Attr/Pseudo-class, Element/Pseudo-element)` — often summarized as `1000 / 100 / 10 / 1`.',
          table: {
            columns: ['Selector Component', 'Examples', 'Column / Weight'],
            rows: [
              ['Inline style attribute', 'style="color: white;"', '(1, 0, 0, 0) → 1000'],
              ['ID selector', '#nav, #content, #mainHeading', '(0, 1, 0, 0) → 100'],
              ['Class, attribute, or pseudo-class', '.card, [type="email"], :hover, :nth-child(2n)', '(0, 0, 1, 0) → 10'],
              ['Element (type) or pseudo-element', 'div, h1, ::before, ::after, ::first-line', '(0, 0, 0, 1) → 1'],
            ],
          },
          bullets: [
            '**Combinators & universal selector:** Combinators (` `, `>`, `+`, `~`) and the universal selector (`*`) add **0** to specificity.',
            '**Intuition:** A selector naming an element precisely by `#id` outranks a generic tag selector like `h1`, regardless of which rule appears first in the CSS file.',
          ],
        },
        {
          slideRef: 'Slides 11–13',
          heading: '4. Worked Specificity Examples, Tie-Breaks & Best Practices',
          body: 'Let’s trace how browsers evaluate competing rules — both when scores differ and when two selectors tie.',
          code: `<!-- Example 1: Comparing 1 vs. 101 vs. 1000 -->
<div id="content">
  <h1 style="color: #ffffff;">Heading</h1>
</div>

<style>
  h1          { color: black; } /* Rule A: 1 element            = 1    */
  #content h1 { color: navy; }  /* Rule B: 1 ID + 1 element     = 101  */
  /* Inline style="color: #ffffff"                              = 1000 -> WINS (white)! */

  /* Example 2: Tie-Break by Source Order */
  h1 { background-color: yellow; } /* Specificity = 1 */
  h1 { background-color: red; }    /* Specificity = 1 -> Later rule WINS (red)! */
</style>`,
          bullets: [
            '**Source-order tie-breaker:** When two rules have **identical specificity**, the **last rule declared** in source order (or in the stylesheet linked *later* in `<head>`) wins.',
            '**Practical engineering advice:** Keep selectors shallow and class-based (e.g., `.nav-link` instead of `header nav ul li a`) so specificity stays low and easy to override cleanly.',
            '**Helpful tools:** Check tricky selectors with `specificity.keegan.st` or **MDN CSS Specificity**.',
          ],
        },
        {
          slideRef: 'Slide 14',
          heading: '5. When Inheritance Meets Specificity',
          body: 'A directly targeted CSS rule **always beats an inherited value**, because inherited styles carry **no specificity at all** on the child element.',
          code: `<p>Some text <em>with emphasis</em> inside.</p>

<style>
  p  { font-size: 1.3em; color: black; }
  em { color: crimson; } /* Directly targets <em> -> beats inherited black! */
</style>`,
          bullets: [
            '**What happens on `<em>`:** `<em>` inherits `font-size: 1.3em` from `<p>` because no `font-size` rule targets `<em>`, while `em { color: crimson; }` wins `color` because direct targeting always overrides inheritance (even if the parent had `#banner p { color: black; }`!).',
          ],
        },
        {
          slideRef: 'Slide 16',
          heading: '6. CSS Length Units: Absolute vs. Relative',
          body: 'CSS length units fall into two families: **absolute units** tied to fixed physical/pixel measurements, and **relative units** that scale dynamically with font size, parent dimensions, or the browser viewport.',
          table: {
            columns: ['Family', 'Unit', 'Meaning & Reference Context'],
            rows: [
              ['Absolute', 'px', 'CSS pixels — crisp for 1px borders and hairline shadows'],
              ['Absolute', 'pt / pc', 'Points (1pt = 1/72 inch) and Picas (1pc = 12pt) — traditional print typography'],
              ['Absolute', 'in, cm, mm', 'Physical inches, centimeters, and millimeters (print stylesheets)'],
              ['Relative', '%', 'Percentage relative to the parent element’s corresponding property'],
              ['Relative', 'em', 'Relative to the element’s own (or parent’s, for font-size) computed font-size'],
              ['Relative', 'rem', 'Root em — ALWAYS relative to the root <html> element’s font-size'],
              ['Relative', 'vw / vh', '1% of the browser viewport’s width (vw) or height (vh)'],
            ],
          },
        },
        {
          slideRef: 'Slides 17–18',
          heading: '7. rem vs. em Compounding & Viewport Units in Practice',
          body: 'Understanding the difference between `em` and `rem` prevents accidental "shrinking/exploding nested text" bugs while preserving full **user accessibility**.',
          code: `html    { font-size: 16px; }   /* Root baseline: 1rem = 16px */
.card   { font-size: 1.5rem; } /* Always 24px (1.5 * 16px), regardless of nesting */
.card p { font-size: 1.2em; }  /* Compounds! 1.2 * 24px (.card) = 28.8px */

.hero {
  width: 100vw;                /* Full viewport width */
  height: 60vh;                /* 60% of viewport height */
}`,
          bullets: [
            '**`em` compounds, `rem` stays predictable:** Nesting three elements with `font-size: 1.2em` multiplies `1.2 × 1.2 × 1.2 = 1.728×`, whereas `1.2rem` always equals `1.2 × root <html> font-size`.',
            '**Viewport units (`vw`, `vh`, `vmin`, `vmax`):** Size hero banners and full-screen sections relative to the visible browser window (`vmin`/`vmax` track the smaller or larger viewport dimension).',
            '**Modern unit recipe:** Use `rem` for font sizes and spacing, `%` / `vw` / `vh` for fluid layout widths, and `px` for fixed `1px` borders.',
          ],
          callout: {
            type: 'insight',
            title: 'Accessibility Win of rem',
            text: 'If a user changes their browser default font size from 16px to 20px, an entire rem-based UI scales up proportionally and harmoniously — whereas hardcoded px text ignores their preference.',
          },
        },
        {
          slideRef: 'Slides 20–21',
          heading: '8. Pseudo-classes: Styling Dynamic Element States (:hover)',
          body: 'A **pseudo-class** uses a **single colon (`:`)** to select elements based on *runtime state* or *DOM position* not written as an HTML attribute. Each pseudo-class carries a specificity weight of **10** (same column as a class).',
          code: `a {
  color: teal;
  text-decoration: none;
  padding: 4px 8px;
}

/* Activates dynamically while the pointer hovers over <a> */
a:hover {
  color: white;
  background-color: teal;
}`,
          bullets: [
            '**Core state & position pseudo-classes:** `:hover`, `:active`, `:focus`, `:link`, `:visited`, `:first-child`, `:last-child`, and `:nth-child()`.',
          ],
        },
        {
          slideRef: 'Slide 22',
          heading: '9. Interactive Form & Button Feedback: :active and :focus',
          body: 'Interactive UI controls must communicate clearly with both **mouse/touch users** (`:active`) and **keyboard-only users** (`:focus`).',
          code: `/* Matches during the exact moment the button is pressed/clicked */
button:active {
  background-color: darkgreen;
}

/* Matches when a user tabs into or clicks a form input */
input:focus {
  border-color: royalblue;
  box-shadow: 0 0 0 3px rgba(65, 105, 225, 0.25);
}`,
          callout: {
            type: 'warning',
            title: 'Accessibility Rule on outline: none',
            text: 'Keyboard users rely on :focus indicators to see where they are on the page. Never remove the default focus ring with outline: none unless you immediately replace it with a clearly visible border or focus ring!',
          },
        },
        {
          slideRef: 'Slide 23',
          heading: '10. Structural Pseudo-classes (:first-child, :last-child, :nth-child)',
          body: '**Structural pseudo-classes** target elements by their *numeric index* inside their parent container — eliminating brittle classes like `.row-even` or `.last-item` in HTML.',
          code: `li:first-child {
  font-weight: bold;
}

li:last-child {
  color: gray;
}

/* Zebra-stripe every even row: 2n (or keyword even; 2n+1 or odd for odd rows) */
tr:nth-child(2n) {
  background-color: #f2f2f2;
}`,
          bullets: [
            '**Formula flexibility (`an + b`):** `:nth-child(2n)` (or `:nth-child(even)`) matches items 2, 4, 6...; `:nth-child(3n+1)` matches items 1, 4, 7...; `:nth-child(1)` is equivalent to `:first-child`.',
          ],
        },
        {
          slideRef: 'Slide 24',
          heading: '11. Hyperlink States & the LoVe HAte (LVHA) Order',
          body: 'Anchor links (`<a href="...">`) cycle through four pseudo-classes that all share the **exact same specificity (`11`: 1 tag + 1 pseudo-class)**. Because ties break by *source order*, you **must** write them in **LoVe HAte (`LVHA`)** order!',
          code: `a:link    { color: blue; }   /* L — unvisited link */
a:visited { color: purple; } /* V — already visited link */
a:hover   { color: orange; } /* H — pointer hovering over link */
a:active  { color: red; }    /* A — link currently being clicked */`,
          callout: {
            type: 'warning',
            title: 'Exam Trap: Why Wrong Link Order Breaks :hover',
            text: 'If you place a:visited AFTER a:hover, both have specificity 11 — so visited links will stay purple forever when hovered! Memorize LoVe HAte: :link → :visited → :hover → :active.',
          },
        },
        {
          slideRef: 'Slides 26–27',
          heading: '12. Pseudo-elements (::first-line, ::first-letter, ::before, ::after)',
          body: 'A **pseudo-element** uses a **double colon (`::`)** in CSS3 to style a *virtual sub-part* of an element or inject purely decorative content via the `content` property — without cluttering HTML markup.',
          code: `/* Typographic sub-part pseudo-elements */
p.lead::first-line   { font-weight: 600; }
p.lead::first-letter { font-size: 2.2em; float: left; margin-right: 6px; }

/* Generated content pseudo-elements (require the content property!) */
blockquote::before { content: "\\201C"; font-size: 2em; color: gray; }
blockquote::after  { content: "\\201D"; font-size: 2em; color: gray; }
.required::after   { content: " *"; color: red; }`,
          bullets: [
            '**`:` vs. `::` distinction:** CSS3 uses single colon `:` for **pseudo-classes** (*state*, weight `10`) and double colon `::` for **pseudo-elements** (*sub-parts*, weight `1`).',
            '**Not in the HTML DOM:** Content generated by `::before` and `::after` is purely presentational — do not put essential text or links inside `content: "..."`.',
          ],
        },
        {
          slideRef: 'Slide 29',
          heading: '13. Attribute Selectors ([attr], ^=, $=, *=)',
          body: '**Attribute selectors** match elements by the presence or pattern of an HTML attribute (each worth **10** specificity points) — ideal for styling inputs, external links, or downloadable `.pdf` links automatically.',
          code: `input[type="email"]   { border-color: royalblue; } /* Exact match */
a[target="_blank"]    { color: darkorange; }       /* Opens in new tab */
a[href^="https"]      { padding-left: 1.2em; }     /* Starts with "https" */
a[href$=".pdf"]       { color: crimson; }          /* Ends with ".pdf" */
a[href*="example"]        { font-weight: bold; }       /* Contains "example" anywhere */`,
          table: {
            columns: ['Selector Pattern', 'Operator Meaning', 'Real-World Use Case'],
            rows: [
              ['[disabled]', 'Has attribute at all', 'Dimming disabled buttons or inputs'],
              ['[type="email"]', 'Equals exact value', 'Styling email fields without extra classes'],
              ['[href^="https"]', 'Starts with prefix (^)', 'Highlighting secure external URLs'],
              ['[href$=".pdf"]', 'Ends with suffix ($)', 'Adding PDF badge/color to document downloads'],
              ['[href*="example"]', 'Contains substring (*)', 'Highlighting internal university domain links'],
            ],
          },
        },
        {
          slideRef: 'Slides 31–32',
          heading: '14. CSS Custom Properties (Variables) with :root & var()',
          body: 'Modern CSS lets you declare **custom properties (CSS variables)** prefixed with `--` (commonly inside `:root`, which matches `<html>`) and read them anywhere via `var(--name)`.',
          code: `:root {
  --brand-green: #005f3a;
  --gap: 12px;
}

h1 {
  color: var(--brand-green);
}

.card {
  border: 1px solid var(--brand-green);
  padding: var(--gap);
}

.btn {
  background-color: var(--brand-green);
  color: white;
  padding: 8px 16px;
}`,
          bullets: [
            '**Single source of truth:** Updating `--brand-green` in `:root` instantly re-themes headings, borders, and buttons across the entire application.',
            '**Live cascade & inheritance:** Unlike preprocessor variables (Sass `$var`), native CSS variables **cascade and inherit** in the browser, so you can override `--brand-green` inside `.dark-theme` or inside an `@media` query!',
          ],
        },
        {
          slideRef: 'Slides 34–36',
          heading: '15. Introduction to Responsive @media Queries',
          body: '**Media queries (`@media`)** apply a block of CSS declarations **only when specific viewport or device conditions evaluate to true** — forming the backbone of **responsive web design** alongside relative units, Flexbox, and Grid.',
          code: `.container {
  width: 1200px;
}

.navbar {
  display: flex;
  flex-direction: row;
}

/* Tablet breakpoint (<= 768px) */
@media (max-width: 768px) {
  .container {
    width: 100%;
    padding: 0 1rem;
  }
}

/* Mobile phone breakpoint (<= 480px) */
@media (max-width: 480px) {
  .navbar {
    flex-direction: column; /* Stack horizontal nav links vertically on phones! */
  }
}`,
          bullets: [
            '**Common media features:** `max-width` (*desktop-first ceiling*), `min-width` (*mobile-first floor*), `orientation` (`portrait` / `landscape`), and `prefers-color-scheme` (`dark` / `light`).',
            '**Source order still applies!** `@media` blocks add **zero** specificity — place `@media (max-width: ...)` overrides **after** the base rules they modify so they win the tie-break.',
          ],
        },
      ],
      appendix: [
        { syntax: 'Inline (1000) > #id (100) > .class/[attr]/:hover (10) > tag/::before (1)', desc: 'Four-tier CSS specificity weight system; ties go to the later rule.' },
        { syntax: 'a:link -> a:visited -> a:hover -> a:active', desc: 'LoVe HAte (LVHA) link pseudo-class ordering.' },
        { syntax: '[attr^="pre"] | [attr$="suf"] | [attr*="sub"]', desc: 'Attribute starts-with, ends-with, and substring-contains selectors.' },
        { syntax: ':root { --brand: #005f3a; }  color: var(--brand);', desc: 'Declaring and reading native CSS custom properties.' },
        { syntax: '@media (max-width: 768px) { ... }', desc: 'Responsive media query conditional CSS block.' },
      ],
      summary: [
        '**Cascade precedence (lowest → highest):** User-agent normal → User normal → Author normal → Author `!important` → **User `!important`** (highest, protecting accessibility).',
        '**Specificity weights:** Inline `style` (`1000`) > `#id` (`100`) > `.class`, `[attr]`, `:pseudo-class` (`10`) > `element`, `::pseudo-element` (`1`). Ties go to the **last declared rule**, and direct rules always beat **inherited** values.',
        '**Prefer relative units:** `rem` scales predictably from root `<html>` without `em` nesting compounding; `%`, `vw`, and `vh` adapt fluidly to screen dimensions.',
        '**Pseudo-classes (`:`) vs. Pseudo-elements (`::`):** Style dynamic states and positions with `:hover`, `:focus`, `:active`, `:nth-child(2n)`, and **LVHA** link states; style sub-parts or inject decorative markers with `::first-letter`, `::before`, and `::after` (`content`).',
        '**Maintainable & responsive stylesheets:** Combine attribute selectors (`^=`, `$=`, `*=`), `:root` **CSS variables (`--name` / `var()`)**, and **`@media` queries** to adapt UI themes and layouts across mobile and desktop.',
      ],
      quiz: [
        {
          id: 'cl2-q1',
          question: 'Which declaration has the HIGHEST priority in the CSS cascade when all target the same <p> font-size?',
          options: [
            'Author normal rule: #main p.lead { font-size: 16px; }',
            'Author !important rule: p { font-size: 14px !important; }',
            'User !important rule: p { font-size: 20px !important; }',
            'User-agent default stylesheet rule',
          ],
          answerIndex: 2,
          explanation:
            'User !important declarations sit at the very top of the cascade precedence order so readers with accessibility needs can override author !important rules.',
        },
        {
          id: 'cl2-q2',
          question: 'What is the specificity score of nav#top ul li.active a:hover using the (Inline, ID, Class/Pseudo-class, Element) model?',
          options: [
            '(0, 1, 2, 4) → 124',
            '(0, 1, 1, 5) → 115',
            '(0, 2, 2, 3) → 223',
            '(1, 0, 2, 4) → 1024',
          ],
          answerIndex: 0,
          explanation:
            'It has 0 inline styles, 1 ID (#top), 2 class/pseudo-class parts (.active and :hover), and 4 element names (nav, ul, li, a) = (0, 1, 2, 4) or 124.',
        },
        {
          id: 'cl2-q3',
          question: 'Which attribute selector highlights every hyperlink whose href ends with ".pdf"?',
          options: [
            'a[href^=".pdf"]',
            'a[href$=".pdf"]',
            'a[href*=".pdf"]',
            'a:pdf-link',
          ],
          answerIndex: 1,
          explanation:
            '$= matches the suffix (end) of an attribute value, ^= matches the start, and *= matches anywhere inside the string.',
        },
        {
          id: 'cl2-q4',
          question: 'Why is rem generally preferred over em for component font sizes and spacing?',
          options: [
            'Because em only works inside print stylesheets and is ignored by screen browsers',
            'Because rem is always relative to the root font-size, so it never compounds',
            'Because rem ignores the user\'s browser font-size setting, so layouts never change',
            'Because em needs JavaScript to calculate its value, which slows down rendering',
          ],
          answerIndex: 1,
          explanation:
            'em multiplies at every nested level that alters font-size, whereas rem always references the single <html> root font-size.',
        },
        {
          id: 'cl2-q5',
          question: 'How do you declare and use a CSS custom property (variable) for the brand color?',
          options: [
            '$brand: #005a32; then color: $brand;',
            '@brand: #005a32; then color: @brand;',
            ':root { brand: #005a32; } then color: brand();',
            ':root { --brand: #005a32; } then color: var(--brand);',
          ],
          answerIndex: 3,
          explanation:
            'Custom properties start with two dashes, are usually declared on :root so every element inherits them, and are read with var(--name). The $ and @ forms are Sass/Less syntax, not CSS.',
        },
      ],
    },

    // =========================================================================
    // LECTURE 3 — The Box Model, Positioning & Backgrounds (32 Slides)
    // =========================================================================
    {
      id: 'css-l3',
      labId: 'lab-css-l3',
      number: 'Lecture 3',
      title: 'The Box Model, Backgrounds & Modern Positioning',
      subtitle:
        'Block vs. inline vs. inline-block, display: none vs. visibility: hidden, border-box math, padding/margin collapsing, borders, overflow, backgrounds & gradients, static..sticky positioning, z-index, and floats',
      sections: [
        {
          slideRef: 'Slides 3, 5',
          heading: '1. Block-Level vs. Inline-Level Elements',
          body: 'Every HTML5 element has a default `display` behavior determined by the user-agent stylesheet that governs whether it stacks vertically as a full-width rectangular block or flows horizontally inside a line of text.',
          table: {
            columns: ['Characteristic', 'Block-Level Elements', 'Inline-Level Elements'],
            rows: [
              ['Line break behavior', 'Always starts on a new line', 'Flows smoothly within the current line of text'],
              ['Default width', 'Expands to fill 100% of available parent width', 'Shrinks to fit only its own content width'],
              ['Box sizing control', 'Respects width, height, and vertical margin/padding', 'Ignores width/height; vertical margins do not push lines'],
              ['Common HTML5 tags', '<div>, <p>, <h1>–<h6>, <section>, <ul>, <article>', '<span>, <a>, <img>, <em>, <strong>, <code>'],
            ],
          },
        },
        {
          slideRef: 'Slide 6',
          heading: '2. display: block, inline & inline-block',
          body: 'You can override any element’s natural display mode with the `display` property. Setting `display: inline-block` gives you **the best of both worlds**: elements sit side-by-side inline while honoring explicit `width`, `height`, and vertical `padding`.',
          code: `div  { display: block; }  /* Default for <div> */
span { display: inline; } /* Default for <span>: pure inline CSS/JS hook */

/* Pill buttons sitting side-by-side with explicit dimensions */
.btn {
  display: inline-block;
  width: 120px;
  padding: 6px 12px;
  text-align: center;
}`,
          bullets: [
            '**Role of `<span>`:** Like `<div>` for blocks, `<span>` carries no visual styling of its own — it groups inline words or icons purely for CSS classes or JavaScript hooks.',
          ],
        },
        {
          slideRef: 'Slide 7',
          heading: '3. Hiding Elements: display: none vs. visibility: hidden',
          body: 'CSS offers two classic ways to hide an element, and understanding whether **layout space is preserved** is a favorite exam question.',
          code: `.gone      { display: none; }      /* Removed from layout flow AND invisible */
.invisible { visibility: hidden; } /* Invisible, but STILL reserves its box space! */`,
          table: {
            columns: ['Property', 'Visible on Screen?', 'Occupies Space in Layout?', 'Typical Use Case'],
            rows: [
              ['display: none', 'No', 'No — neighbors collapse into its space', 'Modals, dropdown menus, accordion panels toggled by JS'],
              ['visibility: hidden', 'No', 'Yes — leaves an empty gap of exact box size', 'Hiding an indicator without causing neighboring buttons to jump'],
            ],
          },
        },
        {
          slideRef: 'Slide 9',
          heading: '4. The Four Concentric Layers of the CSS Box Model',
          body: 'Every rendered element in CSS is a rectangular box composed of **four concentric layers**, ordered from inside out: **Content → Padding → Border → Margin**.',
          bullets: [
            '**1. Content:** The innermost area holding text, images, or child boxes, sized by `width` and `height` (in default `content-box`).',
            '**2. Padding:** Transparent inner cushion *between the content and the border*; painted by the element’s `background-color` / `background-image`.',
            '**3. Border:** A visible (or transparent) stroke wrapping around the padding and content.',
            '**4. Margin:** Transparent outer buffer *outside the border* separating this element from neighboring boxes (never shows the element’s background!).',
          ],
        },
        {
          slideRef: 'Slide 10',
          heading: '5. box-sizing: content-box vs. border-box (The Modern Fix)',
          body: 'By default (`box-sizing: content-box`), CSS adds `padding` and `border` **on top of** your declared `width` — causing `width: 50%` columns with padding to overflow `100%`! Switching to `box-sizing: border-box` tucks padding and border **inside** the declared `width`.',
          code: `/* Default content-box: rendered width = 200 + (20*2) + (5*2) = 250px! */
.old {
  width: 200px;
  padding: 20px;
  border: 5px solid black;
}

/* Modern border-box: rendered outer width = EXACTLY 200px (content shrinks to 150px) */
.new {
  box-sizing: border-box;
  width: 200px;
  padding: 20px;
  border: 5px solid black;
}

/* Universal modern CSS reset applied at the top of almost every stylesheet */
*, *::before, *::after {
  box-sizing: border-box;
}`,
          callout: {
            type: 'warning',
            title: 'Exam Math Formula: Total Box Width',
            text: 'In content-box: Rendered Border-Box Width = width + padding-left + padding-right + border-left + border-right. In border-box: Rendered Border-Box Width = declared width (as long as padding + border do not exceed it). Margins are ALWAYS outside both!',
          },
        },
        {
          slideRef: 'Slide 11',
          heading: '6. Fluid Bounds: width, height & min-/max- Variants',
          body: 'Fixed pixel dimensions break on narrow phone screens or overflow when dynamic user text grows. Combine fluid percentages with `max-width` and `min-height` so boxes adapt gracefully.',
          code: `.box   { width: 300px; height: 150px; }         /* Rigid fixed box */
.fluid { width: 100%; max-width: 600px; }       /* Full-width on mobile, capped at 600px on desktop! */
.card  { min-height: 200px; }                   /* At least 200px tall, expands if text wraps */`,
          bullets: [
            '**Responsive images & containers:** `max-width: 100%; height: auto;` prevents wide images from overflowing narrow parent cards.',
            '**Avoid fixed `height` on text cards:** Prefer `min-height` so translated text or zoomed fonts never spill out of the card.',
          ],
        },
        {
          slideRef: 'Slide 12',
          heading: '7. Inner Spacing with padding & Shorthand Clockwise Order',
          body: '`padding` creates breathing room between an element’s content and its border. You can set individual sides (`padding-top`, `padding-right`, `padding-bottom`, `padding-left`) or use concise 1-, 2-, 3-, or 4-value shorthands.',
          code: `p { padding: 20px; }               /* All 4 sides = 20px */
p { padding: 10px 20px; }          /* Top/Bottom = 10px, Left/Right = 20px */
p { padding: 5px 10px 15px 20px; } /* Clockwise TRBL: Top 5, Right 10, Bottom 15, Left 20 */`,
          bullets: [
            '**Clockwise mnemonic (`TRBL` — "TRouBLe"):** 4-value shorthands for both `padding` and `margin` always run **Top → Right → Bottom → Left**.',
            '**No negative padding:** Unlike `margin`, `padding` values **cannot** be negative.',
          ],
        },
        {
          slideRef: 'Slide 13',
          heading: '8. Outer Spacing: margin, Auto-Centering & Margin Collapsing',
          body: '`margin` separates an element’s border from adjacent elements, centers sized block containers horizontally via `margin: 0 auto;`, and exhibits **vertical margin collapsing** between adjacent blocks.',
          code: `p { margin: 20px; }      /* All 4 sides */
p { margin: 10px 0; }    /* Top/Bottom = 10px, Left/Right = 0 */

/* Classic recipe to horizontally center a block element with a defined width/max-width */
.container {
  max-width: 800px;
  margin: 0 auto;
}`,
          bullets: [
            '**Why `margin: 0 auto` requires a width:** A default block already spans `100%` width, leaving zero leftover horizontal space to split! Give it a `width` or `max-width` so `auto` left/right margins share the remaining space equally.',
            '**Vertical margin collapsing:** When a heading with `margin-bottom: 24px` sits directly above a paragraph with `margin-top: 16px`, their vertical gap does **not** become `40px` — it collapses into the **single larger margin (`24px`)**! (*Horizontal margins never collapse, and Flex/Grid item margins do not collapse.*)',
          ],
        },
        {
          slideRef: 'Slide 14',
          heading: '9. Border Properties & Rounded Corners (border-radius)',
          body: 'Borders frame boxes using three core sub-properties — `border-width`, `border-style`, and `border-color` — usually written with the `border` shorthand and softened with `border-radius`.',
          code: `div {
  border-width: 3px;          /* length or thin | medium | thick */
  border-style: solid;        /* REQUIRED! Default is none */
  border-color: #005f3a;
  border-radius: 12px;        /* Rounds all 4 corners */
}

/* Equivalent concise shorthand + circular avatar */
.card   { border: 3px solid #005f3a; border-radius: 12px; }
.avatar { border-radius: 50%; }`,
          bullets: [
            '**All 9 `border-style` values:** `none` (default!), `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset`, and `outset`.',
            '**Exam trap:** Setting `border-width: 4px; border-color: red;` without `border-style` renders **nothing**, because the initial `border-style` is `none`!',
          ],
        },
        {
          slideRef: 'Slide 15',
          heading: '10. Inline Alignment (text-align) & Handling Box overflow',
          body: '`text-align` aligns **inline content** (`left`, `right`, `center`, `justify`) inside a block container, while `overflow` controls what happens when content exceeds a box’s fixed `width` or `height`.',
          code: `p   { text-align: center; }                         /* Centers text/inline children, NOT the block itself */
div { width: 200px; height: 80px; overflow: auto; } /* Adds scrollbar ONLY if content overflows */`,
          table: {
            columns: ['overflow Value', 'Behavior When Content Exceeds Box'],
            rows: [
              ['visible (default)', 'Content spills outside the box borders without clipping'],
              ['hidden', 'Extra content is clipped cleanly at the padding box edge (no scrollbars)'],
              ['scroll', 'Always displays horizontal/vertical scrollbars even when content fits'],
              ['auto (recommended)', 'Displays scrollbars ONLY on axes where content actually overflows'],
            ],
          },
        },
        {
          slideRef: 'Slides 17–20',
          heading: '11. Background Color, Image, Repeat, Position & Attachment',
          body: 'CSS backgrounds paint behind an element’s **content and padding** (and under dashed/transparent borders). Always pair a `background-image` with a fallback `background-color` so text remains legible before the image loads.',
          code: `body {
  background-color: #f4f4f4;
  background-image: url('logo.png');
  background-repeat: no-repeat;          /* repeat (default) | no-repeat | repeat-x | repeat-y */
  background-position: bottom right;     /* keywords, px (50px 100px), or edge offsets (right 20px top 10px) */
  background-attachment: fixed;          /* scroll (default) | fixed (viewport watermark effect!) */
}`,
          bullets: [
            '**`background-repeat`:** `repeat` tiles both directions by default; `repeat-x` tiles horizontally; `repeat-y` tiles vertically; `no-repeat` renders once.',
            '**`background-position`:** Accepts keywords (`center`, `left top`), coordinates (`50px 100px` from top-left), or 4-part edge offsets (`right 20px top 10px`).',
            '**`background-attachment`:** `scroll` (default) scrolls away with the element, whereas `fixed` pins the background image to the browser viewport like a stationary watermark.',
          ],
        },
        {
          slideRef: 'Slide 21',
          heading: '12. Background Shorthand, cover vs. contain & CSS Gradients',
          body: 'The `background` shorthand combines image, repeat, position, and — after a forward slash `/` — `background-size`. CSS3 also generates smooth vector **linear** and **radial gradients** directly as background images with zero HTTP downloads!',
          code: `/* Shorthand: image + repeat + position / size */
header {
  background: #0b3d26 url('hero.jpg') no-repeat center / cover;
}

/* Resolution-independent CSS3 gradients (treated as background-image!) */
.card  { background: linear-gradient(135deg, #005f3a, #00b368); }
.badge { background: radial-gradient(circle, #ffd166, #ef476f); }`,
          bullets: [
            '**`background-size: cover` vs. `contain`:** `cover` scales the image to completely fill the box (cropping edges if aspect ratios differ), whereas `contain` fits the entire image inside the box without cropping (leaving letterbox space if needed).',
          ],
        },
        {
          slideRef: 'Slides 23–25',
          heading: '13. Positioning Part I: static, relative & absolute',
          body: 'The `position` property lets elements step out of normal top-to-bottom document flow using offset properties (`top`, `right`, `bottom`, `left`). Combining `position: relative` on a parent with `position: absolute` on a child is one of CSS’s most important UI patterns.',
          code: `div        { position: static; } /* Default: normal flow; top/left/z-index DO NOTHING */
span.badge { position: relative; top: -8px; left: 4px; } /* Nudged visually; keeps original space! */

/* Classic Parent-Anchor + Corner-Badge / Tooltip Pattern */
.card-container {
  position: relative; /* Establishes containing block without leaving normal flow */
}
.corner-tooltip {
  position: absolute; /* Removed from flow; anchored 10px from .card-container's top-right! */
  top: 10px;
  right: 10px;
}`,
          callout: {
            type: 'warning',
            title: 'Exam Trap: What Does position: absolute Measure Against?',
            text: 'An absolute element does NOT automatically measure from its direct parent! It anchors to its nearest ancestor whose position is ANYTHING OTHER THAN static (e.g., relative, absolute, fixed, or sticky). If none exists, it flies all the way up to the <html> root!',
          },
        },
        {
          slideRef: 'Slides 26–28',
          heading: '14. Positioning Part II: fixed, sticky & z-index Stacking',
          body: '`position: fixed` pins elements permanently to the browser viewport, while modern `position: sticky` acts `relative` until scrolling crosses a threshold (such as `top: 0`) and then sticks inside its parent section. Use `z-index` to control front-to-back overlap.',
          code: `/* Pinned to browser viewport at all times (removed from normal flow) */
.FloatingTopBar {
  position: fixed;
  top: 0; left: 0; width: 100%;
  z-index: 1000;
}

/* Hybrid: stays in flow, then sticks at top: 0 while its parent section scrolls */
h2.section-title {
  position: sticky;
  top: 0;
  background: white;
  z-index: 10;
}

/* Stacking order on positioned elements: higher integer renders in front */
.back  { position: absolute; z-index: 1; }
.front { position: absolute; z-index: 2; }`,
          table: {
            columns: ['position Value', 'In Normal Flow?', 'Offsets Relative To', 'Scroll Behavior'],
            rows: [
              ['static (default)', 'Yes', 'Offsets & z-index ignored', 'Scrolls normally with document'],
              ['relative', 'Yes (keeps space)', 'Its own normal flow position', 'Scrolls normally with document'],
              ['absolute', 'No (removed)', 'Nearest non-static ancestor (or <html>)', 'Scrolls with its containing ancestor'],
              ['fixed', 'No (removed)', 'Browser viewport window', 'Stays pinned on screen during scroll'],
              ['sticky', 'Yes (keeps space)', 'Scrollport + parent container bounds', 'Scrolls until threshold (top: 0), then sticks inside parent'],
            ],
          },
        },
        {
          slideRef: 'Slides 29–32',
          heading: '15. Floats, clear, DevTools Box Inspector & Moving to Flex/Grid',
          body: '`float: left` or `float: right` pulls an element to one side so inline text wraps around it (like a magazine photo), while `clear: both` forces a subsequent footer or heading below any floated boxes. Browser **DevTools (F12)** visualizes every element’s live box model as nested colored rectangles.',
          code: `img.thumb { float: left; margin-right: 12px; }
.sidebar  { float: right; width: 220px; }
.footer   { clear: both; } /* Drops below all left and right floated elements */`,
          bullets: [
            '**Reading the DevTools Box Diagram:** Shows exact computed pixel dimensions from inside out — e.g., `300 × 120` content (blue), `padding: 12` (green), `border: 2` (yellow), and `margin: 16` (orange) — making `border-box` vs. `content-box` and margin collapsing effortless to debug.',
            '**Why whole-page layouts moved beyond `float`:** Floats were invented for wrapping text around images; building multi-column pages with floats required brittle *clearfix* hacks and lacked vertical centering or equal-height columns — motivating **Flexbox** and **CSS Grid** in Lecture 4!',
          ],
        },
      ],
      appendix: [
        { syntax: '*, *::before, *::after { box-sizing: border-box; }', desc: 'Includes padding and border inside declared width and height.' },
        { syntax: '.container { max-width: 960px; margin: 0 auto; }', desc: 'Horizontally centers a sized block element.' },
        { syntax: 'background: #005f3a url("hero.jpg") no-repeat center / cover;', desc: 'Background shorthand with slash before background-size.' },
        { syntax: '.parent { position: relative; } .badge { position: absolute; top: 8px; right: 8px; }', desc: 'Anchors an absolute child inside its parent box.' },
        { syntax: '.header { position: sticky; top: 0; z-index: 50; }', desc: 'Pins a header upon reaching top: 0 while preserving normal flow.' },
      ],
      summary: [
        '**Display modes:** `block` stacks vertically at full width; `inline` flows within text and ignores `width`/`height`; `inline-block` flows inline while respecting box dimensions; `display: none` removes layout space whereas `visibility: hidden` keeps space reserved.',
        '**Box model & `border-box`:** Every box layers **Content → Padding → Border → Margin**. Applying `box-sizing: border-box` ensures padding and borders never inflate an element’s declared `width`.',
        '**Spacing nuances:** `margin: 0 auto` horizontally centers sized blocks, and adjacent vertical block margins **collapse** into the single larger margin.',
        '**Rich backgrounds:** Combine fallback `background-color`, `background-image`, `background-repeat`, `background-position`, `background-attachment` (`scroll` vs. `fixed`), `background-size` (`cover` vs. `contain`), and vector `linear-gradient()` / `radial-gradient()`.',
        '**Positioning & stacking:** `static` is normal flow; `relative` nudges in-place and anchors `absolute` children; `fixed` pins to the viewport; `sticky` sticks past a threshold (`top: 0`); `z-index` orders overlapping positioned elements.',
      ],
      quiz: [
        {
          id: 'cl3-q1',
          question: 'Under the default content-box model, what is the rendered border-box width of .card { width: 200px; padding: 20px; border: 5px solid black; margin: 15px; }?',
          options: [
            '200px',
            '225px',
            '250px (200 + 20×2 + 5×2)',
            '280px (includes margins inside border-box)',
          ],
          answerIndex: 2,
          explanation:
            'In content-box, left + right padding (40px) and left + right border (10px) are added to width (200px) = 250px. Margin (15px each side) sits outside the border box.',
        },
        {
          id: 'cl3-q2',
          question: 'What is the key layout difference between display: none and visibility: hidden?',
          options: [
            'display: none removes the space; visibility: hidden keeps it',
            'visibility: hidden deletes the node from the DOM permanently',
            'display: none only works on inline <span> elements',
            'There is no difference; they are aliases',
          ],
          answerIndex: 0,
          explanation:
            'display: none collapses the element’s space completely; visibility: hidden leaves an invisible box of the same dimensions in the layout.',
        },
        {
          id: 'cl3-q3',
          question: 'If .tooltip has position: absolute; top: 10px; right: 10px;, what will it position itself relative to?',
          options: [
            'Always the browser viewport, so it stays in the corner even while the page scrolls',
            'Always its direct parent element, even when that parent has position: static set',
            'Its nearest ancestor with a position value other than static (or <html> if none exists)',
            'The previous sibling element, measured from that sibling\'s top-right corner',
          ],
          answerIndex: 2,
          explanation:
            'Absolute positioning searches up the DOM tree for the closest positioned (non-static) ancestor; adding position: relative to a parent makes that parent the containing block.',
        },
        {
          id: 'cl3-q4',
          question: 'Two stacked paragraphs have margin-bottom: 30px on the first and margin-top: 20px on the second in normal block flow. What is the vertical space between their borders?',
          options: ['50px', '30px', '10px', '25px'],
          answerIndex: 1,
          explanation:
            'Adjacent vertical margins in normal block flow collapse into a single margin equal to the larger of the two values (30px).',
        },
        {
          id: 'cl3-q5',
          question: 'Why do width: 200px and margin-top: 20px have no visible effect on a <span>?',
          options: [
            '<span> is inline, so it ignores width and vertical margins',
            '<span> elements cannot be styled with CSS',
            'margin-top only works together with position: relative',
            'width only works with px units on <div> elements',
          ],
          answerIndex: 0,
          explanation:
            'Inline elements flow with the text and ignore width, height, and top/bottom margins. display: inline-block keeps the element in the line while honoring its box dimensions.',
        },
      ],
    },

    // =========================================================================
    // LECTURE 4 — Modern CSS Layout: Flexbox & Grid (32 Slides)
    // =========================================================================
    {
      id: 'css-l4',
      labId: 'lab-css-l4',
      number: 'Lecture 4',
      title: 'Modern CSS Layout: Flexbox & CSS Grid',
      subtitle:
        '1D Flexbox containers, axes, wrapping, gap & item sizing (order, flex-grow/shrink/basis, align-self) vs. 2D CSS Grid tracks, fr, repeat(auto-fit, minmax()), template areas, implicit grids & line spanning',
      sections: [
        {
          slideRef: 'Slides 3, 5',
          heading: '1. Recap: Why Flexbox & CSS Grid Replaced Float/Positioning Hacks',
          body: 'Lecture 3 showed why `float` and `position: absolute` were fragile substitutes for page layout: floats demanded *clearfix* hacks and struggled with vertical centering or equal-height cards, while absolute positioning tore elements out of document flow so dynamic text overlapped.',
          bullets: [
            '**Flexbox (CSS Flexible Box Layout):** Purpose-built **one-dimensional (1D)** layout system that distributes space and aligns items along a *single main axis* (a row **or** a column).',
            '**CSS Grid Layout:** Purpose-built **two-dimensional (2D)** layout system that controls **rows AND columns simultaneously**.',
          ],
        },
        {
          slideRef: 'Slides 7–8',
          heading: '2. Flexbox Architecture: Flex Container & Direct Flex Items',
          body: 'Applying `display: flex` (block-level container) or `display: inline-flex` (inline-level container) immediately activates Flexbox: its **direct children** become **flex items** arranged side-by-side in a row.',
          code: `.navbar { display: flex; }        /* Block-level flex container */
.pill   { display: inline-flex; } /* Shrink-wraps inline like inline-block, flex inside! */`,
          bullets: [
            '**Direct children only:** Grandchildren inside a flex item behave according to normal flow unless that flex item is *also* declared `display: flex` or `display: grid`.',
            '**Two property families:** **Container properties** (`flex-direction`, `flex-wrap`, `justify-content`, `align-items`, `align-content`, `gap`) govern overall arrangement; **Item properties** (`order`, `flex-grow`, `flex-shrink`, `flex-basis`, `flex`, `align-self`) customize individual children.',
          ],
        },
        {
          slideRef: 'Slide 9',
          heading: '3. Choosing the Main Axis with flex-direction',
          body: 'Every flex container has two perpendicular axes: the **main axis** (set by `flex-direction`) and the **cross axis** (perpendicular to the main axis). Everything in Flexbox revolves around which direction the main axis points!',
          code: `.row     { display: flex; flex-direction: row; }            /* Default: left -> right */
.reverse { display: flex; flex-direction: row-reverse; }    /* right -> left */
.col     { display: flex; flex-direction: column; }         /* top -> bottom */
.colrev  { display: flex; flex-direction: column-reverse; } /* bottom -> top */`,
          table: {
            columns: ['flex-direction', 'Main Axis (justify-content)', 'Cross Axis (align-items)'],
            rows: [
              ['row (default) / row-reverse', 'Horizontal (left ↔ right)', 'Vertical (top ↕ bottom)'],
              ['column / column-reverse', 'Vertical (top ↕ bottom)', 'Horizontal (left ↔ right)'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Exam Trap: Axes Rotate When flex-direction Is column!',
            text: 'Never memorize "justify-content = horizontal"! Memorize "justify-content = MAIN axis" and "align-items = CROSS axis". When flex-direction: column is active, justify-content aligns VERTICALLY and align-items aligns HORIZONTALLY!',
          },
        },
        {
          slideRef: 'Slide 10',
          heading: '4. Multi-Line Wrapping with flex-wrap & flex-flow',
          body: 'By default (`flex-wrap: nowrap`), flex items try to squeeze onto a **single line** (even overflowing if they cannot shrink enough). Setting `flex-wrap: wrap` allows items that exceed container width to flow cleanly onto additional lines.',
          code: `.gallery { display: flex; flex-wrap: nowrap; } /* Default: single line */
.gallery { display: flex; flex-wrap: wrap; }   /* Wraps excess items onto new rows */
.gallery { flex-flow: row wrap; }              /* Shorthand: <flex-direction> <flex-wrap> */`,
        },
        {
          slideRef: 'Slide 11',
          heading: '5. Main-Axis Distribution with justify-content',
          body: '`justify-content` distributes flex items — and any leftover free space — along the **main axis**.',
          code: `.row {
  display: flex;
  justify-content: space-between; /* flex-start (default) | flex-end | center | space-between | space-around | space-evenly */
}`,
          table: {
            columns: ['justify-content Value', 'How Free Space Is Distributed'],
            rows: [
              ['flex-start (default)', 'Items packed flush against the start of the main axis'],
              ['flex-end', 'Items packed flush against the end of the main axis'],
              ['center', 'Items grouped dead-center with equal space on outer edges'],
              ['space-between', 'First item flush at start, last item flush at end, equal gaps strictly BETWEEN items'],
              ['space-around', 'Equal space on both sides of each item (inner gaps appear 2× wider than outer edge gaps)'],
              ['space-evenly', 'Identical spacing everywhere — between items AND at both outer container edges'],
            ],
          },
        },
        {
          slideRef: 'Slides 12–13',
          heading: '6. Cross-Axis Alignment: align-items vs. align-content',
          body: 'Use `align-items` to align items within each flex line along the **cross axis**, and `align-content` to distribute **multiple wrapped lines** across the container’s cross-axis height.',
          code: `/* Single-line cross-axis alignment */
.toolbar {
  display: flex;
  height: 120px;
  align-items: center; /* stretch (default) | flex-start | center | flex-end | baseline */
}

/* Multi-line line-packing (ONLY works when flex-wrap: wrap creates 2+ lines!) */
.gallery {
  display: flex;
  flex-wrap: wrap;
  height: 400px;
  align-content: space-between; /* flex-start | center | space-between | space-around | stretch */
}`,
          bullets: [
            '**Default `stretch`:** Unless an item sets an explicit cross-axis size, `align-items: stretch` automatically gives sibling cards **equal height** in a flex row!',
            '**`align-content` trap:** `align-content` has **zero effect** on a single-line (`nowrap`) flex container.',
          ],
        },
        {
          slideRef: 'Slides 14–15',
          heading: '7. Clean Gutters with gap & Visual Reordering with order',
          body: 'The `gap` property inserts consistent gutters *strictly between* items (in both Flexbox and CSS Grid!) without adding unwanted outer edge margins. On individual flex items, `order` alters visual placement without rewriting HTML.',
          code: `.row {
  display: flex;
  gap: 16px; /* Shorthand for row-gap and column-gap */
}

/* Visual output order becomes: Item 4 (1) -> Item 2 (2) -> Item 1 (3) -> Item 3 (4) */
.item-1 { order: 3; }
.item-2 { order: 2; }
.item-3 { order: 4; }
.item-4 { order: 1; } /* Default order for all items is 0; negative values like -1 come first! */`,
          callout: {
            type: 'tip',
            title: 'Accessibility Note on order',
            text: 'order changes ONLY visual painting order — keyboard Tab navigation and screen readers still follow the underlying HTML DOM order. Do not scramble logical reading order with order!',
          },
        },
        {
          slideRef: 'Slides 16–17',
          heading: '8. Flex Item Sizing: flex-grow, flex-shrink & flex-basis',
          body: 'Three item-level properties govern how each flex child claims extra space or yields space when tight along the main axis.',
          code: `/* Proportional free-space sharing: Item 3 gets 4/6 (2/3); Items 1 & 2 each get 1/6 */
.col-a { flex-grow: 1; }   /* Default is 0 (do NOT expand into extra free space) */
.col-b { flex-grow: 1; }
.col-c { flex-grow: 4; }

/* Controlling shrink & starting size */
.icon-avatar {
  flex-basis: 48px;  /* Initial main-axis size before growing/shrinking */
  flex-shrink: 0;    /* Default is 1; 0 prevents avatar from squishing on narrow screens! */
}`,
          table: {
            columns: ['Flex Item Property', 'Default Value', 'Role Along the Main Axis'],
            rows: [
              ['flex-grow', '0', 'Share of leftover positive free space (0 = keep natural/basis size)'],
              ['flex-shrink', '1', 'Proportional rate at which item shrinks if items overflow container (0 = never shrink)'],
              ['flex-basis', 'auto', 'Starting size along main axis before free space or shrinkage is distributed'],
            ],
          },
        },
        {
          slideRef: 'Slides 18–19',
          heading: '9. The flex Shorthand, align-self & Real-World Flexbox Navbar',
          body: 'In production CSS, combine `flex-grow`, `flex-shrink`, and `flex-basis` into the **`flex` shorthand**, use `align-self` when a single item needs to override `align-items`, and build clean responsive navbars in four lines of CSS.',
          code: `/* flex: <flex-grow> <flex-shrink> <flex-basis>; */
.card-item { flex: 1 0 150px; }    /* Grows, never shrinks below 150px, starts at 150px */
.special   { align-self: center; } /* Overrides container's align-items for THIS item only */

/* Classic Responsive Navbar: Logo on left, links on right, vertically centered */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
  background: #005f3a;
  gap: 24px;
}
.navbar a { color: white; text-decoration: none; }`,
        },
        {
          slideRef: 'Slides 21–22',
          heading: '10. CSS Grid Fundamentals: display: grid, Rows & Columns',
          body: 'Setting `display: grid` (or `display: inline-grid`) creates a **2D grid container** where explicit column and row tracks are declared up front via `grid-template-columns` and `grid-template-rows`. Direct children automatically populate cells row-by-row in source order.',
          code: `.page {
  display: grid;
  grid-template-columns: 200px 1fr 2fr; /* Col 1 fixed 200px; Col 2 gets 1/3 remaining; Col 3 gets 2/3 */
  grid-template-rows: 100px auto;       /* Row 1 fixed 100px; Row 2 sizes to content */
}`,
        },
        {
          slideRef: 'Slide 23',
          heading: '11. Fluid Tracks: fr, repeat() & Responsive auto-fit + minmax()',
          body: 'The **`fr` (fraction) unit** distributes remaining free space after fixed tracks and gaps are subtracted. Combining `repeat()`, `auto-fit`, and `minmax()` creates a **self-adapting responsive card grid** without writing a single `@media` query!',
          code: `.three-col  { grid-template-columns: 1fr 2fr 1fr; }       /* 25% / 50% / 25% of free space */
.four-equal { grid-template-columns: repeat(4, 1fr); }    /* Concise 4 equal columns */

/* Responsive magic: fits as many >=200px cards per row as fit, stretching evenly to 1fr! */
.responsive-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.25rem;
}`,
          callout: {
            type: 'insight',
            title: 'How repeat(auto-fit, minmax(200px, 1fr)) Works',
            text: 'On a 900px screen, four 200px columns fit so each stretches to ~210px (1fr). Shrink the window to 450px and it automatically drops to two columns; shrink to 320px mobile and cards stack in one full-width column!',
          },
        },
        {
          slideRef: 'Slides 24–25',
          heading: '12. Declarative Page Skeletons with grid-template-areas & Named Lines',
          body: '`grid-template-areas` lets you draw an ASCII-art map of your application layout right inside CSS and assign children via `grid-area`. You can also name grid lines directly in square brackets (`[start]`, `[mid]`, `[end]`).',
          code: `.page {
  display: grid;
  grid-template-columns: 200px 1fr;
  grid-template-areas:
    "header  header"
    "sidebar main"
    "footer  footer";
  gap: 16px;
}

.header  { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main    { grid-area: main; }
.footer  { grid-area: footer; }

/* Optional named grid lines */
.named-tracks {
  grid-template-columns: [start] 1fr [mid] 2fr [end];
}`,
          bullets: [
            '**Rectangular regions:** Every named area in `grid-template-areas` must form a valid rectangle (use `.` for an intentionally empty cell), and every row string must have the same number of column tokens.',
          ],
        },
        {
          slideRef: 'Slides 26–27',
          heading: '13. The Implicit Grid (grid-auto-rows, grid-auto-flow) & Grid Gaps',
          body: 'When a grid container receives **more items than cells defined** in `grid-template-rows/columns`, CSS automatically generates extra tracks called the **implicit grid**. Control those auto-created tracks with `grid-auto-rows` and `grid-auto-flow`, and space cells with `gap`.',
          code: `.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: 150px;   /* Height of any automatically generated extra rows */
  grid-auto-flow: row;     /* row (default) | column | dense */
  row-gap: 16px;
  column-gap: 24px;
  gap: 16px 24px;          /* Shorthand: <row-gap> <column-gap> */
}`,
        },
        {
          slideRef: 'Slides 28–29',
          heading: '14. Cell Alignment (justify-items / align-items) & Line Spanning',
          body: 'Align items *inside their individual grid cells* using `justify-items` (horizontal) and `align-items` (vertical), or span a hero card across multiple columns and rows using **1-based grid line numbers** (`grid-column`, `grid-row`, and `span`).',
          code: `.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  justify-items: stretch; /* start | end | center | stretch (default) — inline/row axis inside cell */
  align-items: stretch;   /* start | end | center | stretch (default) — block/col axis inside cell */
}

/* Spanning multiple tracks by 1-based grid lines (N columns have N + 1 grid lines!) */
.hero-tile {
  grid-column: 1 / 3;      /* Starts at vertical line 1, ends at line 3 -> spans 2 columns! */
  grid-row: 1 / span 2;    /* Starts at horizontal line 1, spans 2 rows! */
}`,
          callout: {
            type: 'warning',
            title: 'Exam Trap: Grid Line Numbers vs. Column Count',
            text: 'A 3-column grid has FOUR vertical grid lines (1, 2, 3, 4)! Therefore grid-column: 1 / 3 spans TWO columns (between lines 1→2 and 2→3), NOT three. To span all 3 columns, write grid-column: 1 / 4 (or 1 / -1 for the full explicit grid)!',
          },
        },
        {
          slideRef: 'Slides 31–32',
          heading: '15. Flexbox vs. CSS Grid: When to Use Which & Hybrid UI Architecture',
          body: 'Flexbox and CSS Grid are **complementary partners, not competitors**. Most real-world web applications use **CSS Grid for the outer 2D page/card skeleton** and **Flexbox inside individual components** (navbars, card footers, badge pills).',
          table: {
            columns: ['Dimension / Criterion', 'Flexbox (display: flex)', 'CSS Grid (display: grid)'],
            rows: [
              ['Layout Dimension', 'One-dimensional (row OR column)', 'Two-dimensional (rows AND columns simultaneously)'],
              ['Sizing Philosophy', 'Content-out (driven by item sizes)', 'Layout-in (driven by explicit track definitions)'],
              ['Best Suited For', 'Navbars, toolbars, button groups, centering content', 'Whole-page skeletons, dashboards, responsive card galleries'],
              ['Typical Hybrid Role', 'Used INSIDE grid cells to align icons/buttons', 'Used as the OUTER macro layout container'],
            ],
          },
        },
      ],
      appendix: [
        { syntax: '.bar { display: flex; justify-content: space-between; align-items: center; gap: 1rem; }', desc: 'Canonical 1D Flexbox horizontal alignment with gap.' },
        { syntax: '.item { flex: 1 0 150px; align-self: center; }', desc: 'Flex shorthand (grow shrink basis) + single-item cross-axis override.' },
        { syntax: 'grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));', desc: 'Auto-wrapping responsive CSS Grid without media queries.' },
        { syntax: 'grid-template-areas: "header header" "sidebar main";', desc: 'Declarative named 2D grid regions paired with grid-area.' },
        { syntax: '.hero { grid-column: 1 / 3; grid-row: 1 / span 2; }', desc: 'Explicit 2×2 grid item spanning using 1-based grid lines.' },
      ],
      summary: [
        '**Flexbox is 1D; CSS Grid is 2D:** Use Flexbox for single-axis rows or columns (navbars, button groups) and CSS Grid when aligning rows and columns together (dashboards, galleries, page skeletons).',
        '**Flexbox axes rotate:** `justify-content` always follows the **main axis** (`flex-direction`) and `align-items` follows the **cross axis**; `align-content` only packs multiple wrapped lines (`flex-wrap: wrap`).',
        '**Flex item controls:** `order` (default `0`) shifts visual order; `flex: <grow> <shrink> <basis>` (defaults `0 1 auto`) controls space distribution; `align-self` overrides `align-items` on one child.',
        '**Grid power features:** `fr` shares remaining free space proportionally; `repeat(auto-fit, minmax(200px, 1fr))` creates responsive card grids; `grid-template-areas` maps named page regions; `grid-auto-rows` sizes implicit tracks.',
        '**Grid line math:** An N-column grid has N + 1 lines starting at `1`, so `grid-column: 1 / 3` spans **2 columns** (equivalent to `1 / span 2`).',
      ],
      quiz: [
        {
          id: 'cl4-q1',
          question: 'In a container with display: flex; flex-direction: column;, which property centers the flex items HORIZONTALLY?',
          options: [
            'justify-content: center;',
            'align-items: center;',
            'align-content: space-between;',
            'vertical-align: middle;',
          ],
          answerIndex: 1,
          explanation:
            'When flex-direction is column, the main axis is vertical and the cross axis is horizontal — so align-items controls horizontal alignment!',
        },
        {
          id: 'cl4-q2',
          question: 'Three flex items have flex-grow values of 1, 1, and 4 inside a wide row with 180px of extra free space. How much extra width does the third item receive?',
          options: ['60px (1/3 of 180px)', '90px (half of 180px)', '120px (4/6 of 180px)', '180px (all the space)'],
          answerIndex: 2,
          explanation:
            'Total flex-grow shares = 1 + 1 + 4 = 6. The third item receives 4/6 (two-thirds) of 180px = 120px, while the first two each receive 30px.',
        },
        {
          id: 'cl4-q3',
          question: 'How many columns does .hero { grid-column: 1 / 3; } span inside a 4-column CSS Grid?',
          options: ['1 column', '2 columns', '3 columns', 'All 4 columns'],
          answerIndex: 1,
          explanation:
            'Grid lines are 1-indexed boundaries around tracks: column 1 sits between lines 1 and 2, and column 2 sits between lines 2 and 3, so 1 / 3 spans 2 columns.',
        },
        {
          id: 'cl4-q4',
          question: 'When does the Flexbox property align-content have a visible effect?',
          options: [
            'Only on single-line containers with flex-wrap: nowrap',
            'Only when wrapping creates multiple flex lines',
            'Only on inline <span> elements',
            'Only inside CSS Grid cells',
          ],
          answerIndex: 1,
          explanation:
            'align-content distributes multiple wrapped flex lines across the cross axis; single-line flex containers ignore it.',
        },
        {
          id: 'cl4-q5',
          question: 'In a 1000px-wide grid container with no gap, what does grid-template-columns: 200px 1fr 2fr; produce?',
          options: [
            '200px, then about 266.67px and 533.33px',
            'Three equal columns of about 333px',
            'A 200px column, then two 400px columns',
            'Columns of 200px, 1px, and 2px',
          ],
          answerIndex: 0,
          explanation:
            'fr units share the space left after fixed tracks are placed: 1000 − 200 = 800px, divided into 3 fractions (1fr ≈ 266.67px, 2fr ≈ 533.33px).',
        },
      ],
    },
  ],

  // ===========================================================================
  // DEDICATED INTERACTIVE HTML/CSS LABS (Labs 1–4)
  // ===========================================================================
  labs: require('./labs/css3'), // story, steps and starter/solution files live in labs/css3/

  // ===========================================================================
  // MODULE CHEAT SHEET, EXAM TRAPS & MODULE QUIZ
  // ===========================================================================
  quickTable: {
    title: 'Complete CSS3 Cheat Sheet (Lectures 1–4)',
    columns: ['Concept', 'Syntax / Weight', 'Key Takeaway'],
    rows: [
      ['Combinators', 'space, >, +, ~', 'Descendant (any depth), direct child, adjacent sibling, general sibling'],
      ['Cascade Priority', 'UA < User < Author < Author !imp < User !imp', 'User !important is highest so reader accessibility settings always win'],
      ['Specificity', '1000 / 100 / 10 / 1', 'Inline style > #id > .class/[attr]/:hover > tag/::before; last rule wins ties'],
      ['Link Order', ':link -> :visited -> :hover -> :active', 'LoVe HAte (LVHA) ensures :hover and :active are not overridden'],
      ['Length Units', 'rem vs. em vs. vw/vh vs. px', 'rem scales cleanly from root <html>; em compounds when nested'],
      ['Variables & Media', ':root { --c: #005a32; } + @media', 'Read with var(--c); adapt layouts conditionally at viewport breakpoints'],
      ['Box Sizing', 'box-sizing: border-box', 'Includes padding & border inside declared width/height'],
      ['Positioning', 'static | relative | absolute | fixed | sticky', 'relative anchors absolute children; sticky pins past top: 0 inside parent'],
      ['Flexbox (1D)', 'display: flex; justify-content; align-items', 'Main axis follows flex-direction; flex: <grow> <shrink> <basis>'],
      ['CSS Grid (2D)', 'repeat(auto-fit, minmax(200px, 1fr))', 'Simultaneous rows + columns, named template areas, 1-based line spanning'],
    ],
  },

  examTraps: [
    'When flex-direction is set to column, the main axis becomes vertical — so justify-content controls VERTICAL spacing and align-items controls HORIZONTAL alignment!',
    'Inherited styles have ZERO specificity: even a 1-point element selector like em { color: crimson; } beats an inherited color from #banner p { color: black; }.',
    'User !important declarations outrank Author !important declarations in the CSS cascade to protect reader accessibility.',
    'Write link pseudo-classes in LoVe HAte order (:link → :visited → :hover → :active); placing :visited after :hover breaks hover colors on visited links.',
    'In default box-sizing: content-box, padding and border ADD onto declared width (200px + 20px×2 + 5px×2 = 250px); use box-sizing: border-box to keep outer width at 200px.',
    'position: absolute anchors to the nearest NON-STATIC ancestor (not necessarily its direct parent!), and z-index has no effect on position: static elements in normal flow.',
    'display: none removes the element completely from layout flow, whereas visibility: hidden hides it visually while still reserving its empty box space.',
    'A 3-column CSS Grid has 4 grid lines (1, 2, 3, 4), so grid-column: 1 / 3 spans TWO columns, not three!',
  ],

  moduleQuiz: [
    {
      id: 'cm-1',
      question:
        'Two rules in the same author stylesheet match the same paragraph: .article p { color: navy; } and p.summary { color: teal; }. If p.summary appears LATER in the CSS file, which color renders?',
      options: [
        'navy, because the descendant combinator adds extra specificity to .article p',
        'teal, because both score (0, 0, 1, 1) = 11 and the later rule in source order wins the tie',
        'black, because two tied rules cancel each other out and the default applies',
        'navy, because when specificity ties, the first rule in the file always wins',
      ],
      answerIndex: 1,
      explanation:
        'Combinators add 0 specificity: both selectors contain 1 class and 1 element (score 11), so CSS breaks the tie in favor of the rule declared later in source order.',
    },
    {
      id: 'cm-2',
      question:
        'Which position value keeps a section heading in normal document flow until scrolling reaches top: 0, then pins it while its parent container remains on screen?',
      options: ['position: absolute', 'position: fixed', 'position: sticky', 'position: static'],
      answerIndex: 2,
      explanation:
        'position: sticky behaves like relative in normal flow until crossing a scroll threshold (such as top: 0), then sticks like fixed within its parent container.',
    },
    {
      id: 'cm-3',
      question:
        'Which CSS Grid declaration automatically wraps cards into as many >=220px columns as fit on screen and stretches them evenly without media queries?',
      options: [
        'repeat(auto-fit, minmax(220px, 1fr))',
        'display: inline-block; width: 220px;',
        'flex-direction: column-reverse;',
        'float: auto;',
      ],
      answerIndex: 0,
      explanation:
        'repeat(auto-fit, minmax(220px, 1fr)) dynamically calculates how many 220px tracks fit per row and distributes leftover space equally via 1fr.',
    },
    {
      id: 'cm-4',
      question:
        'Why must border-style (e.g., solid) be specified when setting border: 2px solid #005a32;?',
      options: [
        'Because border-style defaults to none',
        'Because border-color defaults to transparent white',
        'Because border-radius requires solid borders to work',
        'Because W3C forbids numeric pixel border widths without keywords',
      ],
      answerIndex: 0,
      explanation:
        'The CSS initial value for border-style is none; without a visible style keyword (solid, dashed, dotted, etc.), border-width computes to 0.',
    },
    {
      id: 'cm-5',
      question:
        'Which pseudo-element syntax correctly injects a decorative star before every .badge element’s text in CSS3?',
      options: [
        '.badge:star { text: "★ "; }',
        '.badge::before { content: "★ "; }',
        '.badge[before="★ "]',
        '.badge > before { value: "★ "; }',
      ],
      answerIndex: 1,
      explanation:
        'CSS3 pseudo-elements use double colons (::before / ::after) paired with the required content property.',
    },
    {
      id: 'cm-6',
      question:
        'What is the correct order for styling the four anchor link state pseudo-classes so interaction states override visited/unvisited states?',
      options: [
        ':hover -> :active -> :link -> :visited',
        ':visited -> :link -> :active -> :hover',
        ':link -> :visited -> :hover -> :active',
        ':active -> :hover -> :visited -> :link',
      ],
      answerIndex: 2,
      explanation:
        'All four have identical specificity (10 for the pseudo-class), so :link and :visited must come before :hover, and :active last (LoVe HAte).',
    },
    {
      id: 'cm-7',
      question: 'Which selector matches every <a> that is a DIRECT child of <nav>?',
      options: [
        'nav > a',
        'nav + a',
        'nav a',
        'nav ~ a',
      ],
      answerIndex: 0,
      explanation:
        '> is the child combinator. A space selects any descendant, + selects the immediately following sibling, and ~ selects any later sibling.',
    },
    {
      id: 'cm-8',
      question: 'What does rgba(0, 0, 0, 0.5) represent?',
      options: [
        'Red at 50% brightness',
        'Solid gray',
        'Black at 50% opacity',
        'An invalid color',
      ],
      answerIndex: 2,
      explanation:
        'The fourth value of rgba() is the alpha channel, from 0 (transparent) to 1 (opaque).',
    },
    {
      id: 'cm-9',
      question: 'Which rule wins for the same paragraph: #main p or .content .text p?',
      options: [
        '.content .text p, because it has more selectors',
        'Neither; the browser default color is used',
        'Whichever of the two comes later in the file',
        '#main p, because one ID outweighs any number of classes',
      ],
      answerIndex: 3,
      explanation:
        '#main p scores (0,1,0,1) while .content .text p scores (0,0,2,1). The ID column is compared first.',
    },
    {
      id: 'cm-10',
      question: 'Why should a font-family list end with a generic family, as in font-family: "Inter", Arial, sans-serif;?',
      options: [
        'The browser ignores the whole list if it is missing',
        'Generic families download faster from Google Fonts',
        'So the browser still has a fallback font of the right style',
        'It forces the text to render in a bold weight',
      ],
      answerIndex: 2,
      explanation:
        'The browser tries each font in order. The generic family (serif, sans-serif, monospace) is the final guaranteed fallback.',
    },
    {
      id: 'cm-11',
      question: 'Which media query applies styles only when the viewport is 768px wide or less?',
      options: [
        '@media (min-width: 768px) { ... }',
        '@media (max-width: 768px) { ... }',
        '@viewport (768px) { ... }',
        '@media screen = 768px { ... }',
      ],
      answerIndex: 1,
      explanation:
        'max-width means "up to and including" this width; min-width means "this width and wider".',
    },
    {
      id: 'cm-12',
      question: 'With @media (max-width: 480px) { .grid { flex-direction: column; } }, what happens on a 1024px-wide desktop screen?',
      options: [
        'The column layout is applied at every width',
        'The media query throws a CSS parse error',
        'The page switches over to its print styles',
        'The rule is ignored; base styles apply',
      ],
      answerIndex: 3,
      explanation: 'max-width: 480px only matches screens 480px wide or narrower, so desktop screens keep the base styles (CSS Lecture 2, Slide 35).',
    },
    {
      id: 'cm-13',
      question: 'Which shorthand gives 10px top/bottom and 20px left/right margin?',
      options: [
        'margin: 10 20;',
        'margin: 10px 20px 10px;',
        'margin: 20px 10px;',
        'margin: 10px 20px;',
      ],
      answerIndex: 3,
      explanation:
        'With two values, the first sets top and bottom and the second sets left and right. Unitless lengths other than 0 are invalid.',
    },
    {
      id: 'cm-14',
      question: 'What does margin: 0 auto; do to a block element with width: 600px?',
      options: [
        'Removes its width so it fills the parent',
        'Floats it to the left edge of its parent',
        'Centers it horizontally inside its parent',
        'Centers it vertically inside its parent',
      ],
      answerIndex: 2,
      explanation:
        'Auto left and right margins split the remaining horizontal space equally. This only works on block elements with a set width.',
    },
    {
      id: 'cm-15',
      question: 'Which position value takes an element out of normal flow and pins it to the viewport so it stays visible while scrolling?',
      options: [
        'static',
        'fixed',
        'relative',
        'sticky',
      ],
      answerIndex: 1,
      explanation:
        'position: fixed is placed relative to the viewport. sticky stays in normal flow until a scroll threshold is reached and is limited by its parent.',
    },
    {
      id: 'cm-16',
      question: 'What does z-index control?',
      options: [
        'The zoom level of an element on the page',
        'How transparent an element appears on screen',
        'The left-to-right order of flex or grid items',
        'The stacking order of overlapping positioned elements',
      ],
      answerIndex: 3,
      explanation:
        'Higher z-index values are drawn on top. It applies to positioned elements (not static) and to flex/grid items.',
    },
    {
      id: 'cm-17',
      question: 'Which property lets flex items move onto multiple lines when they don\'t fit on one?',
      options: [
        'flex-direction: wrap;',
        'overflow: wrap;',
        'align-content: wrap;',
        'flex-wrap: wrap;',
      ],
      answerIndex: 3,
      explanation:
        'By default flex items stay on one line and shrink. flex-wrap: wrap moves them to new lines instead.',
    },
    {
      id: 'cm-18',
      question: 'What does gap: 1rem do in a flex or grid container?',
      options: [
        'Adds 1rem of padding inside every item in the container',
        'Adds 1rem of space between items, but not around the outer edges',
        'Adds 1rem of margin around the outside of the container',
        'Draws a 1rem border line between neighbouring items',
      ],
      answerIndex: 1,
      explanation:
        'gap replaces margin hacks for gutters. It only adds space between tracks or items.',
    },
    {
      id: 'cm-19',
      question: 'When is CSS Grid usually a better fit than Flexbox?',
      options: [
        'Never, because Flexbox replaced Grid in CSS3',
        'Only for styling text inside paragraphs',
        'For a single row of navigation links',
        'For two-dimensional layouts with rows and columns',
      ],
      answerIndex: 3,
      explanation:
        'Flexbox is one-dimensional (a row OR a column). Grid controls both dimensions at once.',
    },
    {
      id: 'cm-20',
      question: 'What does background-size: cover do?',
      options: [
        'Repeats the image as tiles until the whole box is covered',
        'Shows the whole image and may leave empty space at the edges',
        'Scales the image to fill the box, keeping its ratio and cropping if needed',
        'Stretches the image to the exact box size, distorting it',
      ],
      answerIndex: 2,
      explanation:
        'cover fills the box and may crop. contain shows the whole image and may leave empty space.',
    },
  ],
};
