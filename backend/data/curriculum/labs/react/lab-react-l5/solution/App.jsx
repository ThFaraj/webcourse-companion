import { useState } from 'react';

const MAX_CREDITS = 9;

function Panel({ title, isOpen, onShow, children }) {
  return (
    <div style={{ border: '1px solid #cbd5e1', padding: '8px', marginBottom: '6px' }}>
      <strong>{title}</strong>{' '}
      {isOpen ? <p>{children}</p> : <button onClick={onShow}>Show</button>}
    </div>
  );
}

function SearchBar({ query, onSearch }) {
  return (
    <input
      placeholder="Filter courses by title..."
      value={query}
      onChange={(e) => onSearch(e.target.value)}
    />
  );
}

function CourseRow({ course, onEnrol, onDrop }) {
  return (
    <tr>
      <td>{course.title}</td>
      <td>{course.credits} cr</td>
      <td>{course.enrolled ? 'Enrolled' : 'Available'}</td>
      <td>
        {course.enrolled ? (
          <button onClick={() => onDrop(course.id)}>Drop</button>
        ) : (
          <button onClick={() => onEnrol(course.id)}>Enrol</button>
        )}
      </td>
    </tr>
  );
}

export default function CourseRegistrationPortal() {
  const [activeFaq, setActiveFaq] = useState(0);
  const [query, setQuery] = useState('');
  const [limitMsg, setLimitMsg] = useState('');
  const [courses, setCourses] = useState([
    { id: 1, title: 'Web App Dev', credits: 3, enrolled: true },
    { id: 2, title: 'SWE 401 Software Design', credits: 3, enrolled: false },
    { id: 3, title: 'CS 340 Artificial Intelligence', credits: 3, enrolled: false },
    { id: 4, title: 'SWE 499 Capstone Prep', credits: 2, enrolled: false },
  ]);

  // Derived state — single source of truth!
  const enrolledCredits = courses
    .filter((c) => c.enrolled)
    .reduce((sum, c) => sum + c.credits, 0);

  const filteredCourses = courses.filter((c) =>
    c.title.toLowerCase().includes(query.toLowerCase())
  );

  const handleEnrol = (id) => {
    const target = courses.find((c) => c.id === id);
    if (!target || target.enrolled) return;

    if (enrolledCredits + target.credits > MAX_CREDITS) {
      setLimitMsg(
        `Credit limit reached! Cannot exceed ${MAX_CREDITS} credits (currently ${enrolledCredits} cr).`
      );
      return;
    }

    setLimitMsg('');
    setCourses(
      courses.map((c) => (c.id === id ? { ...c, enrolled: true } : c))
    );
  };

  const handleDrop = (id) => {
    setLimitMsg('');
    setCourses(
      courses.map((c) => (c.id === id ? { ...c, enrolled: false } : c))
    );
  };

  const handleDropAll = () => {
    setLimitMsg('');
    setCourses(courses.map((c) => ({ ...c, enrolled: false })));
  };

  return (
    <div>
      <h2>
        Course Registration — {enrolledCredits} / {MAX_CREDITS} credits enrolled
      </h2>

      {limitMsg && (
        <p style={{ color: 'crimson', fontWeight: 'bold' }}>{limitMsg}</p>
      )}

      <div style={{ marginBottom: '12px' }}>
        <SearchBar query={query} onSearch={setQuery} />{' '}
        <button onClick={handleDropAll} disabled={enrolledCredits === 0}>
          Drop All
        </button>
      </div>

      <table>
        <tbody>
          {filteredCourses.map((c) => (
            <CourseRow
              key={c.id}
              course={c}
              onEnrol={handleEnrol}
              onDrop={handleDrop}
            />
          ))}
        </tbody>
      </table>

      <section style={{ marginTop: '16px' }}>
        <h3>Advising Rules (Lifted Accordion)</h3>
        <Panel
          title="Maximum Credit Load"
          isOpen={activeFaq === 0}
          onShow={() => setActiveFaq(0)}
        >
          Summer term registration is capped at {MAX_CREDITS} credit hours.
        </Panel>
        <Panel
          title="Add / Drop Deadline"
          isOpen={activeFaq === 1}
          onShow={() => setActiveFaq(1)}
        >
          Students may drop courses without penalty during Week 1.
        </Panel>
      </section>
    </div>
  );
}
