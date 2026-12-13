// pages/LoginPage.jsx — done for you. Test account: saad@student.example.edu / Saad@2026!
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: 'saad@student.example.edu', password: 'Saad@2026!' });
  const [error, setError] = useState('');

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      // Login has no token yet, so it uses plain fetch (a 401 here means "wrong password", not "expired")
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) return setError(data.error || 'Login failed');
      login(data.token, data.user);
      navigate('/');
    } catch (err) {
      setError(`Could not reach the API: ${err.message}`);
    }
  };

  return (
    <section className="card">
      <h2>Log in</h2>
      <form onSubmit={handleSubmit} className="inline">
        <input name="email" type="email" value={form.email} onChange={handleChange} aria-label="Email" />
        <input name="password" type="password" value={form.password} onChange={handleChange} aria-label="Password" />
        <button type="submit">Log in</button>
      </form>
      {error && <p className="error">{error}</p>}
    </section>
  );
}
