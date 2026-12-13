// context/AuthContext.jsx — the logged-in user, their token, and authFetch for the whole app.
import { createContext, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createAuthFetch } from '../utils/authFetch';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Lazy initial state: read localStorage once, so a refresh keeps you logged in
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'));
  const navigate = useNavigate();

  const login = (tok, u) => {
    setToken(tok);
    setUser(u);
    localStorage.setItem('token', tok);
    localStorage.setItem('user', JSON.stringify(u));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  // Built from the CURRENT token, logout and navigate — rebuilt on every render
  const authFetch = createAuthFetch(token, logout, navigate);

  return (
    <AuthContext.Provider value={{ user, token, login, logout, authFetch }}>{children}</AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
