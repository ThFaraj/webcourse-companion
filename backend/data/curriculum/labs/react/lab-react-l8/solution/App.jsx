import { createContext, useContext, useState } from 'react';

// 1. ThemeContext + ThemeProvider + useTheme()
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

// 2. AuthContext + AuthProvider + useAuth()
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);
  const isAuthenticated = user !== null;

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// 3. AppProviders Composition Wrapper
function AppProviders({ children }) {
  return (
    <AuthProvider>
      <ThemeProvider>{children}</ThemeProvider>
    </AuthProvider>
  );
}

// 4. PrivateRoute Gatekeeper
function PrivateRoute({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return (
      <section style={{ padding: '16px', border: '1px dashed #dc2626', margin: '12px 0' }}>
        <h2>Access Denied</h2>
        <p>Please log in below to view the protected Dashboard.</p>
      </section>
    );
  }
  return children;
}

// 5. Multi-Context Consumers (Zero Prop Drilling!)
function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <nav
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        padding: '12px 16px',
        background: theme === 'light' ? '#f1f5f9' : '#0f172a',
        color: theme === 'light' ? '#0f172a' : '#f8fafc',
      }}
    >
      <strong>Context Portal</strong>
      <div>
        <button onClick={toggleTheme} style={{ marginRight: '8px' }}>
          Switch to {theme === 'light' ? 'Dark' : 'Light'}
        </button>
        {isAuthenticated ? (
          <>
            <span>Hi, {user.name}! </span>
            <button onClick={logout}>Log Out</button>
          </>
        ) : (
          <span>Not logged in</span>
        )}
      </div>
    </nav>
  );
}

function Dashboard() {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <main
      style={{
        padding: '20px',
        background: theme === 'light' ? '#ffffff' : '#1e293b',
        color: theme === 'light' ? '#0f172a' : '#e2e8f0',
      }}
    >
      <h1>Welcome to Dashboard, {user.name}!</h1>
      <p>
        Department: <strong>{user.dept}</strong> | Role: <strong>{user.role}</strong> | Active Theme:{' '}
        <strong>{theme}</strong>
      </p>
      <button onClick={toggleTheme}>
        Toggle Theme from Deep Dashboard ({theme})
      </button>
    </main>
  );
}

function LoginPanel() {
  const { isAuthenticated, login } = useAuth();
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
