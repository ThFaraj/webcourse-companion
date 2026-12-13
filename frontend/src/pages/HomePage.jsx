// src/pages/HomePage.jsx — Course Dashboard: 5 Modules + Revision & Exams, 28 Lectures, 28 Labs & Live Search (React L2, L4, L7)

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api';
import ModuleCard from '../components/ModuleCard';
import StarBanner from '../components/StarBanner';
import {
  getBestLocalExam,
  getCompletedLabs,
  getPassedQuizzes,
  getStudiedLectures,
} from '../utils/progressStorage';
import { usePageTitle } from '../utils/usePageTitle';

export default function HomePage() {
  usePageTitle('');
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [kind, setKind] = useState('all'); // 'all' | 'lectures' | 'labs'
  const [moduleFilter, setModuleFilter] = useState('all'); // a module slug, or 'all'

  const studiedLectures = getStudiedLectures();
  const completedLabs = getCompletedLabs();
  const passedQuizzes = getPassedQuizzes();
  const bestRevision = getBestLocalExam('revision');
  const bestFinal = getBestLocalExam('final');

  useEffect(() => {
    let cancelled = false;

    async function loadModules() {
      try {
        setLoading(true);
        const data = await apiRequest('/modules');
        if (!cancelled) setModules(data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadModules();
    return () => {
      cancelled = true;
    };
  }, []);

  const totalLectures = modules.reduce((sum, m) => sum + m.lectureCount, 0) || 28;
  const totalLabs = modules.reduce((sum, m) => sum + (m.labCount || m.lectureCount), 0) || 28;
  const passedModuleQuizzes = modules.filter((m) =>
    passedQuizzes.includes(`mod:${m.slug}`)
  ).length;

  const query = search.trim().toLowerCase();
  const matches = (...texts) => texts.some((t) => (t || '').toLowerCase().includes(query));

  // Module cards: limited by the module filter, and by the search text when there is one
  const filteredModules = modules.filter((mod) => {
    if (moduleFilter !== 'all' && mod.slug !== moduleFilter) return false;
    if (!query) return true;
    return (
      matches(mod.title, mod.summary) ||
      mod.lectures.some((lec) => matches(lec.title, lec.subtitle)) ||
      (mod.labs || []).some((lab) => matches(lab.title, ...(lab.concepts || [])))
    );
  });

  // Direct results: every lecture and lab that matches, honouring both filters
  const searching = query.length > 0 || kind !== 'all' || moduleFilter !== 'all';
  const results = searching
    ? modules
        .filter((mod) => moduleFilter === 'all' || mod.slug === moduleFilter)
        .flatMap((mod) => [
          ...(kind === 'labs'
            ? []
            : mod.lectures
                .filter((lec) => !query || matches(lec.title, lec.subtitle))
                .map((lec) => ({
                  key: lec.id,
                  type: 'Lecture',
                  mod,
                  number: lec.number,
                  title: lec.title,
                  to: `/modules/${mod.slug}/lectures/${lec.id}`,
                  done: studiedLectures.includes(lec.id),
                }))),
          ...(kind === 'lectures'
            ? []
            : (mod.labs || [])
                .filter((lab) => !query || matches(lab.title, ...(lab.concepts || [])))
                .map((lab) => ({
                  key: lab.id,
                  type: 'Lab',
                  mod,
                  number: lab.number,
                  title: lab.title,
                  to: `/modules/${mod.slug}/labs/${lab.id}`,
                  done: completedLabs.includes(lab.id),
                }))),
        ])
    : [];

  // The "Revision & Exams" card stays last so it sits at the bottom-right of the grid
  const showRevisionCard =
    moduleFilter === 'all' &&
    (!query || ['revision', 'exam', 'final'].some((word) => word.startsWith(query) || query.includes(word)));

  return (
    <div className="section-stack">
      <StarBanner />
      <section className="hero">
        <div className="hero-main">
          <h1>WebCourse Companion</h1>
          <p>
            Master every single slide across all 28 lectures, practice in 28 dedicated
            hands-on Labs, review with the sticky Syntax Appendix, and test yourself with
            end-of-lecture quizzes, module questions, and the Revision &amp; Exams module.
          </p>
          <div className="hero-stats">
            <span className="stat-pill">
              {studiedLectures.length} / {totalLectures} Lectures Studied
            </span>
            <span className="stat-pill">
              {completedLabs.length} / {totalLabs} Practical Labs Done
            </span>
            <span className="stat-pill">
              {passedModuleQuizzes} / {modules.length || 5} Module Questions Passed
            </span>
          </div>
        </div>

        {/* Arabic du'a card: a carved wooden plaque with gilded letters and brass pins.
            lang/dir tell the browser this text is Arabic and reads right-to-left. */}
        <aside className="hero-dua" lang="ar" dir="rtl">
          <div className="hero-dua-panel">
            <p className="hero-dua-text">
              إذا استفدت من الموقع
              <br />
              فادعُ لصاحبه في ظهر الغيب
            </p>
          </div>
        </aside>
      </section>

      <section aria-label="Course modules">
        {/* Search: centred, with filters for the kind of content and the module */}
        <div className="home-search" role="search">
          <div className="home-search-box">
            <span className="home-search-icon" aria-hidden="true">🔍</span>
            <input
              type="search"
              className="home-search-input"
              placeholder="Search lectures and labs — e.g. Flexbox, reduce, DOM, useEffect, JWT"
              aria-label="Search lectures and labs"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="home-search-filters">
            <div className="home-filter-chips" role="group" aria-label="Show">
              {[
                ['all', 'All'],
                ['lectures', 'Lectures'],
                ['labs', 'Labs'],
              ].map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  className={`home-chip${kind === value ? ' is-active' : ''}`}
                  aria-pressed={kind === value}
                  onClick={() => setKind(value)}
                >
                  {label}
                </button>
              ))}
            </div>
            <select
              className="home-module-select"
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value)}
              aria-label="Filter by module"
            >
              <option value="all">All modules</option>
              {modules.map((mod) => (
                <option key={mod.slug} value={mod.slug}>
                  {mod.shortLabel}
                </option>
              ))}
            </select>
            {searching && (
              <button
                type="button"
                className="home-chip"
                onClick={() => {
                  setSearch('');
                  setKind('all');
                  setModuleFilter('all');
                }}
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {searching && !loading && !error && (
          <section className="home-results" aria-label="Search results">
            <p className="muted home-results-count">
              {results.length === 0
                ? `Nothing matched${query ? ` “${search.trim()}”` : ''}.`
                : `${results.length} ${results.length === 1 ? 'result' : 'results'}`}
            </p>
            <ul className="home-results-list">
              {results.map((r) => (
                <li key={r.key} className="module-theme" data-module={r.mod.slug}>
                  <Link to={r.to} className="home-result">
                    <span className={`home-result-type is-${r.type.toLowerCase()}`}>{r.type}</span>
                    <span className="home-result-module">{r.mod.shortLabel}</span>
                    <span className="home-result-title">
                      <strong>{r.number}:</strong> {r.title}
                    </span>
                    {r.done && <span className="home-result-done" aria-label="done">✓</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {loading && <p className="muted">Loading curriculum...</p>}
        {error && <div className="alert alert-error">{error}</div>}

        {!loading && !error && (filteredModules.length > 0 || showRevisionCard) && (
          <div className="card-grid home-card-grid">
            {filteredModules.map((mod) => {
              const studiedInMod = mod.lectures.filter((lec) =>
                studiedLectures.includes(lec.id)
              ).length;
              const doneLabsInMod = (mod.labs || []).filter((lab) =>
                completedLabs.includes(lab.id)
              ).length;

              return (
                <ModuleCard
                  key={mod.slug}
                  module={mod}
                  studiedCount={studiedInMod}
                  completedLabsCount={doneLabsInMod}
                  moduleQuizPassed={passedQuizzes.includes(`mod:${mod.slug}`)}
                >
                  <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', width: '100%', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Link to={`/modules/${mod.slug}`} className="btn btn-sm btn-module">
                      Lectures ({mod.lectureCount}) →
                    </Link>
                    <Link
                      to={`/modules/${mod.slug}/labs`}
                      className="btn btn-outline btn-sm"
                    >
                      🧪 Labs ({mod.labCount || mod.lectureCount})
                    </Link>
                  </div>
                </ModuleCard>
              );
            })}

            {showRevisionCard && (
              <article className="card module-card revision-card">
                <div className="module-card-strip" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="card-top">
                  <span className="badge">Revision (80) · Final (80)</span>
                </div>

                <h3 style={{ fontSize: '1.18rem' }}>Revision &amp; Exams</h3>
                <ul className="card-highlights">
                  <li>Module-by-module Revision Exam with key-point recaps — 16 questions per module (80)</li>
                  <li>Final Exam focused on JavaScript, React &amp; Node.js (80)</li>
                </ul>

                <p className="muted module-card-progress" style={{ fontSize: '0.82rem', marginBottom: 0 }}>
                  Revision: {bestRevision ? `best ${bestRevision.percentage}%` : 'not taken yet'} ·
                  Final: {bestFinal ? `best ${bestFinal.percentage}%` : 'not taken yet'}
                </p>

                <div className="card-footer">
                  <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', width: '100%', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Link to="/revision" className="btn btn-revision btn-sm">
                      Open Revision &amp; Exams →
                    </Link>
                    <Link to="/revision/exam" className="btn btn-outline btn-sm">
                      Start Revision
                    </Link>
                  </div>
                </div>
              </article>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
