import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  Outlet,
  Navigate,
  useParams,
  useNavigate,
  useLocation,
} from 'react-router-dom';
import { useState } from 'react';
import { useAuth, AuthProvider } from './context/AuthContext';

const COURSES = [
  { id: 101, dept: 'WEB', title: 'WEB 101 — Web Application Development' },
  { id: 312, dept: 'SWE', title: 'SWE 312 — Software Requirements' },
  { id: 340, dept: 'CS', title: 'CS 340 — Artificial Intelligence' },
];

// TODO 1: Render persistent <nav> with NavLink ({ isActive }) + <Outlet /> inside <main>
function Layout() {
  return (
    <div>
      <nav>{/* NavLinks for /, /courses, /dashboard */}</nav>
      <main>{/* Render nested child route here! */}</main>
    </div>
  );
}

// TODO 2: Filter COURSES with a controlled <select> (useState) and render <Link to={`/courses/${c.id}`}>
function CoursesPage() {
  return <div>Courses Catalog</div>;
}

// TODO 3: Read :id via useParams(), lookup Number(id) in COURSES, and add navigate(-1) Back button
function CourseDetail() {
  return <div>Course Detail</div>;
}

// TODO 4: Redirect unauthenticated visitors to /login with state={{ from: location }} and replace
function ProtectedRoute({ children }) {
  return children;
}

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSignIn = (e) => {
    e.preventDefault();
    login({ name: 'Ahmed Al-Farsi' });
    const dest = location.state?.from?.pathname || '/dashboard';
    navigate(dest, { replace: true });
  };

  return (
    <form onSubmit={handleSignIn}>
      <h2>Sign In</h2>
      <button type="submit">Log In & Continue</button>
    </form>
  );
}

function Home() { return <h1>Welcome to Campus Course Portal</h1>; }
function Dashboard() { return <h1>Protected Student Dashboard</h1>; }
function NotFound() { return <h1>404 — Page Not Found</h1>; }

// TODO 5: Configure <Routes> with nested Layout routes, ProtectedRoute /dashboard, /login, and * 404
export default function CourseRouterApp() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* TODO: nest Home, courses and courses/:id inside a Layout route, add the protected /dashboard, /login and the * 404 route */}
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
