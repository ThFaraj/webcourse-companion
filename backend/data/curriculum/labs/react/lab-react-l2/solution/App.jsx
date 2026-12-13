const SAMPLE_STUDENTS = [
  { id: 's1', name: 'Ahmed', gpa: 3.85, dept: 'SWE' },
  { id: 's2', name: 'Saad', gpa: 2.9, dept: 'CS' },
  { id: 's3', name: 'Khalid', gpa: 3.72, dept: 'SWE' },
  { id: 's4', name: 'Nasser', gpa: 3.3, dept: 'IS' },
];

function LoginStatus({ isLoggedIn }) {
  return (
    <p className="status">
      {isLoggedIn ? 'Welcome back!' : 'Please sign in.'}
    </p>
  );
}

function NotificationBadge({ count }) {
  return (
    <div>
      Notifications{' '}
      {count > 0 && (
        <span
          className="badge"
          style={{
            backgroundColor: 'crimson',
            color: 'white',
            padding: '2px 8px',
            borderRadius: '12px',
          }}
        >
          {count}
        </span>
      )}
    </div>
  );
}

export default function StudentTable({
  students = SAMPLE_STUDENTS,
  minGpa = 3.0,
}) {
  const qualified = students.filter((s) => s.gpa >= minGpa);

  return (
    <div className="dashboard">
      <LoginStatus isLoggedIn={true} />
      <NotificationBadge count={0} />

      <label htmlFor="gpa-filter">Minimum GPA Threshold:</label>
      <input id="gpa-filter" type="number" defaultValue={minGpa} readOnly />

      {qualified.length === 0 ? (
        <p className="empty">No matching students found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Dept</th>
              <th>GPA</th>
            </tr>
          </thead>
          <tbody>
            {qualified.map((s) => (
              <tr key={s.id} className={s.gpa >= 3.7 ? 'honor-row' : 'regular-row'}>
                <td>
                  {s.name}
                  {s.gpa >= 3.7 && <span> ★ Honor</span>}
                </td>
                <td>{s.dept}</td>
                <td>{s.gpa}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <p>
        Showing {qualified.length} of {students.length} students.
      </p>
    </div>
  );
}
