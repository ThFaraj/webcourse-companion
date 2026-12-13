import { useState, useEffect } from 'react';

const API_BASE = 'https://jsonplaceholder.typicode.com';

function SessionCountdown() {
  const [seconds, setSeconds] = useState(60);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return <span>Session refresh in: {seconds}s</span>;
}

function UserDetailCard({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    const loadUser = async () => {
      try {
        const res = await fetch(`${API_BASE}/users/${userId}`, {
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error(`User #${userId} not found (HTTP ${res.status})`);
        }
        const data = await res.json();
        setUser(data);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadUser();
    return () => controller.abort();
  }, [userId]);

  if (loading) return <p>Loading user #{userId}...</p>;
  if (error) return <p style={{ color: 'crimson' }}>Error: {error}</p>;

  return (
    <div style={{ border: '1px solid #cbd5e1', padding: '12px', borderRadius: '8px' }}>
      <h3>{user.name} (@{user.username})</h3>
      <p>Email: {user.email} | City: {user.address?.city}</p>
      <p>Company: {user.company?.name}</p>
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

  useEffect(() => {
    const controller = new AbortController();

    const loadDashboard = async () => {
      try {
        const [usersRes, postsRes] = await Promise.all([
          fetch(`${API_BASE}/users`, { signal: controller.signal }),
          fetch(`${API_BASE}/posts?_limit=5`, { signal: controller.signal }),
        ]);

        if (!usersRes.ok || !postsRes.ok) {
          throw new Error('Failed to load parallel dashboard resources');
        }

        const [usersData, postsData] = await Promise.all([
          usersRes.json(),
          postsRes.json(),
        ]);

        setUsers(usersData);
        setPosts(postsData);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadDashboard();
    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading dashboard datasets in parallel...</p>;
  if (error) return <p style={{ color: 'crimson' }}>Dashboard Error: {error}</p>;

  return (
    <div>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Live API Dashboard</h2>
        <div>
          {showTimer && <SessionCountdown />}{' '}
          <button onClick={() => setShowTimer((prev) => !prev)}>
            {showTimer ? 'Unmount Timer' : 'Mount Timer'}
          </button>
        </div>
      </header>

      <section style={{ marginBottom: '16px' }}>
        <strong>Inspect User (AbortController Protected): </strong>
        {[1, 2, 3].map((id) => (
          <button
            key={id}
            onClick={() => setSelectedUserId(id)}
            style={{ fontWeight: selectedUserId === id ? 'bold' : 'normal', marginRight: '6px' }}
          >
            User {id}
          </button>
        ))}
        <UserDetailCard userId={selectedUserId} />
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <section>
          <h3>Users ({users.length})</h3>
          <ul>
            {users.slice(0, 5).map((u) => (
              <li key={u.id}>{u.name}</li>
            ))}
          </ul>
        </section>

        <section>
          <h3>Recent Posts ({posts.length})</h3>
          <ul>
            {posts.map((p) => (
              <li key={p.id}>{p.title}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
