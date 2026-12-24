// src/pages/ModuleLayout.jsx — Slide-Themed Multi-Page Module Layout with Nested <Outlet />
// Tabs: Lectures (N) | Labs (N) | Help Sheet & Exam Traps | Module Questions (N)

import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useParams } from 'react-router-dom';
import { apiRequest } from '../api';
import {
  getCompletedLabs,
  getPassedQuizzes,
  getStudiedLectures,
  markQuizPassed,
  toggleCompletedLab,
  toggleStudiedLecture,
} from '../utils/progressStorage';
import { lecturesLabelWithSlides } from '../utils/moduleLabels';
import { NotesProvider } from '../context/NotesContext';
import { useScrollToHash } from '../utils/useScrollToHash';

export default function ModuleLayout() {
  const { slug } = useParams();
  const location = useLocation();

  const [moduleData, setModuleData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [studiedIds, setStudiedIds] = useState(() => getStudiedLectures());
  const [completedLabIds, setCompletedLabIds] = useState(() => getCompletedLabs());
  const [passedQuizKeys, setPassedQuizKeys] = useState(() => getPassedQuizzes());

  useEffect(() => {
    let cancelled = false;

    async function loadModule() {
      try {
        setLoading(true);
        setError('');
        const data = await apiRequest(`/modules/${slug}`);
        if (!cancelled) setModuleData(data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadModule();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  // Links from My Notes open the exact section, question or lab step list
  useScrollToHash(!loading && moduleData?.slug === slug);

  function handleToggleStudied(lectureId) {
    setStudiedIds(toggleStudiedLecture(lectureId));
  }

  function handleToggleLab(labId) {
    setCompletedLabIds(toggleCompletedLab(labId));
  }

  function handleQuizPass(quizKey) {
    setPassedQuizKeys(markQuizPassed(quizKey));
  }

  if (loading) return <p className="muted">Loading module slides and labs...</p>;
  if (error || !moduleData) {
    return (
      <div className="section-stack">
        <div className="alert alert-error">{error || 'Module not found.'}</div>
        <Link to="/" className="btn btn-outline" style={{ width: 'fit-content' }}>
          ← Back to Modules
        </Link>
      </div>
    );
  }

  const labs = moduleData.labs || [];
  const studiedInModule = moduleData.lectures.filter((lec) =>
    studiedIds.includes(lec.id)
  ).length;
  const completedLabsInModule = labs.filter((lab) =>
    completedLabIds.includes(lab.id)
  ).length;

  const tabClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

  return (
    <div className="section-stack module-theme" data-module={moduleData.slug}>
      <div className="toolbar">
        <Link to="/" className="btn btn-outline btn-sm">
          ← All Modules
        </Link>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <Link
            to={`/notes?module=${moduleData.slug}`}
            className="btn btn-outline btn-sm"
          >
            + Add {moduleData.shortLabel} Note
          </Link>
          <Link
            to="/revision"
            className="btn btn-sm"
            style={{ background: 'var(--mod-banner)', color: '#ffffff' }}
          >
            Exams →
          </Link>
        </div>
      </div>

      {/* Slide-style cover banner */}
      <section className="beamer-cover">
        <div className="beamer-title-pill">
          <h1>{moduleData.title}</h1>
          <p>
            Web Application Development · {lecturesLabelWithSlides(moduleData)}
          </p>
        </div>

        <div className="beamer-meta">
          <strong>
            {studiedInModule}/{moduleData.lectures.length} Lectures
          </strong>{' '}
          ·{' '}
          <strong>
            {completedLabsInModule}/{labs.length} Labs
          </strong>
        </div>

        {/* Sub-Page Navigation Tabs: Lectures | Labs | Help Sheet | Module Questions */}
        <nav
          className="subtabs"
          aria-label="Module sections"
          style={{ paddingBottom: '0.25rem', borderBottom: 'none', justifyContent: 'center' }}
        >
          <NavLink
            to={`/modules/${moduleData.slug}`}
            end
            className={({ isActive }) =>
              isActive || location.pathname.includes('/lectures/')
                ? 'nav-link active'
                : 'nav-link'
            }
          >
            Lectures ({moduleData.lectures.length})
          </NavLink>
          <NavLink
            to={`/modules/${moduleData.slug}/labs`}
            className={({ isActive }) =>
              isActive || location.pathname.includes('/labs')
                ? 'nav-link active'
                : 'nav-link'
            }
          >
            Labs ({labs.length})
          </NavLink>
          <NavLink to={`/modules/${moduleData.slug}/cheatsheet`} className={tabClass}>
            Help Sheet &amp; Exam Traps
          </NavLink>
          <NavLink to={`/modules/${moduleData.slug}/quiz`} className={tabClass}>
            Module Questions ({moduleData.moduleQuiz.length})
          </NavLink>
        </nav>
      </section>

      {/* Nested Sub-Pages Render Inside <Outlet /> */}
      <NotesProvider moduleSlug={moduleData.slug}>
        <Outlet
          context={{
            moduleData,
            studiedIds,
            completedLabIds,
            passedQuizKeys,
            onToggleStudied: handleToggleStudied,
            onToggleLab: handleToggleLab,
            onQuizPass: handleQuizPass,
          }}
        />
      </NotesProvider>

      {/* 3-tone slide-style footer strip */}
      <div className="beamer-footer-strip" aria-hidden="true">
        <span>WebCourse Companion</span>
        <span>Web Application Development</span>
        <span>
          {moduleData.shortLabel} · {studiedInModule}/{moduleData.lectures.length} Lectures ·{' '}
          {completedLabsInModule}/{labs.length} Labs
        </span>
      </div>
    </div>
  );
}
