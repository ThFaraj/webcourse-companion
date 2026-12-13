// src/pages/RevisionExamsPage.jsx — "Revision & Exams" Module Hub: Revision Exam (80) + Final Exam (80)
// + past exam papers, shown in gold cards with a gold patch naming the term

import { useState } from 'react';
import { Link } from 'react-router-dom';
import ExamVault from '../components/ExamVault';
import { isVaultOpen } from '../lib/examVault';
import { getBestLocalExam, getPastExamBest } from '../utils/progressStorage';
import { usePageTitle } from '../utils/usePageTitle';

const EXAMS = [
  {
    type: 'revision',
    path: '/revision/exam',
    title: 'Revision Exam',
    count: 80,
    covers: 'Module by module: HTML5 → CSS3 → JavaScript → React → Node.js',
    description:
      'Goes through each module in order: a recap of the key point from every lecture, then 16 questions with instant explanations before moving on to the next module — 16 for every module.',
  },
  {
    type: 'final',
    path: '/revision/final',
    title: 'Final Exam',
    count: 80,
    covers: 'HTML5 · CSS3 · JavaScript · React · Node.js',
    description:
      'A comprehensive exam across all 5 modules, focused on JavaScript (23), React (24) and Node.js (23), with lighter coverage of HTML5 (5) and CSS3 (5) and a per-module score breakdown.',
  },
];

// Real past papers (content in backend/data/curriculum/pastExams); best scores are saved with your progress.
// They are hidden behind the Easter-egg puzzle (components/ExamVault.jsx) until it is solved.
const PAST_EXAMS = [
  {
    id: 'final-2026-27-t1',
    patch: '2026-2027 1st Term Final Exam',
    title: 'Final Exam (Past Paper)',
    count: '40 MCQ · 20 True/False · 21 Blanks',
    covers: 'HTML5 · CSS3 · React · Node.js — 40 points',
    description:
      'The actual first-term final, exactly as printed: multiple choice, true/false and a full-stack code-completion question with word banks. Every answer comes with an explanation.',
  },
];

const readPastBest = getPastExamBest;

export default function RevisionExamsPage() {
  usePageTitle('Revision & Exams');
  const [vaultOpen, setVaultOpen] = useState(isVaultOpen);
  return (
    <div className="section-stack">
      <div className="toolbar">
        <Link to="/" className="btn btn-outline btn-sm">
          ← All Modules
        </Link>
      </div>

      <section className="hero hero-revision">
        <h1>Revision &amp; Exams</h1>
        <p>
          Test yourself under exam conditions. Every question is graded with an explanation, and
          your best score is saved. Log in to keep a full attempt history in My Progress.
        </p>
      </section>

      <div className="card-grid">
        {EXAMS.map((exam) => {
          const best = getBestLocalExam(exam.type);
          return (
            <article key={exam.type} className="card module-card revision-card revision-hub-card">
              <div className="module-card-strip" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="red-patch">Simulated Tests</span>

              <div className="card-top">
                <span className="badge">{exam.count} Questions</span>
                {best && (
                  <span
                    className={`badge ${best.percentage >= 60 ? 'badge-success' : 'badge-warning'}`}
                  >
                    Best: {best.percentage}%
                  </span>
                )}
              </div>
              <h2 style={{ fontSize: '1.25rem' }}>{exam.title}</h2>
              <p className="muted" style={{ fontWeight: 600 }}>
                {exam.covers}
              </p>
              <p className="muted">{exam.description}</p>
              <div className="card-footer">
                <span className="muted" style={{ fontSize: '0.82rem' }}>
                  {best ? `Best score: ${best.score}/${best.total}` : 'Not taken yet'}
                </span>
                <Link to={exam.path} className="btn btn-revision btn-sm">
                  Start {exam.title} →
                </Link>
              </div>
            </article>
          );
        })}

        {/* The gold past-paper card sits in the same row, right after the two red cards */}
        {vaultOpen && PAST_EXAMS.map((exam) => {
          const best = readPastBest(exam.id);
          return (
            <article key={exam.id} className="card past-exam-card">
              <span className="gold-patch">{exam.patch}</span>
              <div className="card-top">
                <span className="badge badge-gold">{exam.count}</span>
                {best && (
                  <span className={`badge ${best.percentage >= 60 ? 'badge-success' : 'badge-warning'}`}>
                    Best: {best.percentage}%
                  </span>
                )}
              </div>
              <h2 style={{ fontSize: '1.25rem' }}>{exam.title}</h2>
              <p className="muted" style={{ fontWeight: 600 }}>
                {exam.covers}
              </p>
              <p className="muted">{exam.description}</p>
              <div className="card-footer">
                <span className="muted" style={{ fontSize: '0.82rem' }}>
                  {best ? `Best score: ${best.points}/${best.maxPoints} points` : 'Not taken yet'}
                </span>
                <Link to={`/revision/past/${exam.id}`} className="btn btn-gold btn-sm">
                  Open Past Paper →
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {!vaultOpen && <ExamVault onOpen={() => setVaultOpen(true)} />}
    </div>
  );
}
