// src/pages/NotesPage.jsx — Protected Personal Study Notes CRUD (React L5, L6, L7 + Node L11–L14)
// Demonstrates:
// - Single state object controlled form + generic handleChange (React Lecture 6)
// - Per-field validation + form reset after submit
// - Immutable array updates using spread (...), .map(), and .filter() (React Lecture 5)
// - Authenticated GET / POST / PUT / DELETE requests with JWT Bearer header

import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { apiRequest } from '../api';
import { useAuth } from '../context/AuthContext';
import { usePageTitle } from '../utils/usePageTitle';

const MODULE_OPTIONS = [
  { value: 'html5', label: 'HTML5' },
  { value: 'css3', label: 'CSS3' },
  { value: 'javascript', label: 'JavaScript' },
  { value: 'react', label: 'React' },
  { value: 'nodejs', label: 'Node.js' },
];

export default function NotesPage() {
  usePageTitle('My Notes');
  const { token, user } = useAuth();
  const [searchParams] = useSearchParams();
  const requestedModule = searchParams.get('module');
  const initialModule = MODULE_OPTIONS.some((opt) => opt.value === requestedModule)
    ? requestedModule
    : 'html5';

  // Notes list state
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');
  const [filterModule, setFilterModule] = useState('all');

  // Controlled form state (one object for all inputs — React Lecture 6)
  const [form, setForm] = useState({
    title: '',
    moduleSlug: initialModule,
    content: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  // Fetch this student's notes when the page loads
  useEffect(() => {
    let cancelled = false;

    async function fetchNotes() {
      try {
        setLoading(true);
        const data = await apiRequest('/notes', { token });
        if (!cancelled) setNotes(data);
      } catch (err) {
        if (!cancelled) setApiError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchNotes();
    return () => {
      cancelled = true;
    };
  }, [token]);

  // Generic change handler for all controlled inputs (React Lecture 6)
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: '' }));
  }

  // Client-side per-field validation
  function validateForm() {
    const errors = {};
    if (form.title.trim().length < 3) {
      errors.title = 'Title must be at least 3 characters.';
    }
    if (form.content.trim().length < 5) {
      errors.content = 'Please write at least 5 characters for your note.';
    }
    return errors;
  }

  // Create (POST) or Update (PUT) a study note
  async function handleSubmit(e) {
    e.preventDefault();
    setApiError('');

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    try {
      setSaving(true);

      if (editingId) {
        // UPDATE existing note
        const updated = await apiRequest(`/notes/${editingId}`, {
          method: 'PUT',
          token,
          body: form,
        });
        setNotes((prev) => prev.map((n) => (n.id === editingId ? updated : n)));
        setEditingId(null);
      } else {
        // CREATE new note
        const created = await apiRequest('/notes', {
          method: 'POST',
          token,
          body: form,
        });
        setNotes((prev) => [created, ...prev]);
      }

      // Reset form back to empty state
      setForm({ title: '', moduleSlug: form.moduleSlug, content: '' });
    } catch (err) {
      setApiError(err.message);
    } finally {
      setSaving(false);
    }
  }

  // Toggle "mastered" status via PUT
  async function handleToggleMastered(note) {
    try {
      const updated = await apiRequest(`/notes/${note.id}`, {
        method: 'PUT',
        token,
        body: { mastered: !note.mastered },
      });
      setNotes((prev) => prev.map((n) => (n.id === note.id ? updated : n)));
    } catch (err) {
      setApiError(err.message);
    }
  }

  // Delete a note via DELETE and update array immutably with .filter()
  async function handleDelete(id) {
    try {
      await apiRequest(`/notes/${id}`, { method: 'DELETE', token });
      setNotes((prev) => prev.filter((n) => n.id !== id));
      if (editingId === id) {
        setEditingId(null);
        setForm({ title: '', moduleSlug: 'html5', content: '' });
      }
    } catch (err) {
      setApiError(err.message);
    }
  }

  function startEditing(note) {
    setEditingId(note.id);
    setForm({
      title: note.title,
      moduleSlug: note.moduleSlug,
      content: note.content,
    });
    setFieldErrors({});
  }

  function cancelEditing() {
    setEditingId(null);
    setForm({ title: '', moduleSlug: 'html5', content: '' });
    setFieldErrors({});
  }

  // Derived values calculated from notes state (React Lecture 4)
  const visibleNotes =
    filterModule === 'all' ? notes : notes.filter((n) => n.moduleSlug === filterModule);
  const masteredCount = notes.filter((n) => n.mastered).length;

  return (
    <div className="section-stack">
      <div className="toolbar" style={{ marginBottom: 0 }}>
        <div>
          <h1 style={{ margin: 0 }}>{user.name}&rsquo;s Study Notes</h1>
          <p className="muted" style={{ margin: '0.25rem 0 0' }}>
            {notes.length} total notes · {masteredCount} mastered
          </p>
        </div>

        <div className="field" style={{ minWidth: '180px' }}>
          <label htmlFor="filter-module">Filter by module</label>
          <select
            id="filter-module"
            value={filterModule}
            onChange={(e) => setFilterModule(e.target.value)}
          >
            <option value="all">All Modules</option>
            {MODULE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {apiError && <div className="alert alert-error">{apiError}</div>}

      <div className="notes-layout">
        {/* Left Column: Add / Edit Study Note Form */}
        <section className="card" aria-labelledby="note-form-title">
          <h2 id="note-form-title">{editingId ? 'Edit Study Note' : 'New Study Note'}</h2>

          <form onSubmit={handleSubmit} className="form-grid" noValidate>
            <div className="field">
              <label htmlFor="title">Note Title</label>
              <input
                id="title"
                name="title"
                type="text"
                placeholder="e.g. React useEffect cleanup"
                value={form.title}
                onChange={handleChange}
                required
              />
              {fieldErrors.title && <span className="field-error">{fieldErrors.title}</span>}
            </div>

            <div className="field">
              <label htmlFor="moduleSlug">Course Module</label>
              <select
                id="moduleSlug"
                name="moduleSlug"
                value={form.moduleSlug}
                onChange={handleChange}
              >
                {MODULE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="content">Key Takeaway</label>
              <textarea
                id="content"
                name="content"
                rows={4}
                placeholder="Write a concise reminder in your own words..."
                value={form.content}
                onChange={handleChange}
                required
              />
              {fieldErrors.content && <span className="field-error">{fieldErrors.content}</span>}
            </div>

            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving...' : editingId ? 'Update Note' : 'Save Note'}
              </button>
              {editingId && (
                <button type="button" className="btn btn-outline" onClick={cancelEditing}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Right Column: Student's Notes List */}
        <section className="section-stack" aria-labelledby="saved-notes-heading">
          <h2 id="saved-notes-heading" style={{ margin: 0, fontSize: '1.25rem' }}>
            Saved Notes
          </h2>
          {loading && <p className="muted">Loading your study notes...</p>}

          {!loading && visibleNotes.length === 0 && (
            <div className="card">
              <p className="muted">
                No study notes yet in this filter. Use the form to save your first takeaway!
              </p>
            </div>
          )}

          {!loading &&
            visibleNotes.map((note) => (
              <article
                key={note.id}
                className={`card note-card module-theme ${note.mastered ? 'note-item-done' : ''}`}
                data-module={note.moduleSlug}
              >
                <div className="card-top">
                  <span className="badge">{note.moduleSlug.toUpperCase()}</span>
                  {note.mastered && <span className="badge badge-success">Mastered</span>}
                </div>

                <h3>{note.title}</h3>
                <p className="muted">{note.content}</p>

                <div className="card-footer">
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => handleToggleMastered(note)}
                  >
                    {note.mastered ? 'Mark Unread' : 'Mark Mastered'}
                  </button>

                  <div style={{ display: 'flex', gap: '0.45rem' }}>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => startEditing(note)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(note.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
        </section>
      </div>
    </div>
  );
}
