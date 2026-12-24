// src/pages/RevisionExamPage.jsx — Module-by-Module Revision Exam (80 Questions, 16 per Module)
// Steps through HTML5 → CSS3 → JavaScript → React → Node.js: key-point recap, 16 questions,
// instant feedback per module, then a final per-module summary that is saved like other exams.

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api';
import { useAuth } from '../context/AuthContext';
import RichSlideText, { InlineCode } from '../components/RichSlideText';
import { saveLocalExam } from '../utils/progressStorage';
import SolutionsBar from '../components/SolutionsBar';
import ReportQuestion from '../components/ReportQuestion';
import ReportIssueLink from '../components/ReportIssueLink';
import { usePageTitle } from '../utils/usePageTitle';

export default function RevisionExamPage() {
  const { token, isAuthenticated } = useAuth();

  const [exam, setExam] = useState(null);
  usePageTitle(exam ? exam.title : null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [step, setStep] = useState(0); // 0..modules.length-1 = module steps, modules.length = summary
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState({}); // { [moduleSlug]: true } once a module is graded
  const [savedMsg, setSavedMsg] = useState('');
  // Modules whose solutions were opened with "Show all solutions" (they also count as checked)
  const [solutionsShown, setSolutionsShown] = useState({});

  useEffect(() => {
    let cancelled = false;
    async function loadExam() {
      try {
        setLoading(true);
        const data = await apiRequest('/exam/revision');
        if (!cancelled) setExam(data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    loadExam();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) return <p className="muted">Loading Revision Exam...</p>;
  if (error || !exam) return <div className="alert alert-error">{error}</div>;

  // Only keep modules that actually have revision questions, in course order
  const modules = exam.modules.filter((mod) => exam.questions.some((q) => q.moduleSlug === mod.slug));
  const isSummary = step >= modules.length;
  const current = modules[step];
  const moduleQuestions = current ? exam.questions.filter((q) => q.moduleSlug === current.slug) : [];
  const isChecked = current ? Boolean(checked[current.slug]) : false;
  const allAnswered = moduleQuestions.every((q) => answers[q.id] !== undefined);

  function scoreFor(slug) {
    const qs = exam.questions.filter((q) => q.moduleSlug === slug);
    return { correct: qs.filter((q) => answers[q.id] === q.answerIndex).length, total: qs.length };
  }

  function computeResults() {
    const breakdown = {};
    let score = 0;
    for (const mod of modules) {
      const { correct, total } = scoreFor(mod.slug);
      breakdown[mod.slug] = { label: mod.shortLabel, correct, total };
      score += correct;
    }
    const total = exam.questions.length;
    return { score, total, percentage: Math.round((score / total) * 100), breakdown };
  }

  function handleSelect(qId, optIdx) {
    if (isChecked) return;
    setAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  }

  async function goToStep(target) {
    // The summary is only reachable once every module has been checked
    const firstUnchecked = modules.findIndex((mod) => !checked[mod.slug]);
    const next = target >= modules.length && firstUnchecked !== -1 ? firstUnchecked : target;
    setStep(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Entering the summary for the first time: save the attempt
    if (next >= modules.length && !savedMsg) {
      const result = computeResults();
      saveLocalExam(result, 'revision');
      if (isAuthenticated && token) {
        try {
          await apiRequest('/exam/results', {
            method: 'POST',
            token,
            body: { ...result, examType: 'revision' },
          });
          setSavedMsg('Revision Exam score saved to your student account! View history in My Progress.');
        } catch {
          setSavedMsg('Score saved locally in your browser.');
        }
      } else {
        setSavedMsg('Score saved locally! Log in anytime to store exam history in your account.');
      }
    }
  }

  // Show every answer of the current module: lock it like "Check Answers" and mark it as viewed
  function showModuleSolutions() {
    setChecked((prev) => ({ ...prev, [current.slug]: true }));
    setSolutionsShown((prev) => ({ ...prev, [current.slug]: true }));
  }

  // Hide them again: clear this module's answers so it can be answered fresh
  function hideModuleSolutions() {
    const ids = new Set(moduleQuestions.map((q) => q.id));
    setAnswers((prev) => Object.fromEntries(Object.entries(prev).filter(([id]) => !ids.has(id))));
    setChecked((prev) => ({ ...prev, [current.slug]: false }));
    setSolutionsShown((prev) => ({ ...prev, [current.slug]: false }));
  }

  function handleRestart() {
    setAnswers({});
    setChecked({});
    setSolutionsShown({});
    setSavedMsg('');
    setStep(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="section-stack">
      <div className="toolbar">
        <Link to="/revision" className="btn btn-outline btn-sm">
          ← Exams
        </Link>
      </div>

      <section className="hero hero-revision">
        <h1>{exam.title}</h1>
        <p>{exam.subtitle}</p>
        <div className="hero-stats">
          {modules.map((mod, idx) => {
            const done = checked[mod.slug];
            const s = scoreFor(mod.slug);
            return (
              <button
                key={mod.slug}
                type="button"
                className="stat-pill"
                style={{
                  cursor: 'pointer',
                  border: 'none',
                  outline: idx === step ? '2px solid #ffffff' : 'none',
                }}
                onClick={() => goToStep(idx)}
                aria-current={idx === step ? 'step' : undefined}
              >
                {idx + 1}. {mod.shortLabel}
                {done ? ` · ${s.correct}/${s.total}` : ''}
              </button>
            );
          })}
          <button
            type="button"
            className="stat-pill"
            style={{ cursor: 'pointer', border: 'none', outline: isSummary ? '2px solid #ffffff' : 'none' }}
            onClick={() => goToStep(modules.length)}
            disabled={modules.some((mod) => !checked[mod.slug])}
          >
            Summary
          </button>
        </div>
      </section>

      {!isSummary && current && (
        <div className="section-stack module-theme" data-module={current.slug}>
          {/* Module cover in the module's own colors */}
          <section className="beamer-cover">
            <div className="beamer-title-pill">
              <h1>
                Module {step + 1} of {modules.length}: {current.title}
              </h1>
              <p>Revise the key points, then answer {moduleQuestions.length} questions</p>
            </div>
          </section>

          {/* Key-point recap from every lecture in the module */}
          <section className="card">
            <h2 style={{ fontSize: '1.15rem' }}>Key Points to Remember</h2>
            <ul className="slide-bullets">
              {current.keyPoints.map((kp) => (
                <li key={kp.lecture}>
                  <strong>{kp.lecture}</strong>
                  <br />
                  <RichSlideText text={kp.point} isBullet />
                </li>
              ))}
            </ul>
            <div>
              <Link to={`/modules/${current.slug}`} className="btn btn-outline btn-sm">
                Open {current.shortLabel} lectures →
              </Link>
            </div>
          </section>

          <SolutionsBar
            shown={Boolean(solutionsShown[current.slug])}
            submitted={isChecked && !solutionsShown[current.slug]}
            onShow={showModuleSolutions}
            onHide={hideModuleSolutions}
            note={`this module's score uses the answers you had picked`}
          />

          {/* The module's questions */}
          {moduleQuestions.map((q, qIndex) => (
            <article key={q.id} className="card">
              <div className="card-top">
                <span className="badge">{q.moduleLabel}</span>
                <span className="muted question-tools">
                  Question {qIndex + 1} of {moduleQuestions.length}
                  <ReportIssueLink
                    look="icon"
                    path="/revision/exam"
                    title={`${exam.title}, Question ${qIndex + 1}`}
                    label={q.moduleLabel}
                    question={q.question}
                  />
                </span>
              </div>
              <p style={{ fontWeight: 600 }}>
                {qIndex + 1}. <InlineCode text={q.question} />
              </p>
              <div className="quiz-options">
                {q.options.map((opt, optIndex) => {
                  const isSelected = answers[q.id] === optIndex;
                  const isCorrect = optIndex === q.answerIndex;
                  let optionClass = 'quiz-option';
                  if (isChecked && isCorrect) optionClass += ' correct';
                  else if (isChecked && isSelected && !isCorrect) optionClass += ' wrong';
                  return (
                    <label key={opt} className={optionClass}>
                      <input
                        type="radio"
                        name={q.id}
                        checked={isSelected}
                        onChange={() => handleSelect(q.id, optIndex)}
                        disabled={isChecked}
                      />
                      <span><InlineCode text={opt} /></span>
                    </label>
                  );
                })}
              </div>
              {isChecked && <p className="quiz-feedback">Explanation: <InlineCode text={q.explanation} /></p>}
              {isChecked && <ReportQuestion questionId={q.id} />}
            </article>
          ))}

          <div className="card">
            <div className="card-top">
              {isChecked ? (
                <span>
                  {current.shortLabel} score:{' '}
                  <strong>
                    {scoreFor(current.slug).correct} / {moduleQuestions.length}
                  </strong>
                </span>
              ) : (
                <span className="muted">
                  Answer all {moduleQuestions.length} questions, then check your answers.
                </span>
              )}

              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {step > 0 && (
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => goToStep(step - 1)}>
                    ← Previous Module
                  </button>
                )}
                {!isChecked ? (
                  <button
                    type="button"
                    className="btn btn-sm"
                    style={{ background: 'var(--mod-banner)', color: '#ffffff' }}
                    disabled={!allAnswered}
                    onClick={() => setChecked((prev) => ({ ...prev, [current.slug]: true }))}
                  >
                    Check Answers
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-sm"
                    style={{ background: 'var(--mod-banner)', color: '#ffffff' }}
                    onClick={() => goToStep(step + 1)}
                  >
                    {step + 1 < modules.length
                      ? `Next: ${modules[step + 1].shortLabel} →`
                      : 'See Revision Summary →'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {isSummary && (() => {
        const results = computeResults();
        const passed = results.percentage >= exam.passingPercent;
        return (
          <section className="card" aria-labelledby="revision-results-heading">
            <div className="card-top">
              <h2 id="revision-results-heading">
                Revision Result: {results.score} / {results.total} ({results.percentage}%)
              </h2>
              <span className={`badge ${passed ? 'badge-success' : 'badge-warning'}`}>
                {passed ? 'READY ✓' : 'KEEP REVISING'}
              </span>
            </div>

            {savedMsg && <div className="alert alert-success">{savedMsg}</div>}

            <div className="table-wrapper">
              <table className="ref-table">
                <caption>Revision score for each module</caption>
                <thead>
                  <tr>
                    <th scope="col">Module</th>
                    <th scope="col">Score</th>
                    <th scope="col">Status</th>
                    <th scope="col">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {modules.map((mod) => {
                    const info = results.breakdown[mod.slug];
                    const pct = Math.round((info.correct / info.total) * 100);
                    return (
                      <tr key={mod.slug}>
                        <td>
                          <strong>{mod.shortLabel}</strong>
                        </td>
                        <td>
                          {info.correct} / {info.total} ({pct}%)
                        </td>
                        <td>
                          <span className={`badge ${pct >= 60 ? 'badge-success' : 'badge-warning'}`}>
                            {pct >= 80 ? 'Strong' : pct >= 60 ? 'Pass' : 'Review Slides'}
                          </span>
                        </td>
                        <td>
                          <Link to={`/modules/${mod.slug}`}>Review {mod.shortLabel} →</Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary" onClick={handleRestart}>
                Restart Revision Exam
              </button>
              <Link to="/revision/final" className="btn btn-outline">
                Final Exam →
              </Link>
            </div>
          </section>
        );
      })()}
    </div>
  );
}
