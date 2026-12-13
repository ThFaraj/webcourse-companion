// pages/Dashboard.jsx
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import StudyHoursChart from '../components/StudyHoursChart';

export default function Dashboard() {
  const { user, authFetch } = useAuth();
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    // TODO 7: load '/api/courses' with authFetch inside an async function, then
    //   setSummary({ totalCourses: courses.length, totalCredits: <sum of credits with reduce> })
    //   Remember: after a 401, authFetch returns nothing — check `if (!res) return;`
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
