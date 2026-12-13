// routes/moduleRoutes.js — Course Modules, 27 Full-Slide Lectures & 27 Dedicated Labs API (Node.js Lecture 11)

const express = require('express');
const { getModules } = require('../data/questionStore');

const router = express.Router();

function summarizeModule(mod) {
  const labs = mod.labs || [];
  return {
    slug: mod.slug,
    title: mod.title,
    shortLabel: mod.shortLabel,
    accent: mod.accent,
    lecturesLabel: mod.lecturesLabel,
    summary: mod.summary,
    highlights: mod.highlights || [],
    lectureCount: mod.lectures.length,
    labCount: labs.length,
    moduleQuizCount: mod.moduleQuiz.length,
    lectures: mod.lectures.map((lec) => ({
      id: lec.id,
      labId: lec.labId,
      number: lec.number,
      title: lec.title,
      subtitle: lec.subtitle,
      sectionCount: lec.sections.length,
    })),
    labs: labs.map((lab) => ({
      id: lab.id,
      lectureId: lab.lectureId,
      number: lab.number,
      title: lab.title,
    })),
  };
}

// GET /api/modules — List all 5 modules + lecture/lab outlines (supports ?search=keyword)
router.get('/', (req, res) => {
  const modulesData = getModules();
  const search = (req.query.search || '').trim().toLowerCase();

  let filtered = modulesData;
  if (search) {
    filtered = modulesData.filter(
      (mod) =>
        mod.title.toLowerCase().includes(search) ||
        mod.summary.toLowerCase().includes(search) ||
        mod.lectures.some(
          (lec) =>
            lec.title.toLowerCase().includes(search) ||
            lec.subtitle.toLowerCase().includes(search) ||
            lec.sections.some((s) => s.heading.toLowerCase().includes(search))
        ) ||
        (mod.labs || []).some((lab) => lab.title.toLowerCase().includes(search))
    );
  }

  res.status(200).json(filtered.map(summarizeModule));
});

// GET /api/modules/:slug — Fetch full module (all full-slide lectures, dedicated labs, cheat sheet, traps & quiz)
router.get('/:slug', (req, res) => {
  const modulesData = getModules();
  const mod = modulesData.find((item) => item.slug === req.params.slug);
  if (!mod) {
    return res.status(404).json({ error: `Module '${req.params.slug}' not found.` });
  }
  res.status(200).json(mod);
});

// GET /api/modules/:slug/lectures/:lectureId — Fetch a single full-slide lecture with prev/next links
router.get('/:slug/lectures/:lectureId', (req, res) => {
  const modulesData = getModules();
  const mod = modulesData.find((item) => item.slug === req.params.slug);
  if (!mod) {
    return res.status(404).json({ error: `Module '${req.params.slug}' not found.` });
  }

  const index = mod.lectures.findIndex((lec) => lec.id === req.params.lectureId);
  if (index === -1) {
    return res.status(404).json({ error: `Lecture '${req.params.lectureId}' not found.` });
  }

  res.status(200).json({
    moduleSlug: mod.slug,
    moduleTitle: mod.title,
    lecture: mod.lectures[index],
    prevLectureId: index > 0 ? mod.lectures[index - 1].id : null,
    nextLectureId: index < mod.lectures.length - 1 ? mod.lectures[index + 1].id : null,
  });
});

// GET /api/modules/:slug/labs/:labId — Fetch a single dedicated lab with prev/next links
router.get('/:slug/labs/:labId', (req, res) => {
  const modulesData = getModules();
  const mod = modulesData.find((item) => item.slug === req.params.slug);
  if (!mod) {
    return res.status(404).json({ error: `Module '${req.params.slug}' not found.` });
  }

  const labs = mod.labs || [];
  const index = labs.findIndex((lab) => lab.id === req.params.labId);
  if (index === -1) {
    return res.status(404).json({ error: `Lab '${req.params.labId}' not found.` });
  }

  res.status(200).json({
    moduleSlug: mod.slug,
    moduleTitle: mod.title,
    lab: labs[index],
    prevLabId: index > 0 ? labs[index - 1].id : null,
    nextLabId: index < labs.length - 1 ? labs[index + 1].id : null,
  });
});

module.exports = router;
