// App.jsx — routes and layout (done for you). Your work is in utils/, context/, pages/ and components/.
import { expireAllTokens } from './dev/mockServer'; // a pretend Express API at http://localhost:3000
import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import CoursesPage from './pages/CoursesPage';
import './App.css';

function Navbar() {
  const { user, logout } = useAuth();
  return (
    <nav className="navbar">
      <strong>Campus Course Hub</strong>
      {user && (
        <>
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/courses">Courses</NavLink>
          <span className="spacer" />
          <span>Hi, {user.name}</span>
          <button onClick={expireAllTokens} title="Makes the server reject your token (like a JWT that expired)">
            Expire my token
          </button>
          <button onClick={logout}>Log out</button>
        </>
      )}
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      {/* AuthProvider uses useNavigate(), so it must be INSIDE the router */}
      <AuthProvider>
        <Navbar />
        <main className="page">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
            <Route path="/courses" element={<PrivateRoute><CoursesPage /></PrivateRoute>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </AuthProvider>
    </BrowserRouter>
  );
}
