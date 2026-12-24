// src/pages/PastExamPage.jsx — A real past exam paper, shown exactly as printed
// Question 1: multiple choice · Question 2: true / false · Question 3: code completion with word banks.
// Options keep the paper's A–D order (no shuffling), so letters match the printed exam.
// "Show all solutions" reveals every answer with its explanation; grading counts the paper's points.

import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { apiRequest } from '../api';
import CodeBlock, { highlightLine } from '../components/CodeBlock';
import { InlineCode } from '../components/RichSlideText';
import SolutionsBar from '../components/SolutionsBar';
import ReportQuestion from '../components/ReportQuestion';
import ReportIssueLink from '../components/ReportIssueLink';
import { getPastExamBest, savePastExamBest } from '../utils/progressStorage';
import { usePageTitle } from '../utils/usePageTitle';

const LETTERS = ['A', 'B', 'C', 'D'];

// The best score for a past paper is saved with the rest of the progress (browser + account, encrypted)
const readBest = getPastExamBest;
const writeBest = savePastExamBest;

export default function PastExamPage() {
  const { examId } = useParams();

  const [paper, setPaper] = useState(null);
  usePageTitle(paper ? paper.title : null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [vaultLocked, setVaultLocked] = useState(false); // the Easter-egg vault hasn't been opened yet

  // One object for every answer: { 'pf26-q1': 2, 'pf26-q41': true, 'Q61': 'A', ... }
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showSolutions, setShowSolutions] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        setLoading(true);
        const data = await apiRequest(`/exam/past/${examId}`);
        if (!cancelled) setPaper(data);
      } catch (err) {
        if (cancelled) return;
        if (err.status === 403) setVaultLocked(true);
        else setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [examId]);

  if (loading) return <p className="muted">Loading the exam paper...</p>;
  if (vaultLocked) {
    return (
      <section className="card" style={{ textAlign: 'center', padding: '2.5rem' }}>
        <h1>🔒 Locked</h1>
        <p className="muted">This exam paper is sealed in a vault. Somewhere on the Exams page is a way in.</p>
        <div>
          <Link to="/revision" className="btn btn-gold">
            Go look for it →
          </Link>
        </div>
      </section>
    );
  }
  if (error || !paper) return <div className="alert alert-error">{error || 'Exam not found.'}</div>;

  const mcq = paper.sections.find((s) => s.id === 'mcq');
  const tf = paper.sections.find((s) => s.id === 'tf');
  const code = paper.sections.find((s) => s.id === 'code');
  const blanks = code.parts.flatMap((p) => p.blanks);

  const totalItems = mcq.questions.length + tf.questions.length + blanks.length;
  const answeredCount = Object.keys(answers).length;
  // Answers are shown (green / red + explanations) after grading, or while solutions are open
  const reveal = submitted || showSolutions;
  const locked = reveal;

  function choose(id, value) {
    if (locked) return;
    setAnswers((prev) => ({ ...prev, [id]: value }));
  }

  function computeResults() {
    const mcqCorrect = mcq.questions.filter((q) => answers[q.id] === q.answerIndex).length;
    const tfCorrect = tf.questions.filter((q) => answers[q.id] === q.answer).length;
    // Each code part is worth its printed points, shared equally between its blanks
    let codePoints = 0;
    let codeCorrect = 0;
    for (const part of code.parts) {
      const right = part.blanks.filter((b) => answers[b.id] === b.answer).length;
      codeCorrect += right;
      codePoints += (right / part.blanks.length) * part.points;
    }
    const points =
      (mcqCorrect / mcq.questions.length) * mcq.points +
      (tfCorrect / tf.questions.length) * tf.points +
      codePoints;
    const maxPoints = mcq.points + tf.points + code.points;
    return {
      rows: [
        { label: mcq.title, correct: mcqCorrect, total: mcq.questions.length, points: (mcqCorrect / mcq.questions.length) * mcq.points, max: mcq.points },
        { label: tf.title, correct: tfCorrect, total: tf.questions.length, points: (tfCorrect / tf.questions.length) * tf.points, max: tf.points },
        { label: code.title, correct: codeCorrect, total: blanks.length, points: codePoints, max: code.points },
      ],
      points,
      maxPoints,
      percentage: Math.round((points / maxPoints) * 100),
    };
  }

  function handleSubmit(e) {
    e.preventDefault();
    const res = computeResults();
    writeBest(paper.id, { points: Number(res.points.toFixed(1)), maxPoints: res.maxPoints, percentage: res.percentage });
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function restart() {
    setAnswers({});
    setSubmitted(false);
    setShowSolutions(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const results = submitted ? computeResults() : null;
  const fmt = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

  return (
    <div className="section-stack">
      <div className="toolbar">
        <Link to="/revision" className="btn btn-outline btn-sm">
          ← Exams
        </Link>
      </div>

      <section className="hero hero-revision past-exam-hero">
        <div>
          <span className="gold-patch">{paper.badge}</span>
          <h1>{paper.title}</h1>
          <p>{paper.source}</p>
          <div className="hero-stats">
            <span className="stat-pill">
              {answeredCount} / {totalItems} Answered
            </span>
            <span className="stat-pill">
              {mcq.questions.length} MCQ · {tf.questions.length} True/False · {blanks.length} Blanks ·{' '}
              {mcq.points + tf.points + code.points} Points
            </span>
          </div>
        </div>
      </section>

      <SolutionsBar
        shown={showSolutions}
        submitted={submitted}
        onShow={() => setShowSolutions(true)}
        onHide={restart}
      />

      {results && (
        <section className="card" aria-labelledby="past-results-heading">
          <div className="card-top">
            <h2 id="past-results-heading">
              Result: {fmt(results.points)} / {results.maxPoints} points ({results.percentage}%)
            </h2>
            <span className={`badge ${results.percentage >= 60 ? 'badge-success' : 'badge-warning'}`}>
              {results.percentage >= 60 ? 'PASSED ✓' : 'NEEDS REVIEW'}
            </span>
          </div>
          <div className="table-wrapper">
            <table className="ref-table">
              <caption>Score by Question</caption>
              <thead>
                <tr>
                  <th scope="col">Part</th>
                  <th scope="col">Correct</th>
                  <th scope="col">Points</th>
                </tr>
              </thead>
              <tbody>
                {results.rows.map((r) => (
                  <tr key={r.label}>
                    <td>
                      <strong>{r.label}</strong>
                    </td>
                    <td>
                      {r.correct} / {r.total}
                    </td>
                    <td>
                      {fmt(r.points)} / {r.max}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <button type="button" className="btn btn-primary" onClick={restart}>
              Retake this exam
            </button>
          </div>
        </section>
      )}

      <form onSubmit={handleSubmit} className="section-stack">
        {/* ---------- Question 1: Multiple choice ---------- */}
        <SectionHeader section={mcq} />
        {mcq.questions.map((q) => (
          <article key={q.id} className="card">
            <div className="card-top">
              <span className="badge">{q.topic}</span>
              <span className="muted question-tools">
                Q{q.number}
                <ReportIssueLink
                  look="icon"
                  path={`/revision/past/${examId}`}
                  title={`${paper.title}, Q${q.number}`}
                  label={q.topic}
                  question={q.question}
                />
              </span>
            </div>
            <p style={{ fontWeight: 600 }}>
              Q{q.number}. <InlineCode text={q.question} />
            </p>
            {(q.code || []).map((block, i) => (
              <div key={i}>
                {block.label && <p className="past-code-label">{block.label}:</p>}
                <CodeBlock code={block.code} />
              </div>
            ))}
            {q.questionAfterCode && (
              <p style={{ fontWeight: 600 }}>
                <InlineCode text={q.questionAfterCode} />
              </p>
            )}
            <div className="quiz-options">
              {q.options.map((opt, i) => {
                const isSelected = answers[q.id] === i;
                const isCorrect = i === q.answerIndex;
                let cls = 'quiz-option';
                if (reveal && isCorrect) cls += ' correct';
                else if (reveal && isSelected) cls += ' wrong';
                return (
                  <label key={i} className={cls}>
                    <input
                      type="radio"
                      name={q.id}
                      checked={isSelected}
                      onChange={() => choose(q.id, i)}
                      disabled={locked}
                    />
                    <span>
                      <strong>{LETTERS[i]})</strong> <InlineCode text={opt} />
                    </span>
                  </label>
                );
              })}
            </div>
            {reveal && (
              <p className="quiz-feedback">
                Answer: <strong>{LETTERS[q.answerIndex]}</strong> — <InlineCode text={q.explanation} />
              </p>
            )}
            {reveal && <ReportQuestion questionId={q.id} />}
          </article>
        ))}

        {/* ---------- Question 2: True / False ---------- */}
        <SectionHeader section={tf} />
        {tf.questions.map((q) => (
          <article key={q.id} className="card">
            <div className="card-top">
              <span className="badge">{q.topic}</span>
              <span className="muted question-tools">
                Q{q.number}
                <ReportIssueLink
                  look="icon"
                  path={`/revision/past/${examId}`}
                  title={`${paper.title}, Q${q.number}`}
                  label={q.topic}
                  question={q.statement}
                />
              </span>
            </div>
            <p style={{ fontWeight: 600 }}>
              Q{q.number}. <InlineCode text={q.statement} />
            </p>
            <div className="quiz-options past-tf-options">
              {[true, false].map((value) => {
                const isSelected = answers[q.id] === value;
                const isCorrect = value === q.answer;
                let cls = 'quiz-option';
                if (reveal && isCorrect) cls += ' correct';
                else if (reveal && isSelected) cls += ' wrong';
                return (
                  <label key={String(value)} className={cls}>
                    <input
                      type="radio"
                      name={q.id}
                      checked={isSelected}
                      onChange={() => choose(q.id, value)}
                      disabled={locked}
                    />
                    <span>{value ? 'True' : 'False'}</span>
                  </label>
                );
              })}
            </div>
            {reveal && (
              <p className="quiz-feedback">
                Answer: <strong>{q.answer ? 'True' : 'False'}</strong> — <InlineCode text={q.explanation} />
              </p>
            )}
            {reveal && <ReportQuestion questionId={q.id} />}
          </article>
        ))}

        {/* ---------- Question 3: Code completion ---------- */}
        <SectionHeader section={code} />
        <div className="card">
          <p style={{ margin: 0 }}>{code.description}</p>
        </div>
        {code.parts.map((part) => (
          <section key={part.title} className="card section-stack">
            <div className="card-top">
              <h3 style={{ margin: 0 }}>{part.title}</h3>
              <span className="question-tools">
                <span className="badge">{part.points} points</span>
                <ReportIssueLink
                  look="icon"
                  path={`/revision/past/${examId}`}
                  title={`${paper.title}, ${part.title}`}
                  label={code.title}
                />
              </span>
            </div>
            {part.summary && <p className="muted" style={{ margin: 0 }}>{part.summary}</p>}
            <ul className="bullet-list">
              {part.bullets.map((b) => (
                <li key={b}>
                  <InlineCode text={b} />
                </li>
              ))}
            </ul>

            <div>
              <h4 className="past-bank-title">Word Bank</h4>
              <div className="past-word-bank">
                {part.wordBank.map((w) => (
                  <span key={w.letter} className="past-word">
                    <strong>({w.letter})</strong> <code>{w.word}</code>
                  </span>
                ))}
              </div>
            </div>

            {part.files.map((file) => (
              <div key={file.name}>
                <p className="past-code-label">// {file.name}</p>
                <BlankCode
                  code={file.code}
                  part={part}
                  answers={answers}
                  reveal={reveal}
                  locked={locked}
                  onChoose={choose}
                />
              </div>
            ))}

            {reveal && (
              <div className="past-blank-key">
                <h4 className="past-bank-title">Answer key — {part.title}</h4>
                <ul className="bullet-list">
                  {part.blanks.map((b) => {
                    const word = part.wordBank.find((w) => w.letter === b.answer)?.word;
                    const right = answers[b.id] === b.answer;
                    return (
                      <li key={b.id}>
                        <strong>{b.label}:</strong> ({b.answer}) <code>{word}</code>
                        {submitted && <span className={right ? 'past-mark-ok' : 'past-mark-bad'}>{right ? ' ✓' : ' ✗'}</span>}
                        {' — '}
                        <InlineCode text={b.explanation} />
                        <ReportQuestion questionId={`${paper.id || examId}-${b.id}`} />
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </section>
        ))}

        {!submitted && (
          <div className="card">
            <div className="card-top">
              <span>
                Answered <strong>{answeredCount}</strong> of <strong>{totalItems}</strong>
                {answeredCount < totalItems && (
                  <span className="muted"> · unanswered items count as wrong</span>
                )}
              </span>
              <button type="submit" className="btn btn-primary">
                Submit &amp; Grade
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

function SectionHeader({ section }) {
  return (
    <div className="past-section-head">
      <h2>{section.title}</h2>
      <span className="badge">{section.points} points</span>
      <p className="muted">{section.instructions}</p>
    </div>
  );
}

// Code with fill-in-the-blank dropdowns: "{{Q61}}" markers become <select> menus of the word bank
function BlankCode({ code, part, answers, reveal, locked, onChoose }) {
  const lines = code.split('\n');
  return (
    <pre className="code-listing past-blank-code">
      <code>
        {lines.map((line, idx) => (
          <div key={idx} className="code-line">
            <span className="code-ln">{idx + 1}</span>
            <span className="code-content">
              {line.split(/(\{\{Q\d+b?\}\})/).map((seg, i) => {
                const m = seg.match(/^\{\{(Q\d+b?)\}\}$/);
                if (!m) return <span key={i}>{highlightLine(seg)}</span>;
                const blank = part.blanks.find((b) => b.id === m[1]);
                const value = answers[blank.id] || '';
                const isRight = value === blank.answer;
                let cls = 'past-blank';
                if (reveal) cls += isRight ? ' is-right' : value ? ' is-wrong' : ' is-empty';
                return (
                  <span key={i} className={cls}>
                    <select
                      aria-label={`Blank ${blank.label}`}
                      value={value}
                      disabled={locked}
                      onChange={(e) => onChoose(blank.id, e.target.value)}
                    >
                      <option value="">{blank.label} ▾</option>
                      {part.wordBank.map((w) => (
                        <option key={w.letter} value={w.letter}>
                          ({w.letter}) {w.word}
                        </option>
                      ))}
                    </select>
                    {reveal && !isRight && (
                      <span className="past-blank-answer">
                        {part.wordBank.find((w) => w.letter === blank.answer)?.word}
                      </span>
                    )}
                  </span>
                );
              })}
            </span>
          </div>
        ))}
      </code>
    </pre>
  );
}
