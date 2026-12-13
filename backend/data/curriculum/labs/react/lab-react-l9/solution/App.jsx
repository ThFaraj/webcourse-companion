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

const navStyle = ({ isActive }) => ({
  color: isActive ? '#0891b2' : '#334155',
  fontWeight: isActive ? 'bold' : 'normal',
  textDecoration: isActive ? 'none' : 'underline',
  marginRight: '14px',
});

// 1. Persistent Layout with NavLink active styling + <Outlet />
function Layout() {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <div>
      <nav style={{ padding: '12px', borderBottom: '1px solid #cbd5e1' }}>
        <NavLink to="/" end style={navStyle}>Home</NavLink>
        <NavLink to="/courses" style={navStyle}>Courses</NavLink>
        <NavLink to="/dashboard" style={navStyle}>Dashboard</NavLink>
        {isAuthenticated ? (
          <>
            <span>Hi, {user.name}! </span>
            <button onClick={logout}>Log Out</button>
          </>
        ) : (
          <NavLink to="/login" style={navStyle}>Log In</NavLink>
        )}
      </nav>

      <main style={{ padding: '20px' }}>
        <Outlet />
      </main>

      <footer style={{ padding: '12px', borderTop: '1px solid #e2e8f0' }}>
        Dept. of Software Engineering
      </footer>
    </div>
  );
}

// 2. Courses Catalog with a controlled <select> (useState) + <Link>
function CoursesPage() {
  const [dept, setDept] = useState('ALL');

  const visibleCourses = COURSES.filter(
    (c) => dept === 'ALL' || c.dept === dept
  );

  return (
    <section>
      <h2>Courses Catalog</h2>
      <label>
        Filter by Dept:{' '}
        <select
          value={dept}
          onChange={(e) => setDept(e.target.value)}
        >
          <option value="ALL">All</option>
          <option value="SWE">SWE</option>
          <option value="CS">CS</option>
        </select>
      </label>

      <ul>
        {visibleCourses.map((c) => (
          <li key={c.id}>
            <Link to={`/courses/${c.id}`}>{c.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

// 3. Dynamic CourseDetail reading :id (string -> Number) + navigate(-1)
function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = COURSES.find((c) => c.id === Number(id));

  if (!course) {
    return (
      <div>
        <h2>Course #{id} Not Found</h2>
        <Link to="/courses">Back to Courses</Link>
      </div>
    );
  }

  return (
    <article>
      <h2>{course.title}</h2>
      <p>Department: {course.dept} | Course Code: {course.id}</p>
      <button onClick={() => navigate(-1)}>← Back</button>
    </article>
  );
}

// 4. ProtectedRoute saving attempted location + replace history
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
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

// 5. Complete Route Map (Nested Layout + ProtectedRoute + Wildcard 404)
export default function CourseRouterApp() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="courses" element={<CoursesPage />} />
            <Route path="courses/:id" element={<CourseDetail />} />
            <Route
              path="dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
          </Route>
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
