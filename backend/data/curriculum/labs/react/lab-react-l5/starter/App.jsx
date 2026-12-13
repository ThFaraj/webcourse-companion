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
  // TODO 1: Lift activeFaq (0 or 1) and query ('') state here
  const [courses, setCourses] = useState([
    { id: 1, title: 'Web App Dev', credits: 3, enrolled: true },
    { id: 2, title: 'SWE 401 Software Design', credits: 3, enrolled: false },
    { id: 3, title: 'CS 340 Artificial Intelligence', credits: 3, enrolled: false },
    { id: 4, title: 'SWE 499 Capstone Prep', credits: 2, enrolled: false },
  ]);
  const [limitMsg, setLimitMsg] = useState('');

  // TODO 2: Derive enrolledCredits and filteredCourses

  // TODO 3: Implement handleEnrol(id) enforcing MAX_CREDITS = 9 immutably
  const handleEnrol = (id) => {};

  // TODO 4: Implement handleDrop(id) and handleDropAll() immutably
  const handleDrop = (id) => {};
  const handleDropAll = () => {};

  return (
    <div>
      {/* Render lifted FAQ Panels, credit counter, limit warning, SearchBar, Drop All, and CourseRow table */}
    </div>
  );
}
