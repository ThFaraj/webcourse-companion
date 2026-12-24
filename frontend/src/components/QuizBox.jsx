// src/components/QuizBox.jsx — Reusable Graded Quiz Component (Used at End of Every Lecture & Module)

import { useEffect, useState } from 'react';
import { InlineCode } from './RichSlideText';
import ReportQuestion from './ReportQuestion';
import AddNote from './AddNote';

export default function QuizBox({ quizKey, title = 'Quick Self-Check Quiz', questions, onPass, notePath, noteLabel }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Reset answers whenever switching to a different lecture or module quiz
  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
  }, [quizKey]);

  function handleSelect(questionId, optionIndex) {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  }

  // Derived score calculated directly from state (React Lecture 4)
  const answeredCount = Object.keys(answers).length;
  const passThreshold = Math.ceil(questions.length * 0.66);
  const score = questions.filter((q) => answers[q.id] === q.answerIndex).length;
  const passed = submitted && score >= passThreshold;

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);

    const finalScore = questions.filter((q) => answers[q.id] === q.answerIndex).length;
    if (finalScore >= passThreshold && onPass) {
      onPass(quizKey);
    }
  }

  return (
    <section className="card" aria-label={title}>
      <div className="card-top">
        <h3>{title}</h3>
        <span className="muted">
          {answeredCount} / {questions.length} answered
        </span>
      </div>

      <form onSubmit={handleSubmit} className="section-stack">
        {questions.map((q, qIndex) => (
          <div key={q.id} id={`q-${q.id}`} className="quiz-question">
            <p>
              {qIndex + 1}. <InlineCode text={q.question} />
            </p>
            <div className="quiz-options">
              {q.options.map((opt, optIndex) => {
                const isSelected = answers[q.id] === optIndex;
                const isCorrect = optIndex === q.answerIndex;

                let optionClass = 'quiz-option';
                if (submitted && isCorrect) optionClass += ' correct';
                else if (submitted && isSelected && !isCorrect) optionClass += ' wrong';

                return (
                  <label key={opt} className={optionClass}>
                    <input
                      type="radio"
                      name={`${quizKey}-${q.id}`}
                      checked={isSelected}
                      onChange={() => handleSelect(q.id, optIndex)}
                      disabled={submitted}
                    />
                    <span><InlineCode text={opt} /></span>
                  </label>
                );
              })}
            </div>

            {submitted && <p className="quiz-feedback">Explanation: <InlineCode text={q.explanation} /></p>}
            {submitted && <ReportQuestion questionId={q.id} />}
            {notePath && (
              <AddNote
                path={notePath}
                anchor={`q-${q.id}`}
                kind="question"
                title={q.question}
                label={`${noteLabel} · Question ${qIndex + 1}`}
              />
            )}
          </div>
        ))}

        {submitted ? (
          <div className="card-footer">
            <div className={`alert ${passed ? 'alert-success' : 'alert-error'}`}>
              Score: {score} / {questions.length}.{' '}
              {passed ? 'Passed — progress saved!' : 'Review the explanations above and retry.'}
            </div>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                setAnswers({});
                setSubmitted(false);
              }}
            >
              Retake Quiz
            </button>
          </div>
        ) : (
          <div>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={answeredCount < questions.length}
            >
              Submit Quiz
            </button>
          </div>
        )}
      </form>
    </section>
  );
}
