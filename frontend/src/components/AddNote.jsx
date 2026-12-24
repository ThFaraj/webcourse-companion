// src/components/AddNote.jsx — "Add note" button and text field for one part of a page: a slide
// section, a quiz question or a lab. Notes already written there are listed right under it, and
// every note also appears in My Notes with a link back to this spot.
// `hanging` (slide sections) shows the button as a notepad hung on the left edge of the card,
// with a "Report an issue" email button under it.
// (It is a <div>, not a <form>, because it also sits inside quiz forms and forms can't be nested.)

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNotes } from '../context/NotesContext';
import NotepadIcon from './NotepadIcon';
import ReportIssueLink from './ReportIssueLink';

const plain = (text) => String(text).replace(/[`*]/g, '').trim();

export default function AddNote({ path, anchor, kind, title, label, hanging = false }) {
  const store = useNotes();
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  // Outside a module (no provider), or for admin accounts, there is nowhere to save a note
  if (!store || store.isAdmin) return null;

  const here = store.notes.filter((n) => n.source?.path === path && n.source?.anchor === anchor);
  const fieldId = `note-${anchor}`;

  function close() {
    setOpen(false);
    setEditingId(null);
    setText('');
    setError('');
  }

  async function run(action) {
    setBusy(true);
    setError('');
    try {
      await action();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function save() {
    const content = text.trim();
    if (!content) {
      setError('Write something first.');
      return;
    }
    const saved = await run(() =>
      editingId
        ? store.updateNote(editingId, { content })
        : store.addNote({
            title: plain(title).slice(0, 200),
            content,
            source: { path, anchor, kind, label: plain(label).slice(0, 300) },
          })
    );
    if (saved) close();
  }

  return (
    <div className={`add-note${hanging ? ' add-note-hanging' : ''}`}>
      {hanging && (
        <div className="note-hang">
          <div className="note-hang-tools">
            <button
              type="button"
              className="note-hang-btn"
              aria-label={`Add note: ${plain(title)}`}
              data-tip="Add a note"
              data-caption="Note"
              onClick={() => (open ? document.getElementById(fieldId)?.focus() : setOpen(true))}
            >
              <NotepadIcon cord />
              {here.length > 0 && (
                <span className="note-hang-count" aria-hidden="true">
                  {here.length}
                </span>
              )}
            </button>
            <ReportIssueLink path={path} anchor={anchor} title={plain(title)} label={plain(label)} />
          </div>
        </div>
      )}

      {here.length > 0 && (
        <ul className="add-note-list" aria-label="Your notes here">
          {here
            .filter((n) => n.id !== editingId)
            .map((n) => (
              <li key={n.id}>
                <p>{n.content}</p>
                <div className="add-note-actions">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => {
                      setEditingId(n.id);
                      setText(n.content);
                      setError('');
                      setOpen(true);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    aria-pressed={Boolean(n.review)}
                    onClick={() => run(() => store.updateNote(n.id, { review: !n.review }))}
                  >
                    {n.review ? '★ Review before exam' : '☆ Review before exam'}
                  </button>
                  <button type="button" disabled={busy} onClick={() => run(() => store.removeNote(n.id))}>
                    Delete
                  </button>
                </div>
              </li>
            ))}
        </ul>
      )}

      {!open && !hanging && (
        <button type="button" className="add-note-btn" aria-label={`Add note: ${plain(title)}`} onClick={() => setOpen(true)}>
          <NotepadIcon /> Add note
        </button>
      )}

      {open && !store.isAuthenticated && (
        <p className="add-note-login">
          <Link to="/login" state={{ from: { pathname: path, hash: `#${anchor}` } }}>
            Log in
          </Link>{' '}
          to save notes to your account.{' '}
          <button type="button" className="add-note-btn" onClick={close}>
            Close
          </button>
        </p>
      )}

      {open && store.isAuthenticated && (
        <div className="add-note-panel" role="group" aria-label="Write a note">
          <label htmlFor={fieldId}>{editingId ? 'Edit your note' : 'Your note'}</label>
          <textarea
            id={fieldId}
            rows={3}
            maxLength={10000}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write it in your own words..."
            autoFocus
          />
          <div className="add-note-actions">
            <button type="button" className="btn btn-primary btn-sm" onClick={save} disabled={busy}>
              {busy ? 'Saving...' : 'Save note'}
            </button>
            <button type="button" className="btn btn-outline btn-sm" onClick={close} disabled={busy}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {(error || (open && store.loadError)) && (
        <p className="add-note-error" role="alert">
          {error || store.loadError}
        </p>
      )}
    </div>
  );
}
