// pages/Dashboard.jsx
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import StudyHoursChart from '../components/StudyHoursChart';

export default function Dashboard() {
  const { user, authFetch } = useAuth();
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    const load = async () => {
      const res = await authFetch('/api/courses');
      if (!res) return; // 401 → authFetch already logged out and redirected
      const courses = await res.json();
      setSummary({
        totalCourses: courses.length,
        totalCredits: courses.reduce((sum, c) => sum + c.credits, 0),
      });
    };
    load();
  }, []);

  return (
    <div>
      <section className="card">
        <h1>Welcome, {user?.name}</h1>
        {summary ? (
          <p>
            Enrolled in <strong>{summary.totalCourses}</strong> courses · <strong>{summary.totalCredits}</strong> credits
          </p>
        ) : (
          <p>Loading your summary…</p>
        )}
      </section>
      <section className="card">
        <StudyHoursChart />
      </section>
    </div>
  );
}
