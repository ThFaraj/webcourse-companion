import { useState, useEffect } from 'react';

const API_BASE = 'https://jsonplaceholder.typicode.com';

function SessionCountdown() {
  const [seconds, setSeconds] = useState(60);

  // TODO 1: Start a 1s setInterval on mount and return () => clearInterval(id) cleanup
  useEffect(() => {}, []);

  return <span>Session refresh in: {seconds}s</span>;
}

function UserDetailCard({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // TODO 2 & 3: Re-fetch /users/${userId} whenever userId changes, check res.ok,
  //             pass AbortController signal, ignore AbortError, and return () => controller.abort()
  useEffect(() => {}, [userId]);

  if (loading) return <p>Loading user #{userId}...</p>;
  if (error) return <p style={{ color: 'crimson' }}>Error: {error}</p>;
  return (
    <div style={{ border: '1px solid #cbd5e1', padding: '12px', borderRadius: '8px' }}>
      <h3>{user?.name}</h3>
      <p>Email: {user?.email} | City: {user?.address?.city}</p>
    </div>
  );
}

export default function ApiDashboard() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedUserId, setSelectedUserId] = useState(1);
  const [showTimer, setShowTimer] = useState(true);

  // TODO 4 & 5: Fetch /users and /posts?_limit=5 in parallel with Promise.all on mount
  useEffect(() => {}, []);

  if (loading) return <p>Loading dashboard datasets in parallel...</p>;
  if (error) return <p style={{ color: 'crimson' }}>Dashboard Error: {error}</p>;

  return (
    <div>
      <h2>Live API Dashboard</h2>
      {/* Render timer toggle, user switcher buttons (1, 2, 3), UserDetailCard, and parallel lists */}
    </div>
  );
}
