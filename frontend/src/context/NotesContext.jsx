// src/context/NotesContext.jsx — The student's notes, shared by every "Add note" button in a module.
// They are loaded once when a module opens, so a page with 20 questions makes one request, not 20.
// A note written on a page keeps a `source`: which page, which part of it, and a readable label.

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { apiRequest } from '../api';
import { useAuth } from './AuthContext';

const NotesContext = createContext(null);

export function NotesProvider({ moduleSlug, children }) {
  const { isAuthenticated, isAdmin, user } = useAuth();
  const canSave = isAuthenticated && !isAdmin; // admin accounts have no private study data
  const userKey = canSave ? user?.id || user?.email || 'student' : null;
  const [notes, setNotes] = useState([]);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    setNotes([]);
    setLoadError('');
    if (!userKey) return undefined;
    let cancelled = false;
    apiRequest('/notes')
      .then((data) => {
        // Keep anything saved while the list was still loading
        if (!cancelled) setNotes((prev) => [...prev.filter((n) => !data.some((d) => d.id === n.id)), ...data]);
      })
      .catch((err) => {
        if (!cancelled) setLoadError(err.message);
      });
    return () => {
      cancelled = true;
    };
  }, [userKey]);

  const addNote = useCallback(
    async ({ title, content, source }) => {
      const created = await apiRequest('/notes', {
        method: 'POST',
        body: { title, content, moduleSlug, source },
      });
      setNotes((prev) => [created, ...prev.filter((n) => n.id !== created.id)]);
    },
    [moduleSlug]
  );

  const updateNote = useCallback(async (id, changes) => {
    const updated = await apiRequest(`/notes/${id}`, { method: 'PUT', body: changes });
    setNotes((prev) => prev.map((n) => (n.id === id ? updated : n)));
  }, []);

  const removeNote = useCallback(async (id) => {
    await apiRequest(`/notes/${id}`, { method: 'DELETE' });
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const value = useMemo(
    () => ({ notes, loadError, isAuthenticated, isAdmin, addNote, updateNote, removeNote }),
    [notes, loadError, isAuthenticated, isAdmin, addNote, updateNote, removeNote]
  );
  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>;
}

export const useNotes = () => useContext(NotesContext);
