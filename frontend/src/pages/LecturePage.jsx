// src/pages/LecturePage.jsx — Full-Slide Lecture Study View + Right Sticky Lecture List & Appendix Rail
// Renders EVERY content slide section (with SlideRef badge, comparison tables, code, callouts, summary & quiz),
// while dedicated practical labs live cleanly in the separate "Labs" tab!

import { useState } from 'react';
import { Link, useOutletContext, useParams } from 'react-router-dom';
import CodeBlock from '../components/CodeBlock';
import RichSlideText, { InlineCode } from '../components/RichSlideText';
import QuizBox from '../components/QuizBox';
import AddNote from '../components/AddNote';
import AppendixDrawer from '../components/AppendixDrawer';
import { sectionConcepts } from '../utils/appendix';
import { usePageTitle } from '../utils/usePageTitle';

export default function LecturePage() {
  const { lectureId } = useParams();
  const {
    moduleData,
    studiedIds,
    passedQuizKeys,
    onToggleStudied,
    onQuizPass,
  } = useOutletContext();

  const [appendixOpen, setAppendixOpen] = useState(
    () => new URLSearchParams(window.location.search).get('appendix') === '1'
  );

  const currentIndex = lectureId
    ? moduleData.lectures.findIndex((lec) => lec.id === lectureId)
    : 0;
  const titledLecture = moduleData.lectures[currentIndex];
  usePageTitle(titledLecture ? `${titledLecture.number}: ${titledLecture.title}` : 'Lecture not found');

  if (currentIndex === -1) {
    return (
      <div className="card">
        <p className="muted">Lecture &ldquo;{lectureId}&rdquo; was not found in this module.</p>
        <Link to={`/modules/${moduleData.slug}`} className="btn btn-primary btn-sm">
          Go to Lecture 1
        </Link>
      </div>
    );
  }

  const lecture = moduleData.lectures[currentIndex];
  const prevLecture = currentIndex > 0 ? moduleData.lectures[currentIndex - 1] : null;
  const nextLecture =
    currentIndex < moduleData.lectures.length - 1
      ? moduleData.lectures[currentIndex + 1]
      : null;

  const matchingLab =
    (moduleData.labs || []).find(
      (l) => l.id === lecture.labId || l.lectureId === lecture.id
    ) || null;

  const isStudied = studiedIds.includes(lecture.id);
  const quizKey = `lec:${lecture.id}`;
  const lecturePath = `/modules/${moduleData.slug}/lectures/${lecture.id}`;
  const isLectureQuizPassed = passedQuizKeys.includes(quizKey);

  const sectionLinks = [
    ...lecture.sections.map((sec, idx) => ({
      id: `sec-${idx}`,
      label: `${sec.slideRef ? `[${sec.slideRef}] ` : ''}${sec.heading.replace(/`/g, '')}`,
    })),
    { id: 'lecture-summary', label: 'Key Summary' },
    { id: 'lecture-quiz', label: 'End-of-Lecture Quiz' },
  ];

  return (
    <div className="lecture-shell">
      {/* Left Main Column: Complete Slide-by-Slide Lecture Study Content */}
      <div className="section-stack">
        {/* Lecture Title Header Card */}
        <article className="slide-card">
          <div className="slide-card-bar">
            <h2>
              {lecture.number}: {lecture.title}
            </h2>
            <span style={{ fontSize: '0.82rem', opacity: 0.92 }}>
              Lecture {currentIndex + 1} of {moduleData.lectures.length} · {lecture.sections.length}{' '}
              Slide Sections
            </span>
          </div>

          <div className="slide-card-body">
            <p className="muted" style={{ margin: 0 }}>
              {lecture.subtitle}
            </p>

            <div className="card-top">
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                {lecture.totalSlides && (
                  <span className="badge">Covers All {lecture.totalSlides} Slides</span>
                )}
                {isStudied && <span className="badge badge-success">Studied ✓</span>}
                {isLectureQuizPassed && (
                  <span className="badge badge-success">Lecture Quiz Passed ✓</span>
                )}
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {matchingLab && (
                  <Link
                    to={`/modules/${moduleData.slug}/labs/${matchingLab.id}`}
                    className="btn btn-outline btn-sm"
                  >
                    🧪 Go to {matchingLab.number} →
                  </Link>
                )}
                <button
                  type="button"
                  className={`btn btn-sm ${isStudied ? 'btn-success' : 'btn-outline'}`}
                  onClick={() => onToggleStudied(lecture.id)}
                >
                  {isStudied ? 'Studied ✓' : 'Mark as Studied'}
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* Complete Slide-by-Slide Sections */}
        {lecture.sections.map((sec, idx) => (
          <article key={`${lecture.id}-sec-${idx}`} id={`sec-${idx}`} className="slide-card has-note-hang">
            <div className="slide-card-bar">
              <h3><InlineCode text={sec.heading} /></h3>
              <span style={{ fontSize: '0.78rem', opacity: 0.9, whiteSpace: 'nowrap' }}>
                {sec.slideRef || lecture.number}
              </span>
            </div>

            <div className="slide-card-body">
              <AddNote
                key={`${lecture.id}-${idx}`}
                path={lecturePath}
                anchor={`sec-${idx}`}
                kind="slide"
                title={sec.heading}
                label={`${lecture.number}: ${lecture.title}${sec.slideRef ? ` · ${sec.slideRef}` : ''}`}
                hanging
              />

              {sec.body && (
                <p style={{ margin: 0 }}>
                  <RichSlideText text={sec.body} />
                </p>
              )}

              {sec.code && <CodeBlock code={sec.code} />}

              {/* Slide Comparison / Reference Table if present */}
              {sec.table && sec.table.columns && (
                <div className="table-wrapper">
                  <table className="ref-table">
                    <thead>
                      <tr>
                        {sec.table.columns.map((col) => (
                          <th key={col} scope="col">
                            <InlineCode text={col} />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx}>
                              <RichSlideText text={String(cell)} isBullet />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="slide-bullets">
                  {sec.bullets.map((b, bIdx) => {
                    const isTrap = /^(Exam Trap|Never\b|Avoid\b|Warning:)/i.test(b);
                    return (
                      <li key={bIdx} className={isTrap ? 'slide-trap-bullet' : undefined}>
                        {isTrap && <strong style={{ color: 'var(--danger)' }}>⚠ </strong>}
                        <RichSlideText text={b} isBullet />
                      </li>
                    );
                  })}
                </ul>
              )}

              {/* Slide Callout Box (Key Insight / Warning / Best Practice) */}
              {sec.callout && (
                <div
                  className={
                    sec.callout.type === 'warning' ? 'trap-box' : 'slide-insight'
                  }
                >
                  {sec.callout.type === 'warning' ? (
                    <>
                      <strong>⚠ {sec.callout.title || 'Watch Out'}:</strong>{' '}
                      <RichSlideText text={sec.callout.text} isBullet />
                    </>
                  ) : (
                    <>
                      <div className="slide-insight-head">
                        <span>💡 {sec.callout.title || 'Key Insight'}</span>
                      </div>
                      <div className="slide-insight-body">
                        <RichSlideText text={sec.callout.text} isBullet />
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}

        {/* Authentic Slide "Key Takeaways / Summary" Callout Box */}
        <section id="lecture-summary" className="slide-insight has-note-hang" aria-labelledby="summary-title">
          <div className="slide-insight-head">
            <span id="summary-title">💡 {lecture.number} — Complete Lecture Summary</span>
            {matchingLab && (
              <Link
                to={`/modules/${moduleData.slug}/labs/${matchingLab.id}`}
                className="btn btn-sm"
                style={{
                  background: 'rgba(255,255,255,0.2)',
                  color: '#ffffff',
                  padding: '0.22rem 0.65rem',
                  fontSize: '0.78rem',
                }}
              >
                Practice in {matchingLab.number} →
              </Link>
            )}
          </div>
          <div className="slide-insight-body">
            <AddNote
              key={`${lecture.id}-summary`}
              path={lecturePath}
              anchor="lecture-summary"
              kind="slide"
              title={`${lecture.number} summary`}
              label={`${lecture.number}: ${lecture.title} · Summary`}
              hanging
            />
            <ul className="slide-bullets">
              {lecture.summary.map((point, idx) => (
                <li key={idx}>
                  <RichSlideText text={point} isBullet />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* End-of-Lecture Quick Quiz */}
        <div id="lecture-quiz">
          <QuizBox
            quizKey={quizKey}
            title={`End of ${lecture.number} — Lecture Check Quiz (${lecture.quiz.length} Questions)`}
            questions={lecture.quiz}
            notePath={lecturePath}
            noteLabel={`${lecture.number}: ${lecture.title} · Lecture quiz`}
            onPass={(key) => {
              onQuizPass(key);
              if (!isStudied) onToggleStudied(lecture.id);
            }}
          />
        </div>

        {/* Bottom Previous / Next Lecture + Lab CTA Navigation */}
        <nav className="card" aria-label="Lecture pagination">
          <div className="card-top">
            {prevLecture ? (
              <Link
                to={`/modules/${moduleData.slug}/lectures/${prevLecture.id}`}
                className="btn btn-outline btn-sm"
              >
                ← {prevLecture.number}: {prevLecture.title}
              </Link>
            ) : (
              <span className="muted">First lecture in {moduleData.shortLabel}</span>
            )}

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {matchingLab && (
                <Link
                  to={`/modules/${moduleData.slug}/labs/${matchingLab.id}`}
                  className="btn btn-outline btn-sm"
                >
                  🧪 Open {matchingLab.number}
                </Link>
              )}
              {nextLecture ? (
                <Link
                  to={`/modules/${moduleData.slug}/lectures/${nextLecture.id}`}
                  className="btn btn-sm"
                  style={{ background: 'var(--mod-banner)', color: '#ffffff' }}
                >
                  Next — {nextLecture.number} →
                </Link>
              ) : (
                <Link
                  to={`/modules/${moduleData.slug}/labs`}
                  className="btn btn-sm"
                  style={{ background: 'var(--mod-banner)', color: '#ffffff' }}
                >
                  Finished Lectures — Open {moduleData.shortLabel} Labs →
                </Link>
              )}
            </div>
          </div>
        </nav>
      </div>

      {/* Right Sticky Rail: Lecture Picker + Pinned Appendix Button Underneath */}
      <div className="lecture-right-rail">
        <aside className="lecture-sidebar" aria-label="Module lectures list">
          <strong
            style={{
              fontSize: '0.8rem',
              color: 'var(--mod-banner)',
              padding: '0.2rem 0.5rem',
              letterSpacing: '0.04em',
            }}
          >
            {moduleData.shortLabel.toUpperCase()} LECTURES
          </strong>
          {moduleData.lectures.map((lec) => {
            const active = lec.id === lecture.id;
            const done = studiedIds.includes(lec.id);
            return (
              <Link
                key={lec.id}
                to={`/modules/${moduleData.slug}/lectures/${lec.id}`}
                className={`lecture-nav-item ${active ? 'active' : ''}`}
                style={
                  active
                    ? {
                        background: 'var(--mod-soft)',
                        color: 'var(--mod-banner)',
                        borderLeft: '3px solid var(--mod-banner)',
                      }
                    : undefined
                }
              >
                <span>
                  <strong>{lec.number}:</strong> {lec.title}
                </span>
                {done && (
                  <span className="badge badge-success" style={{ padding: '0.1rem 0.45rem' }}>
                    ✓
                  </span>
                )}
              </Link>
            );
          })}
        </aside>

        <button
          type="button"
          className="sticky-appendix-btn"
          onClick={() => setAppendixOpen(true)}
        >
          📖 Page Appendix (Syntax &amp; Ideas)
        </button>
      </div>

      {/* Slide-Out Page Appendix Sidebar */}
      <AppendixDrawer
        isOpen={appendixOpen}
        onClose={() => setAppendixOpen(false)}
        pageTitle={`${lecture.number}: ${lecture.title}`}
        mainIdeas={lecture.summary}
        sectionIdeas={sectionConcepts(lecture)}
        syntaxItems={lecture.appendix || []}
        sectionLinks={sectionLinks}
      />
    </div>
  );
}
