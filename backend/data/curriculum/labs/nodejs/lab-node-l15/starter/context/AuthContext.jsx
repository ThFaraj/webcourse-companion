// context/AuthContext.jsx — the logged-in user, their token, and authFetch for the whole app.
import { createContext, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createAuthFetch } from '../utils/authFetch';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // TODO 4: start from what is saved in localStorage, so a page refresh keeps you logged in:
  //         useState(() => localStorage.getItem('token'))   and   JSON.parse(localStorage.getItem('user') || 'null')
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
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

  // TODO 5: create authFetch with createAuthFetch(token, logout, navigate)
  //         and add it to the value below so every page can use it.
  return <AuthContext.Provider value={{ user, token, login, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
