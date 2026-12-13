// pages/CoursesPage.jsx
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

const EMPTY = { title: '', dept: '', credits: 3 };

export default function CoursesPage() {
  const { authFetch } = useAuth();
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');

  // Load courses on mount
  useEffect(() => {
    const load = async () => {
      const res = await authFetch('/api/courses');
      if (res) setCourses(await res.json());
    };
    load();
  }, []);

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  // Create a course
  const handleAdd = async (e) => {
    e.preventDefault();
    setError('');
    const res = await authFetch('/api/courses', {
      method: 'POST',
      body: JSON.stringify(form),
    });
    if (!res) return; // 401 handled globally
    const data = await res.json();
    if (res.ok) {
      setCourses((prev) => [...prev, data]); // immutable add
      setForm(EMPTY); // reset the form
    } else {
      setError(data.error);
    }
  };

  return (
    <section className="card">
      <h2>My courses ({courses.length})</h2>
      <ul>
        {courses.map((c) => (
          <li key={c._id}>
            {c.dept} — {c.title} ({c.credits} cr)
          </li>
        ))}
      </ul>
      <form onSubmit={handleAdd} className="inline">
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
        <input name="dept" placeholder="Dept (e.g. SWE)" value={form.dept} onChange={handleChange} />
        <input name="credits" type="number" min="1" max="6" value={form.credits} onChange={handleChange} />
        <button type="submit">Add course</button>
      </form>
      {error && <p className="error">{error}</p>}
    </section>
  );
}
