// src/pages/ProgressPage.jsx — Protected Student Academic Progress Dashboard (React L7 + Promise.all)

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api';
import { useAuth } from '../context/AuthContext';
import {
  getCompletedLabs,
  getPassedQuizzes,
  getStudiedLectures,
} from '../utils/progressStorage';
import { usePageTitle } from '../utils/usePageTitle';

export default function ProgressPage() {
  usePageTitle('My Progress');
  const { user, token, isAdmin } = useAuth();

  const [modules, setModules] = useState([]);
  const [notesCount, setNotesCount] = useState(0);
  const [examHistory, setExamHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const studiedIds = getStudiedLectures();
  const completedLabIds = getCompletedLabs();
  const passedQuizzes = getPassedQuizzes();

  // Fetch modules, notes, and exam history in parallel using Promise.all (React Lecture 7!)
  useEffect(() => {
    let cancelled = false;

    async function loadDashboard() {
      try {
        setLoading(true);
        const [modsData, notesData, examsData] = await Promise.all([
          apiRequest('/modules'),
          apiRequest('/notes', { token }),
          apiRequest('/exam/results', { token }),
        ]);

        if (!cancelled) {
          setModules(modsData);
          setNotesCount(notesData.length);
          setExamHistory(examsData);
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadDashboard();
    return () => {
      cancelled = true;
    };
  }, [token]);

  const totalLectures = modules.reduce((sum, m) => sum + m.lectureCount, 0) || 27;
  const totalLabs = modules.reduce((sum, m) => sum + (m.labCount || m.lectureCount), 0) || 27;

  return (
    <div className="section-stack">
      <section className="hero">
        <h1>{user.name}&rsquo;s Study Progress</h1>
        <p>
          Email: {user.email} {user.studentId ? `· Student ID: ${user.studentId}` : ''}
        </p>
        <div className="hero-stats">
          <span className="stat-pill">
            {studiedIds.length} / {totalLectures} Lectures Studied
          </span>
          <span className="stat-pill">
            {completedLabIds.length} / {totalLabs} Practical Labs Done
          </span>
          <span className="stat-pill">{notesCount} Saved Study Notes</span>
          <span className="stat-pill">{examHistory.length} Exam Attempts</span>
        </div>
      </section>

      {loading && <p className="muted">Loading your dashboard...</p>}
      {error && <div className="alert alert-error">{error}</div>}

      {!loading && !error && (
        <>
          <section className="card" aria-labelledby="mod-progress-heading">
            <h2 id="mod-progress-heading">Module-by-Module Mastery</h2>
            <div className="table-wrapper">
              <table className="ref-table">
                <caption>Completion status across all 5 slide modules &amp; labs</caption>
                <thead>
                  <tr>
                    <th scope="col">Module</th>
                    <th scope="col">Lectures Studied</th>
                    <th scope="col">Practical Labs</th>
                    <th scope="col">Module Questions</th>
                    <th scope="col">Open</th>
                  </tr>
                </thead>
                <tbody>
                  {modules.map((mod) => {
                    const done = mod.lectures.filter((l) => studiedIds.includes(l.id)).length;
                    const doneLabs = (mod.labs || []).filter((lb) =>
                      completedLabIds.includes(lb.id)
                    ).length;
                    const labTotal = mod.labCount || mod.lectureCount;
                    const modPassed = passedQuizzes.includes(`mod:${mod.slug}`);
                    return (
                      <tr key={mod.slug}>
                        <td>
                          <strong>{mod.title}</strong>
                        </td>
                        <td>
                          {done} / {mod.lectureCount}
                        </td>
                        <td>
                          {doneLabs} / {labTotal}
                        </td>
                        <td>
                          <span className={`badge ${modPassed ? 'badge-success' : ''}`}>
                            {modPassed ? 'Passed ✓' : 'Pending'}
                          </span>
                        </td>
                        <td>
                          <Link to={`/modules/${mod.slug}`}>Lectures</Link>
                          {' · '}
                          <Link to={`/modules/${mod.slug}/labs`}>Labs</Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <section className="card" aria-labelledby="exam-history-heading">
            <div className="card-top">
              <h2 id="exam-history-heading">Saved Exam Attempts</h2>
              <Link to="/revision" className="btn btn-primary btn-sm">
                Revision &amp; Exams →
              </Link>
            </div>

            {examHistory.length === 0 ? (
              <p className="muted">
                You haven&rsquo;t submitted an exam while logged in yet. Take the Revision
                Exam or the Final Exam to record your score here!
              </p>
            ) : (
              <div className="table-wrapper">
                <table className="ref-table">
                  <caption>Recorded Revision &amp; Final Exam attempts</caption>
                  <thead>
                    <tr>
                      <th scope="col">Date</th>
                      <th scope="col">Exam</th>
                      <th scope="col">Score</th>
                      <th scope="col">Percentage</th>
                      <th scope="col">Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {examHistory.map((item) => (
                      <tr key={item.id}>
                        <td>{new Date(item.createdAt).toLocaleString()}</td>
                        <td>{/* 'midterm' only appears on attempts saved before it joined the Revision Exam */}
                        {{ revision: 'Revision', midterm: 'Midterm' }[item.examType] || 'Final'}</td>
                        <td>
                          {item.score} / {item.total}
                        </td>
                        <td>{item.percentage}%</td>
                        <td>
                          <span
                            className={`badge ${
                              item.percentage >= 60 ? 'badge-success' : 'badge-warning'
                            }`}
                          >
                            {item.percentage >= 60 ? 'Passed ✓' : 'Review'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}

      {!isAdmin && (
        <section className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <span>🔒 End-to-end encryption, passphrase and recovery code are in your account settings.</span>
          <Link to="/account" className="btn btn-outline btn-sm">
            Account settings
          </Link>
        </section>
      )}
    </div>
  );
}
