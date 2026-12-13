// src/components/Navbar.jsx — Multi-Service Student Navigation Bar (HTML5 L1, CSS3 L4, React L8 & L9)

import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  const navClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

  return (
    <header className="site-header">
      <div className="container">
        <nav className="navbar" aria-label="Main navigation">
          <Link to="/" className="brand">
            <img className="brand-logo" src="/favicon.svg" alt="" width="30" height="30" />
            <span>WebCourse Companion</span>
          </Link>

          <ul className="nav-links">
            <li>
              <NavLink to="/" end className={navClass}>
                Modules
              </NavLink>
            </li>
            <li>
              <NavLink to="/notes" className={navClass}>
                My Notes
              </NavLink>
            </li>
            <li>
              <NavLink to="/progress" className={navClass}>
                My Progress
              </NavLink>
            </li>
            {isAdmin && (
              <li>
                <NavLink to="/admin" className={navClass}>
                  Admin
                </NavLink>
              </li>
            )}
          </ul>

          <div className="nav-actions">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={toggleTheme}
              aria-label="Toggle light and dark theme"
            >
              {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            </button>

            {isAuthenticated ? (
              <>
                <Link to="/account" className="user-chip user-chip-link" title="Account settings">
                  Hi, {user.name.split(' ')[0]} · Account
                </Link>
                <button type="button" className="btn btn-outline btn-sm" onClick={handleLogout}>
                  Log Out
                </button>
              </>
            ) : (
              <Link to="/login" className="btn btn-primary btn-sm">
                Login
              </Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
