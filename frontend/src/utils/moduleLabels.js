// src/utils/moduleLabels.js — Consistent module labels on every card and banner
// - Lecture ranges run continuously across the course: HTML5 1–3, CSS3 4–7, JavaScript 8–13,
//   React 14–22, Node.js 23–28 (28 lectures in total).
// - Every label shows its total slide count, e.g. "Lectures 4–7 (All 4 Decks · 134 Slides)",
//   even if the API sends an older label without it.

const MODULE_INFO = {
  html5: { range: '1–3', slides: 95 },
  css3: { range: '4–7', slides: 134 },
  javascript: { range: '8–13', slides: 197 },
  react: { range: '14–22', slides: 338 },
  nodejs: { range: '23–28', slides: 197 },
};

export function lecturesLabelWithSlides(mod) {
  let label = mod?.lecturesLabel || '';
  const info = MODULE_INFO[mod?.slug];
  if (!info) return label;

  // Continuous lecture numbering across all five modules
  label = label.replace(/^Lectures\s+\d+\s*[–-]\s*\d+/, `Lectures ${info.range}`);

  // Total slide count
  if (!/Slides\)/.test(label)) {
    const total = mod.slideCount || info.slides;
    label = label.replace(/\)\s*$/, ` · ${total} Slides)`);
  }
  return label;
}
