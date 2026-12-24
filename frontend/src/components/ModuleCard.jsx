// src/components/ModuleCard.jsx — Course Module Summary Card with Lecture & Lab Progress (React Lecture 3)

import { lecturesLabelWithSlides } from '../utils/moduleLabels';

export default function ModuleCard({
  module,
  studiedCount = 0,
  completedLabsCount = 0,
  moduleQuizPassed = false,
  children,
}) {
  const labTotal = module.labCount || module.lectureCount || 0;
  const totalItems = module.lectureCount + labTotal;
  const completedItems = studiedCount + completedLabsCount;
  const pct = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

  return (
    // module-theme + data-module reuse the exact same color variables as the module's inside pages
    <article className="card module-card module-theme" data-module={module.slug}>
      <div className="module-card-strip" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className="card-top">
        <span className="badge">{lecturesLabelWithSlides(module)}</span>
        {moduleQuizPassed && <span className="badge badge-success">Module Questions Passed</span>}
      </div>

      <h3 style={{ fontSize: '1.18rem' }}><span className="band-title">{module.title}</span></h3>
      {module.highlights?.length > 0 ? (
        <ul className="card-highlights">
          {module.highlights.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      ) : (
        <p className="muted">{module.summary}</p>
      )}

      <div className="module-card-progress">
        <div className="card-top" style={{ marginBottom: '0.35rem' }}>
          <span className="muted" style={{ fontSize: '0.82rem' }}>
            {studiedCount}/{module.lectureCount} lectures · {completedLabsCount}/{labTotal} labs
          </span>
          <span className="muted" style={{ fontSize: '0.82rem', fontWeight: 600 }}>
            {pct}%
          </span>
        </div>
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${pct}%`, background: 'var(--mod-banner)' }}
          />
        </div>
      </div>

      <div className="card-footer">{children}</div>
    </article>
  );
}
