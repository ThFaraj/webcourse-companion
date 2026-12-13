const SAMPLE_STUDENTS = [
  { id: 's1', name: 'Ahmed', gpa: 3.85, dept: 'SWE' },
  { id: 's2', name: 'Saad', gpa: 2.9, dept: 'CS' },
  { id: 's3', name: 'Khalid', gpa: 3.72, dept: 'SWE' },
  { id: 's4', name: 'Nasser', gpa: 3.3, dept: 'IS' },
];

// TODO 1: Render "Welcome back!" or "Please sign in." using ternary (? :)
function LoginStatus({ isLoggedIn }) {
  return <p className="status">{/* TODO */}</p>;
}

// TODO 2: Show red badge ONLY when count > 0 (avoid rendering 0!)
function NotificationBadge({ count }) {
  return (
    <div>
      Notifications{' '}
      {/* TODO: safe && with camelCase inline style */}
    </div>
  );
}

// TODO 3 & 4: Filter by minGpa, handle empty state, map <tr> with key={s.id} + ★ Honor badge
export default function StudentTable({
  students = SAMPLE_STUDENTS,
  minGpa = 3.0,
}) {
  return (
    <div className="dashboard">
      <LoginStatus isLoggedIn={true} />
      <NotificationBadge count={0} />

      <label htmlFor="gpa-filter">Minimum GPA Threshold:</label>
      <input id="gpa-filter" type="number" defaultValue={minGpa} readOnly />

      {/* TODO: Empty state ternary + <table> with filter().map() + summary count */}
    </div>
  );
}
