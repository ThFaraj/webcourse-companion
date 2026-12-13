import { useState } from 'react';

// TODO 1: Destructure { name, role = 'Guest' } and render "Hello, {name}! You are a {role}."
function Greeting(props) {
  return <p>TODO</p>;
}

// TODO 2: Generic Card container rendering title + children
function Card({ title, children }) {
  return <div className="card">TODO</div>;
}

// TODO 3: Controlled SearchBar calling onSearch(e.target.value)
function SearchBar({ query, onSearch }) {
  return <input type="text" placeholder="Search students..." />;
}

// TODO 4: StudentItem showing student.name and a "Remove" button calling onRemove(student.id)
function StudentItem({ student, onRemove }) {
  return <li>{student.name}</li>;
}

function LikeButton({ likes, onLike }) {
  return <button onClick={onLike}>Likes: {likes}</button>;
}

// TODO 5: Connect Greeting, Card, LikeButton, SearchBar, and StudentItem list in DirectoryApp
export default function DirectoryApp() {
  const [likes, setLikes] = useState(0);
  const [query, setQuery] = useState('');
  const [students, setStudents] = useState([
    { id: 1, name: 'Ahmed Al-Farsi' },
    { id: 2, name: 'Saad Al-Mansour' },
    { id: 3, name: 'Khalid Al-Qahtani' },
  ]);

  const handleRemove = (id) => {
    // Filter out removed student immutably
  };

  return (
    <div>
      {/* Compose Greeting (with and without role), Card, LikeButton, SearchBar & filtered StudentItems */}
    </div>
  );
}
