// src/utils/appendix.js — Builds the "Main Concepts & Ideas" list for a lecture's appendix
// One line per lecture section: "**Section heading:** first sentence of that section",
// so the appendix always reflects the full, slide-by-slide lecture content.

const MAX_LENGTH = 230;

// Keep the one-line concept clean: drop bold/italic markers from the sentence (the heading stays bold),
// and keep `code` pills only when every backtick is paired.
function cleanMarkdown(text) {
  let out = text.replace(/\*+/g, '');
  if ((out.match(/`/g) || []).length % 2 === 1) out = out.replace(/`/g, '');
  return out;
}

function firstSentence(body) {
  const text = String(body || '').replace(/\s+/g, ' ').trim();
  if (!text) return '';
  const match = text.match(/^.{20,}?[.!?](?=\s|$)/);
  let sentence = match ? match[0] : text;
  if (sentence.length > MAX_LENGTH) {
    sentence = `${sentence.slice(0, MAX_LENGTH).replace(/\s+\S*$/, '')}…`;
  }
  return cleanMarkdown(sentence);
}

export function sectionConcepts(lecture) {
  return (lecture?.sections || []).map((sec) => {
    const heading = String(sec.heading || '').replace(/^\d+\.\s*/, '').replace(/[*`]/g, '');
    const idea = firstSentence(sec.body);
    // e.g. "**Role of the Doctype** (Slides 10–11): first sentence…" so every idea points back to its slides
    const where = sec.slideRef ? ` (${sec.slideRef})` : '';
    return idea ? `**${heading}**${where}: ${idea}` : `**${heading}**${where}`;
  });
}

// Every lecture's syntax entries in one list (module cheat sheet / module questions).
// Each entry is copied with its lecture number added, so "Slides 10–11" can be shown as
// "Lecture 1 · Slides 10–11" — slide numbers alone are ambiguous across a whole module.
export function moduleSyntax(lectures = []) {
  return lectures.flatMap((lec) =>
    (lec.appendix || []).map((item) => ({ ...item, lecture: lec.number }))
  );
}
