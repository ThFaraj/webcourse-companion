import { createContext, useContext, useState } from 'react';

// TODO 1: Create ThemeContext(null), ThemeProvider ({ theme, toggleTheme }), and useTheme() with error guard
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  return children;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  return ctx;
}

// TODO 2: Create AuthContext(null), AuthProvider ({ user, login, logout, isAuthenticated }), and useAuth() with error guard
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  return children;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  return ctx;
}

// TODO 3: Compose AuthProvider and ThemeProvider inside AppProviders
function AppProviders({ children }) {
  return <>{children}</>;
}

// TODO 4: Implement PrivateRoute({ children }) using useAuth()
function PrivateRoute({ children }) {
  return children;
}

// TODO 5: Consume BOTH useAuth() and useTheme() in Navbar and Dashboard (zero props!)
function Navbar() {
  return <nav>Navbar</nav>;
}

function Dashboard() {
  return <main>Dashboard</main>;
}

// LoginPanel is finished — it starts working as soon as useAuth() returns the auth value (TODO 2 & 3)
function LoginPanel() {
  const auth = useAuth();
  if (!auth) return <p style={{ color: '#b45309' }}>LoginPanel is waiting for the AuthProvider (TODO 2 &amp; 3).</p>;
  const { isAuthenticated, login } = auth;
  if (isAuthenticated) return null;
  return (
    <button onClick={() => login({ name: 'Ahmed Al-Farsi', dept: 'SWE', role: 'student' })}>
      Log In as Ahmed (SWE)
    </button>
  );
}

export default function ContextPortalApp() {
  return (
    <AppProviders>
      <Navbar />
      <PrivateRoute>
        <Dashboard />
      </PrivateRoute>
      <LoginPanel />
    </AppProviders>
  );
}
