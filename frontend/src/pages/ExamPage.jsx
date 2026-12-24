// src/pages/ExamPage.jsx — Exam Page for the 80-Question Final Exam
// Grades overall score + per-module breakdown, explains every answer, and saves attempts!

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api';
import { useAuth } from '../context/AuthContext';
import { saveLocalExam } from '../utils/progressStorage';
import { InlineCode } from '../components/RichSlideText';
import SolutionsBar from '../components/SolutionsBar';
import ReportQuestion from '../components/ReportQuestion';
import ReportIssueLink from '../components/ReportIssueLink';
import { usePageTitle } from '../utils/usePageTitle';

const EXAM_NAMES = {
  final: 'Final Exam',
};

export default function ExamPage({ examType = 'final' }) {
  const { token, isAuthenticated } = useAuth();
  const examName = EXAM_NAMES[examType] || 'Exam';

  const [exam, setExam] = useState(null);
  usePageTitle(exam ? exam.title : null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [activeFilter, setActiveFilter] = useState('all');
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [savedServerMsg, setSavedServerMsg] = useState('');
  // "Show all solutions": reveals every answer and locks the answers already picked
  const [showSolutions, setShowSolutions] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadExam() {
      try {
        setLoading(true);
        const data = await apiRequest(`/exam/${examType}`);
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
  }, [examType]);

  if (loading) return <p className="muted">Loading {examName}...</p>;
  if (error || !exam) return <div className="alert alert-error">{error}</div>;

  const questions = exam.questions;
  const answeredCount = Object.keys(answers).length;
  const passingScore = Math.ceil((questions.length * exam.passingPercent) / 100);

  // Build the module filter tabs from the modules this exam actually covers
  const moduleFilters = [{ slug: 'all', label: `All Modules (${questions.length})` }];
  for (const q of questions) {
    const existing = moduleFilters.find((f) => f.slug === q.moduleSlug);
    if (existing) existing.count += 1;
    else moduleFilters.push({ slug: q.moduleSlug, name: q.moduleLabel, count: 1 });
  }
  for (const f of moduleFilters) {
    if (f.slug !== 'all') f.label = `${f.name} (${f.count})`;
  }

  function handleSelect(qId, optIdx) {
    if (submitted || showSolutions) return;
    setAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  }

  // Compute total score and per-module breakdown
  function computeResults() {
    const breakdown = {};
    let score = 0;

    for (const q of questions) {
      if (!breakdown[q.moduleSlug]) {
        breakdown[q.moduleSlug] = { label: q.moduleLabel, correct: 0, total: 0 };
      }
      breakdown[q.moduleSlug].total += 1;
      if (answers[q.id] === q.answerIndex) {
        score += 1;
        breakdown[q.moduleSlug].correct += 1;
      }
    }

    const percentage = Math.round((score / questions.length) * 100);
    return { score, total: questions.length, percentage, breakdown };
  }

  async function handleSubmitExam(e) {
    e.preventDefault();
    setSubmitted(true);
    setActiveFilter('all');

    const result = computeResults();
    saveLocalExam(result, examType);

    if (isAuthenticated && token) {
      try {
        await apiRequest('/exam/results', {
          method: 'POST',
          token,
          body: { ...result, examType },
        });
        setSavedServerMsg(`${examName} score saved to your student account! View history in My Progress.`);
      } catch {
        setSavedServerMsg('Score saved locally in your browser.');
      }
    } else {
      setSavedServerMsg('Score saved locally! Log in anytime to store exam history in your account.');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleRetake() {
    setAnswers({});
    setSubmitted(false);
    setSavedServerMsg('');
    setShowSolutions(false);
  }

  const results = submitted ? computeResults() : null;
  const reveal = submitted || showSolutions;
  const visibleQuestions =
    activeFilter === 'all'
      ? questions
      : questions.filter((q) => q.moduleSlug === activeFilter);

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
          <span className="stat-pill">
            {answeredCount} / {questions.length} Answered
          </span>
          <span className="stat-pill">
            Passing Score: {exam.passingPercent}% ({passingScore} / {questions.length})
          </span>
        </div>
      </section>

      <SolutionsBar
        shown={showSolutions}
        submitted={submitted}
        onShow={() => setShowSolutions(true)}
        onHide={handleRetake}
        note="you can still submit if you answered every question"
      />

      {/* Graded Breakdown Summary Card */}
      {submitted && results && (
        <section className="card" aria-labelledby="exam-results-heading">
          <div className="card-top">
            <h2 id="exam-results-heading">
              {examName} Result: {results.score} / {results.total} ({results.percentage}%)
            </h2>
            <span
              className={`badge ${
                results.percentage >= exam.passingPercent ? 'badge-success' : 'badge-warning'
              }`}
            >
              {results.percentage >= exam.passingPercent ? 'EXAM PASSED ✓' : 'NEEDS REVIEW'}
            </span>
          </div>

          {savedServerMsg && <div className="alert alert-success">{savedServerMsg}</div>}

          <div className="table-wrapper">
            <table className="ref-table">
              <caption>Score Breakdown by Module</caption>
              <thead>
                <tr>
                  <th scope="col">Module</th>
                  <th scope="col">Score</th>
                  <th scope="col">Status</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(results.breakdown).map(([modSlug, info]) => {
                  const modPct = Math.round((info.correct / info.total) * 100);
                  return (
                    <tr key={modSlug}>
                      <td>
                        <strong>{info.label}</strong>
                      </td>
                      <td>
                        {info.correct} / {info.total} ({modPct}%)
                      </td>
                      <td>
                        <span
                          className={`badge ${modPct >= 60 ? 'badge-success' : 'badge-warning'}`}
                        >
                          {modPct >= 80 ? 'Strong' : modPct >= 60 ? 'Pass' : 'Review Slides'}
                        </span>
                      </td>
                      <td>
                        <Link to={`/modules/${modSlug}`}>Review {info.label} →</Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div>
            <button type="button" className="btn btn-primary" onClick={handleRetake}>
              Retake {examName}
            </button>
          </div>
        </section>
      )}

      {/* Module Section Filter Bar */}
      <div className="subtabs" role="tablist" aria-label="Filter exam questions by module">
        {moduleFilters.map((f) => (
          <button
            key={f.slug}
            type="button"
            className={`btn btn-sm ${activeFilter === f.slug ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setActiveFilter(f.slug)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Exam Questions Form */}
      <form onSubmit={handleSubmitExam} className="section-stack">
        {visibleQuestions.map((q) => {
          const globalNumber = questions.findIndex((item) => item.id === q.id) + 1;
          return (
            <article key={q.id} className="card">
              <div className="card-top">
                <span className="badge">{q.moduleLabel}</span>
                <span className="muted question-tools">
                  Question {globalNumber} of {questions.length}
                  <ReportIssueLink
                    look="icon"
                    path="/revision/final"
                    title={`${exam.title}, Question ${globalNumber}`}
                    label={q.moduleLabel}
                    question={q.question}
                  />
                </span>
              </div>

              <p style={{ fontWeight: 600 }}>
                {globalNumber}. <InlineCode text={q.question} />
              </p>

              <div className="quiz-options">
                {q.options.map((opt, optIndex) => {
                  const isSelected = answers[q.id] === optIndex;
                  const isCorrect = optIndex === q.answerIndex;

                  let optionClass = 'quiz-option';
                  if (reveal && isCorrect) optionClass += ' correct';
                  else if (reveal && isSelected && !isCorrect) optionClass += ' wrong';

                  return (
                    <label key={opt} className={optionClass}>
                      <input
                        type="radio"
                        name={q.id}
                        checked={isSelected}
                        onChange={() => handleSelect(q.id, optIndex)}
                        disabled={reveal}
                      />
                      <span><InlineCode text={opt} /></span>
                    </label>
                  );
                })}
              </div>

              {reveal && <p className="quiz-feedback">Explanation: <InlineCode text={q.explanation} /></p>}
              {reveal && <ReportQuestion questionId={q.id} />}
            </article>
          );
        })}

        {!submitted && (
          <div className="card">
            <div className="card-top">
              <span>
                Answered <strong>{answeredCount}</strong> of <strong>{questions.length}</strong>{' '}
                questions
              </span>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={answeredCount < questions.length}
              >
                {answeredCount < questions.length
                  ? `Answer All ${questions.length} Questions (${questions.length - answeredCount} left)`
                  : `Submit & Grade ${examName}`}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
