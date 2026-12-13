import { useState } from 'react';

function Greeting({ name, role = 'Guest' }) {
  return (
    <p>
      Hello, {name}! You are a {role}.
    </p>
  );
}

function Card({ title, children }) {
  return (
    <section className="card" style={{ border: '1px solid #cbd5e1', padding: '14px', borderRadius: '8px', marginBottom: '12px' }}>
      <h3>{title}</h3>
      <div>{children}</div>
    </section>
  );
}

function SearchBar({ query, onSearch }) {
  return (
    <input
      type="text"
      value={query}
      onChange={(e) => onSearch(e.target.value)}
      placeholder="Search students..."
    />
  );
}

function StudentItem({ student, onRemove }) {
  return (
    <li>
      {student.name}{' '}
      <button onClick={() => onRemove(student.id)}>Remove</button>
    </li>
  );
}

function LikeButton({ likes, onLike }) {
  return <button onClick={onLike}>Likes: {likes}</button>;
}

export default function DirectoryApp() {
  const [likes, setLikes] = useState(0);
  const [query, setQuery] = useState('');
  const [students, setStudents] = useState([
    { id: 1, name: 'Ahmed Al-Farsi' },
    { id: 2, name: 'Saad Al-Mansour' },
    { id: 3, name: 'Khalid Al-Qahtani' },
  ]);

  const handleRemove = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  const visibleStudents = students.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <Card title="Welcome Banner">
        <Greeting name="Ahmed" role="Student" />
        <Greeting name="Visitor" />
        <LikeButton likes={likes} onLike={() => setLikes((prev) => prev + 1)} />
      </Card>

      <Card title="Student Directory">
        <SearchBar query={query} onSearch={setQuery} />
        <p>Live search query: {query || '(all)'}</p>
        <ul>
          {visibleStudents.map((s) => (
            <StudentItem key={s.id} student={s} onRemove={handleRemove} />
          ))}
        </ul>
      </Card>
    </div>
  );
}
