// src/pages/AdminPage.jsx — Admin Dashboard: Add & Remove Questions Across the Whole Site
// Admins can add questions to any lecture quiz, any module's questions, or the Revision /
// Final exams, and remove (or restore) any question. Duplicate questions are rejected by the API.

import { useEffect, useMemo, useState } from 'react';
import { apiRequest } from '../api';
import AdminInsights from '../components/AdminInsights';
import { useAuth } from '../context/AuthContext';
import { usePageTitle } from '../utils/usePageTitle';

const EXAMS = [
  { value: 'revision', label: 'Revision Exam' },
  { value: 'final', label: 'Final Exam' },
];
const PAGE_SIZE = 40;

const emptyForm = () => ({
  type: 'lecture',
  lectureId: '',
  slug: '',
  exam: 'final',
  question: '',
  options: ['', '', '', ''],
  answerIndex: null,
  explanation: '',
});

export default function AdminPage() {
  usePageTitle('Admin');
  const { token, user } = useAuth();

  const [modules, setModules] = useState([]);
  const [data, setData] = useState({ active: [], removed: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState('');
  const [notice, setNotice] = useState('');
  const [saving, setSaving] = useState(false);

  const [filterModule, setFilterModule] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [search, setSearch] = useState('');
  const [visible, setVisible] = useState(PAGE_SIZE);

  async function loadQuestions() {
    const result = await apiRequest('/admin/questions', { token });
    setData(result);
  }

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        setLoading(true);
        const [mods, questions] = await Promise.all([
          apiRequest('/modules'),
          apiRequest('/admin/questions', { token }),
        ]);
        if (cancelled) return;
        setModules(mods);
        setData(questions);
        setForm((prev) => ({ ...prev, lectureId: mods[0]?.lectures[0]?.id || '', slug: mods[0]?.slug || '' }));
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [token]);

  // ---------- Filtering the question list ----------
  const moduleOf = (q) => q.target.slug;
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return data.active.filter((q) => {
      if (filterModule !== 'all' && moduleOf(q) !== filterModule) return false;
      if (filterType !== 'all') {
        const kind = q.target.type === 'exam' ? q.target.exam : q.target.type;
        if (kind !== filterType) return false;
      }
      if (!query) return true;
      return (
        q.question.toLowerCase().includes(query) ||
        q.options.some((o) => o.toLowerCase().includes(query)) ||
        q.location.toLowerCase().includes(query)
      );
    });
  }, [data.active, filterModule, filterType, search]);

  useEffect(() => setVisible(PAGE_SIZE), [filterModule, filterType, search]);

  // ---------- Add question form ----------
  function updateForm(patch) {
    setForm((prev) => ({ ...prev, ...patch }));
    setFormError('');
    setNotice('');
  }

  function updateOption(idx, value) {
    setForm((prev) => ({ ...prev, options: prev.options.map((o, i) => (i === idx ? value : o)) }));
    setFormError('');
  }

  function addOption() {
    if (form.options.length < 6) updateForm({ options: [...form.options, ''] });
  }

  function removeOption(idx) {
    if (form.options.length <= 2) return;
    const options = form.options.filter((_, i) => i !== idx);
    let answerIndex = form.answerIndex;
    if (answerIndex === idx) answerIndex = null;
    else if (answerIndex !== null && answerIndex > idx) answerIndex -= 1;
    updateForm({ options, answerIndex });
  }

  const examModules = modules;

  function buildTarget() {
    if (form.type === 'lecture') return { type: 'lecture', lectureId: form.lectureId };
    if (form.type === 'module') return { type: 'module', slug: form.slug };
    return { type: 'exam', exam: form.exam, slug: form.slug };
  }

  async function handleAdd(e) {
    e.preventDefault();
    if (form.answerIndex === null) {
      setFormError('Mark which option is the correct answer.');
      return;
    }
    try {
      setSaving(true);
      const created = await apiRequest('/admin/questions', {
        method: 'POST',
        token,
        body: {
          target: buildTarget(),
          question: form.question,
          options: form.options,
          answerIndex: form.answerIndex,
          explanation: form.explanation,
        },
      });
      await loadQuestions();
      setForm((prev) => ({ ...emptyForm(), type: prev.type, lectureId: prev.lectureId, slug: prev.slug, exam: prev.exam }));
      setNotice(`Question added to ${created.location}.`);
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
  }

  // ---------- Remove / restore ----------
  async function handleRemove(q) {
    const message = q.custom
      ? `Permanently delete this question from ${q.location}?\n\n"${q.question}"`
      : `Remove this question from ${q.location}?\n\n"${q.question}"\n\nBuilt-in questions can be restored later.`;
    if (!window.confirm(message)) return;
    try {
      await apiRequest(`/admin/questions/${encodeURIComponent(q.id)}`, { method: 'DELETE', token });
      await loadQuestions();
      setNotice(`Question removed from ${q.location}.`);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleRestore(q) {
    try {
      await apiRequest(`/admin/questions/${encodeURIComponent(q.id)}/restore`, { method: 'POST', token });
      await loadQuestions();
      setNotice(`Question restored to ${q.location}.`);
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <p className="muted">Loading admin dashboard...</p>;

  const customCount = data.active.filter((q) => q.custom).length;

  return (
    <div className="section-stack">
      <section className="hero">
        <h1>Admin Dashboard</h1>
        <p>
          Signed in as {user?.email}. Add or remove questions in any lecture quiz, module&rsquo;s
          questions, or exam. Changes appear for students immediately.
        </p>
        <div className="hero-stats">
          <span className="stat-pill">{data.active.length} Active Questions</span>
          <span className="stat-pill">{customCount} Added by Admins</span>
          <span className="stat-pill">{data.removed.length} Removed</span>
        </div>
      </section>

      {error && <div className="alert alert-error">{error}</div>}
      {notice && <div className="alert alert-success">{notice}</div>}

      {/* ---------- Question reports, crash reports, visits ---------- */}
      <AdminInsights questions={data.active} />

      {/* ---------- Add a question ---------- */}
      <section className="card" aria-labelledby="add-question-heading">
        <h2 id="add-question-heading" style={{ fontSize: '1.2rem', margin: 0 }}>
          Add a Question
        </h2>

        <form onSubmit={handleAdd} className="form-grid">
          <div className="admin-row">
            <div className="field">
              <label htmlFor="q-type">Where should it go?</label>
              <select id="q-type" value={form.type} onChange={(e) => updateForm({ type: e.target.value })}>
                <option value="lecture">End-of-lecture quiz</option>
                <option value="module">Module questions</option>
                <option value="exam">Revision &amp; Exams</option>
              </select>
            </div>

            {form.type === 'lecture' && (
              <div className="field">
                <label htmlFor="q-lecture">Lecture</label>
                <select id="q-lecture" value={form.lectureId} onChange={(e) => updateForm({ lectureId: e.target.value })}>
                  {modules.map((m) => (
                    <optgroup key={m.slug} label={m.shortLabel}>
                      {m.lectures.map((l) => (
                        <option key={l.id} value={l.id}>
                          {m.shortLabel} · {l.number}: {l.title}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
            )}

            {form.type === 'exam' && (
              <div className="field">
                <label htmlFor="q-exam">Exam</label>
                <select
                  id="q-exam"
                  value={form.exam}
                  onChange={(e) => {
                    const exam = e.target.value;
                    updateForm({ exam });
                  }}
                >
                  {EXAMS.map((x) => (
                    <option key={x.value} value={x.value}>
                      {x.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {(form.type === 'module' || form.type === 'exam') && (
              <div className="field">
                <label htmlFor="q-module">Module</label>
                <select id="q-module" value={form.slug} onChange={(e) => updateForm({ slug: e.target.value })}>
                  {(form.type === 'exam' ? examModules : modules).map((m) => (
                    <option key={m.slug} value={m.slug}>
                      {m.shortLabel}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="field">
            <label htmlFor="q-text">Question</label>
            <textarea
              id="q-text"
              rows={3}
              value={form.question}
              onChange={(e) => updateForm({ question: e.target.value })}
              placeholder="e.g. Which hook runs code after React renders a component?"
              required
              minLength={10}
            />
          </div>

          <fieldset className="admin-options">
            <legend>Answer options — select the correct one</legend>
            {form.options.map((opt, idx) => (
              <div key={idx} className="admin-option">
                <input
                  type="radio"
                  name="correct"
                  aria-label={`Option ${idx + 1} is correct`}
                  checked={form.answerIndex === idx}
                  onChange={() => updateForm({ answerIndex: idx })}
                />
                <input
                  type="text"
                  value={opt}
                  onChange={(e) => updateOption(idx, e.target.value)}
                  placeholder={`Option ${idx + 1}`}
                  aria-label={`Option ${idx + 1}`}
                  required
                />
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => removeOption(idx)}
                  disabled={form.options.length <= 2}
                  aria-label={`Remove option ${idx + 1}`}
                >
                  ✕
                </button>
              </div>
            ))}
            <div>
              <button type="button" className="btn btn-outline btn-sm" onClick={addOption} disabled={form.options.length >= 6}>
                + Add Option
              </button>
            </div>
          </fieldset>

          <div className="field">
            <label htmlFor="q-explanation">Explanation (shown after answering)</label>
            <textarea
              id="q-explanation"
              rows={2}
              value={form.explanation}
              onChange={(e) => updateForm({ explanation: e.target.value })}
              placeholder="Why the correct answer is correct."
              required
            />
          </div>

          {formError && <div className="alert alert-error">{formError}</div>}

          <div>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving...' : 'Add Question'}
            </button>
          </div>
        </form>
      </section>

      {/* ---------- Browse & remove ---------- */}
      <section className="card" aria-labelledby="question-list-heading">
        <div className="card-top">
          <h2 id="question-list-heading" style={{ fontSize: '1.2rem', margin: 0 }}>
            All Questions ({filtered.length})
          </h2>
        </div>

        <div className="admin-row">
          <div className="field">
            <label htmlFor="f-module">Module</label>
            <select id="f-module" value={filterModule} onChange={(e) => setFilterModule(e.target.value)}>
              <option value="all">All modules</option>
              {modules.map((m) => (
                <option key={m.slug} value={m.slug}>
                  {m.shortLabel}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="f-type">Location</label>
            <select id="f-type" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
              <option value="all">Everywhere</option>
              <option value="lecture">Lecture quizzes</option>
              <option value="module">Module questions</option>
              <option value="revision">Revision Exam</option>
              <option value="final">Final Exam</option>
            </select>
          </div>
          <div className="field" style={{ flex: 2 }}>
            <label htmlFor="f-search">Search</label>
            <input
              id="f-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search question text or answers..."
            />
          </div>
        </div>

        <ul className="admin-list">
          {filtered.slice(0, visible).map((q) => (
            <li key={q.id} className="admin-item">
              <div className="admin-item-main">
                <div className="admin-item-meta">
                  <span className="badge">{q.location}</span>
                  {q.custom && <span className="badge badge-success">Added</span>}
                  <span className="muted admin-id">{q.id}</span>
                </div>
                <p className="admin-question">{q.question}</p>
                <p className="muted admin-answer">✓ {q.options[q.answerIndex]}</p>
              </div>
              <button type="button" className="btn btn-danger btn-sm" onClick={() => handleRemove(q)}>
                Remove
              </button>
            </li>
          ))}
        </ul>

        {filtered.length === 0 && <p className="muted">No questions match these filters.</p>}
        {filtered.length > visible && (
          <div>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
              Show {Math.min(PAGE_SIZE, filtered.length - visible)} more
            </button>
          </div>
        )}
      </section>

      {/* ---------- Removed built-in questions ---------- */}
      {data.removed.length > 0 && (
        <section className="card" aria-labelledby="removed-heading">
          <h2 id="removed-heading" style={{ fontSize: '1.2rem', margin: 0 }}>
            Removed Questions ({data.removed.length})
          </h2>
          <ul className="admin-list">
            {data.removed.map((q) => (
              <li key={q.id} className="admin-item">
                <div className="admin-item-main">
                  <div className="admin-item-meta">
                    <span className="badge">{q.location}</span>
                    <span className="muted admin-id">{q.id}</span>
                  </div>
                  <p className="admin-question">{q.question}</p>
                </div>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => handleRestore(q)}>
                  Restore
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
