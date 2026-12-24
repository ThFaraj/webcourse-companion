// backend/data/modulesData.js — Clean Aggregator Applying Authentic Slide Palettes & Per-Lecture Appendix

const html5 = require('./curriculum/html5');
const css3 = require('./curriculum/css3');
const javascript = require('./curriculum/javascript');
const react = require('./curriculum/react');
const nodejs = require('./curriculum/nodejs');
const appendixData = require('./curriculum/appendixData');

// Exact header banner colors sampled directly from the 5 modules' slides:
// - HTML5 slides: Deep Prussian Navy (#004475)
// - CSS3 slides:  Deep Forest Emerald (#005a32)
// - JS slides:    Royal Beamer Indigo (#2b2eb3)
// - React slides: Royal Beamer Indigo + Cyan Code Frame (#2b2eb3 / #38bdf8)
// - Node slides:  Beamer Indigo + Express Emerald (#2b2eb3 / #0c6b37)
// These match the --mod-banner values in frontend/src/styles/main.css (.module-theme).
const SLIDE_PALETTES = {
  html5: '#004475',
  css3: '#005a32',
  javascript: '#2b2eb3',
  react: '#2b2eb3',
  nodejs: '#2b2eb3',
};

const rawModules = [html5, css3, javascript, react, nodejs];

// Slide count per lecture: the recorded totalSlides when available, otherwise the highest
// slide number referenced by that lecture's sections (e.g. "Slides 31–33" -> 33).
function lectureSlideCount(lec) {
  if (lec.totalSlides) return lec.totalSlides;
  const numbers = lec.sections.flatMap((s) => (String(s.slideRef || '').match(/\d+/g) || []).map(Number));
  return numbers.length ? Math.max(...numbers) : 0;
}

// Ensures every module label ends with its total slide count, e.g. "Lectures 4–7 · 134 Slides"
function withSlideCount(label, total) {
  if (!total || /\d+ Slides/.test(label)) return label;
  return `${label} · ${total} Slides`;
}

const modulesData = rawModules.map((mod) => {
  const lectures = mod.lectures.map((lec) => ({
    ...lec,
    totalSlides: lectureSlideCount(lec),
    appendix: appendixData[lec.id] || [],
  }));
  const slideCount = lectures.reduce((sum, lec) => sum + lec.totalSlides, 0);

  return {
    ...mod,
    accent: SLIDE_PALETTES[mod.slug] || mod.accent,
    slideCount,
    lecturesLabel: withSlideCount(mod.lecturesLabel, slideCount),
    lectures,
  };
});

module.exports = modulesData;
