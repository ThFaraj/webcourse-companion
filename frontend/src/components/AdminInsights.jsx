// src/components/AdminInsights.jsx — Admin-only panels: question reports from students,
// crash reports from the site, and anonymous visit counts (see lib/monitoring.js).

import { useEffect, useState } from 'react';
import { apiRequest, REPORT_REASONS } from '../api';
import { PAGE_KINDS } from '../lib/monitoring';

const when = (iso) => (iso ? new Date(iso).toLocaleString() : '');

export default function AdminInsights({ questions = [] }) {
  const [reports, setReports] = useState([]);
  const [errors, setErrors] = useState([]);
  const [stats, setStats] = useState([]);
  const [problem, setProblem] = useState('');
  const [tab, setTab] = useState('reports');

  useEffect(() => {
    let cancelled = false;
    Promise.all([apiRequest('/admin/reports'), apiRequest('/admin/errors'), apiRequest('/admin/stats?days=14')])
      .then(([r, e, s]) => {
        if (cancelled) return;
        setReports(r);
        setErrors(e);
        setStats(s);
      })
      .catch((err) => !cancelled && setProblem(err.message));
    return () => {
      cancelled = true;
    };
  }, []);

  async function resolve(kind, id) {
    try {
      await apiRequest(`/admin/${kind}/${id}`, { method: 'DELETE' });
      if (kind === 'reports') setReports((list) => list.filter((x) => x.id !== id));
      else setErrors((list) => list.filter((x) => x.id !== id));
    } catch (err) {
      setProblem(err.message);
    }
  }

  const byId = new Map(questions.map((q) => [q.id, q]));
  const kinds = PAGE_KINDS.filter((k) => stats.some((d) => d[k]));
  const total = (d) => kinds.reduce((sum, k) => sum + (d[k] || 0), 0);

  return (
    <section className="card section-stack" aria-labelledby="insights-heading">
      <h2 id="insights-heading" style={{ fontSize: '1.2rem', margin: 0 }}>
        Reports &amp; Site Health
      </h2>
      <div className="auth-tabs" role="tablist" aria-label="Choose a panel">
        {[
          ['reports', `Question reports (${reports.length})`],
          ['errors', `Crash reports (${errors.length})`],
          ['visits', 'Visits (14 days)'],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            className={`auth-tab ${tab === id ? 'active' : ''}`}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </div>
      {problem && <div className="alert alert-error">{problem}</div>}

      {tab === 'reports' &&
        (reports.length === 0 ? (
          <p className="muted">No open reports.</p>
        ) : (
          <ul className="admin-list">
            {reports.map((r) => (
              <li key={r.id} className="admin-item">
                <div className="admin-item-main">
                  <div className="admin-item-meta">
                    <span className="badge">{REPORT_REASONS[r.reason] || r.reason}</span>
                    <span className="muted admin-id">{r.questionId}</span>
                    <span className="muted">{when(r.createdAt)}</span>
                  </div>
                  {byId.get(r.questionId) && <p className="admin-question">{byId.get(r.questionId).question}</p>}
                  {r.comment && <p style={{ margin: 0 }}>“{r.comment}”</p>}
                  <a className="muted" href={r.location}>
                    {r.location}
                  </a>
                </div>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => resolve('reports', r.id)}>
                  Resolved
                </button>
              </li>
            ))}
          </ul>
        ))}

      {tab === 'errors' &&
        (errors.length === 0 ? (
          <p className="muted">No crash reports. 🎉</p>
        ) : (
          <ul className="admin-list">
            {errors.map((e) => (
              <li key={e.id} className="admin-item">
                <div className="admin-item-main">
                  <div className="admin-item-meta">
                    <span className="badge">{e.kind}</span>
                    <span className="muted">{e.path}</span>
                    <span className="muted">{e.userAgent}</span>
                    <span className="muted">{when(e.createdAt)}</span>
                  </div>
                  <p className="admin-question">{e.message}</p>
                  {e.stack && (
                    <details>
                      <summary className="muted">Stack trace</summary>
                      <pre className="error-stack">{e.stack}</pre>
                    </details>
                  )}
                </div>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => resolve('errors', e.id)}>
                  Fixed
                </button>
              </li>
            ))}
          </ul>
        ))}

      {tab === 'visits' &&
        (stats.length === 0 ? (
          <p className="muted">No visits counted yet.</p>
        ) : (
          <div className="table-wrapper">
            <table className="ref-table">
              <thead>
                <tr>
                  <th scope="col">Day (UTC)</th>
                  <th scope="col">Total</th>
                  {kinds.map((k) => (
                    <th key={k} scope="col">
                      {k}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {stats.map((d) => (
                  <tr key={d.day}>
                    <td>{d.day}</td>
                    <td>
                      <strong>{total(d)}</strong>
                    </td>
                    {kinds.map((k) => (
                      <td key={k}>{d[k] || 0}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
    </section>
  );
}
