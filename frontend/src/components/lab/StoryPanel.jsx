// src/components/lab/StoryPanel.jsx — Left panel of the lab: the story, the short steps, and
// (behind a button at the very end) the detailed walkthrough together with the reference solution.

import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import RichSlideText from '../RichSlideText';
import CodeBlock from '../CodeBlock';
import AddNote from '../AddNote';
import ReportIssueLink from '../ReportIssueLink';
import { getLabSteps, setLabSteps } from '../../utils/progressStorage';

// The checklist is saved with the rest of the progress (this browser + the account, encrypted)
function useCheckedSteps(labId) {
  const [checked, setChecked] = useState(() => getLabSteps(labId));
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setLabSteps(labId, checked);
  }, [labId, checked]);
  return [checked, setChecked];
}

export default function StoryPanel({
  onCollapse,
  lab,
  moduleData,
  isCompleted,
  onToggleComplete,
  onLoadSolution,
  onRestoreBackup,
  prevLab,
  nextLab,
}) {
  const [checked, setChecked] = useCheckedSteps(lab.id);
  const [showSolution, setShowSolution] = useState(false);
  const [solutionFile, setSolutionFile] = useState(lab.files[0].name);

  const doneCount = lab.steps.filter((_, i) => checked[i]).length;
  const linkedLecture = moduleData.lectures.find((lec) => lec.id === lab.lectureId);
  const solution = lab.files.find((f) => f.name === solutionFile) || lab.files[0];

  return (
    <aside className="lab-story-pane" aria-label="Lab story and steps">
      {onCollapse && (
        <button
          type="button"
          className="lab-collapse-btn lab-collapse-left"
          onClick={onCollapse}
          aria-label="Hide the story panel"
          title="Hide the story panel (more room for code)"
        >
          «
        </button>
      )}
      <div className="lab-story-scroll">
        <header className="lab-story-head">
          <div className="lab-story-meta">
            <span>{lab.number}</span>
            {lab.lectureNumber && <span>· {lab.lectureNumber}</span>}
            {lab.estimatedTime && <span>· ⏱ {lab.estimatedTime}</span>}
            {isCompleted && <span className="lab-done-pill">Completed ✓</span>}
          </div>
          <h2>{lab.title}</h2>
          {lab.concepts.length > 0 && (
            <ul className="lab-concepts" aria-label="Concepts you will practise">
              {lab.concepts.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          )}
        </header>

        {/* 1. The story */}
        {lab.story.length > 0 ? (
          <div className="lab-story-text">
            {lab.story.map((para, i) => (
              <p key={i}>
                <RichSlideText text={para} isBullet />
              </p>
            ))}
          </div>
        ) : (
          <p className="lab-story-text">
            <RichSlideText text={lab.objective || lab.prompt || ''} isBullet />
          </p>
        )}

        {/* 2. Short steps — hints, not answers */}
        {lab.steps.length > 0 && (
          <section className="lab-steps" aria-labelledby={`steps-${lab.id}`}>
            <h3 id={`steps-${lab.id}`}>
              Your steps <span className="lab-steps-count">{doneCount}/{lab.steps.length}</span>
            </h3>
            <ol>
              {lab.steps.map((step, i) => (
                <li key={i} className={checked[i] ? 'is-done' : ''}>
                  <label>
                    <input
                      type="checkbox"
                      checked={Boolean(checked[i])}
                      onChange={() => setChecked((prev) => ({ ...prev, [i]: !prev[i] }))}
                    />
                    <span>
                      <RichSlideText text={step} isBullet />
                    </span>
                  </label>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section id="lab-notes" className="lab-notes" aria-labelledby={`notes-${lab.id}`}>
          <h3 id={`notes-${lab.id}`}>Notes &amp; issues</h3>
          <div className="lab-notes-tools">
            <AddNote
              path={`/modules/${moduleData.slug}/labs/${lab.id}`}
              anchor="lab-notes"
              kind="lab"
              title={`${lab.number}: ${lab.title}`}
              label={`${lab.number}: ${lab.title}`}
            />
            <ReportIssueLink
              look="button"
              path={`/modules/${moduleData.slug}/labs/${lab.id}`}
              anchor="lab-notes"
              title={`${lab.number}: ${lab.title}`}
              label={`${moduleData.title} labs`}
            />
          </div>
        </section>

        {linkedLecture && (
          <p className="lab-lecture-link">
            Stuck on an idea?{' '}
            <Link to={`/modules/${moduleData.slug}/lectures/${linkedLecture.id}`}>
              Re-read {linkedLecture.number}: {linkedLecture.title}
            </Link>
          </p>
        )}

        {/* 3. Completion */}
        <div className="lab-story-actions">
          <button
            type="button"
            className={`btn btn-sm ${isCompleted ? 'btn-success' : 'btn-outline'}`}
            onClick={onToggleComplete}
          >
            {isCompleted ? 'Lab completed ✓' : 'Mark lab as completed'}
          </button>
        </div>

        {/* 4. Detailed walkthrough + reference solution, hidden until asked for */}
        <section className="lab-solution" aria-label="Reference solution">
          {!showSolution ? (
            <button type="button" className="lab-solution-btn" onClick={() => setShowSolution(true)}>
              🔑 Show the solution &amp; detailed walkthrough
              <small>Try it yourself first — you learn the most from the struggle.</small>
            </button>
          ) : (
            <div className="lab-solution-body">
              <div className="lab-solution-top">
                <h3>Detailed walkthrough</h3>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowSolution(false)}>
                  Hide
                </button>
              </div>

              {lab.walkthrough.length > 0 && (
                <ol className="lab-walkthrough">
                  {lab.walkthrough.map((w, i) => (
                    <li key={i}>
                      <RichSlideText text={w} isBullet />
                    </li>
                  ))}
                </ol>
              )}

              {lab.pitfalls.length > 0 && (
                <div className="lab-pitfalls">
                  <strong>Watch out</strong>
                  <ul>
                    {lab.pitfalls.map((p, i) => (
                      <li key={i}>
                        <RichSlideText text={p} isBullet />
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <h3>Reference solution</h3>
              {lab.files.length > 1 && (
                <div className="lab-file-tabs lab-file-tabs-inline" role="tablist" aria-label="Solution files">
                  {lab.files.map((f) => (
                    <button
                      key={f.name}
                      type="button"
                      role="tab"
                      aria-selected={f.name === solution.name}
                      className={`lab-file-tab${f.name === solution.name ? ' is-active' : ''}`}
                      onClick={() => setSolutionFile(f.name)}
                    >
                      {f.name}
                    </button>
                  ))}
                </div>
              )}
              <CodeBlock code={solution.solutionCode} />
              <div className="lab-story-actions">
                <button type="button" className="btn btn-primary btn-sm" onClick={onLoadSolution}>
                  Load solution into the editor
                </button>
                {onRestoreBackup && (
                  <button type="button" className="btn btn-outline btn-sm" onClick={onRestoreBackup}>
                    Bring back my code
                  </button>
                )}
              </div>
            </div>
          )}
        </section>

        {/* 5. Lab-to-lab navigation */}
        <nav className="lab-story-nav" aria-label="Lab pagination">
          {prevLab ? (
            <Link to={`/modules/${moduleData.slug}/labs/${prevLab.id}`}>← {prevLab.number}</Link>
          ) : (
            <span />
          )}
          {nextLab ? (
            <Link to={`/modules/${moduleData.slug}/labs/${nextLab.id}`}>{nextLab.number}: {nextLab.title} →</Link>
          ) : (
            <Link to={`/modules/${moduleData.slug}/quiz`}>All labs done — module questions →</Link>
          )}
        </nav>
      </div>
    </aside>
  );
}
