// src/App.jsx — Multi-Page Application Routes with Dedicated Lectures & Labs Tabs (<Outlet />)

import { lazy, Suspense, useEffect } from 'react';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import AccountGate from './components/AccountGate';
import ErrorBoundary from './components/ErrorBoundary';
import ReportIssueLink from './components/ReportIssueLink';
import { useAuth } from './context/AuthContext';
import { countVisit } from './lib/monitoring';
import { usePageTitle } from './utils/usePageTitle';

import HomePage from './pages/HomePage';
import ModuleLayout from './pages/ModuleLayout';
import LecturePage from './pages/LecturePage';
import CheatSheetPage from './pages/CheatSheetPage';
import ModuleQuizPage from './pages/ModuleQuizPage';
import RevisionExamsPage from './pages/RevisionExamsPage';
import ExamPage from './pages/ExamPage';
import RevisionExamPage from './pages/RevisionExamPage';
import PastExamPage from './pages/PastExamPage';
import NotesPage from './pages/NotesPage';
import ProgressPage from './pages/ProgressPage';
import AuthPage from './pages/AuthPage';
import AdminPage from './pages/AdminPage';
import PrivacyPage from './pages/PrivacyPage';
import AccountPage from './pages/AccountPage';
import { CONTACT_EMAIL, SHOW_PRIVACY_PAGE } from './config';

// The lab workspace (code editor + runtimes) is big, so it loads only when a lab is opened
const LabsPage = lazy(() => import('./pages/LabsPage'));

function LabsRoute() {
  return (
    <Suspense fallback={<p className="muted">Loading the lab environment…</p>}>
      <LabsPage />
    </Suspense>
  );
}

function NotFoundPage() {
  usePageTitle('Page not found');
  return (
    <section className="card" style={{ textAlign: 'center', padding: '2.5rem' }}>
      <h1>404 — Page Not Found</h1>
      <p className="muted">The study page you requested does not exist.</p>
      <div>
        <Link to="/" className="btn btn-primary">
          Back to Modules
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  // Labs need the whole screen width for the story / code / preview panes
  const { pathname } = useLocation();
  const isLabPage = /^\/modules\/[^/]+\/labs(\/|$)/.test(pathname);
  const { gate, isAdmin } = useAuth();
  // A signed-in student must finish the email / encryption steps first (the privacy page stays open)
  const showGate = Boolean(gate) && !(SHOW_PRIVACY_PAGE && pathname === '/privacy');

  // Anonymous visit counts (no ids, no cookies) — admins' own visits are not counted
  useEffect(() => {
    if (!isAdmin) countVisit(pathname);
  }, [pathname, isAdmin]);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="main-content">
        <div className={isLabPage ? 'container container-wide' : 'container'}>
          <ErrorBoundary resetKey={pathname}>
            {showGate ? (
              <AccountGate />
            ) : (
              <Routes>
                <Route path="/" element={<HomePage />} />

                {/* Multi-page Module Hub: Lectures | Labs | Help Sheet | Module Questions */}
                <Route path="/modules/:slug" element={<ModuleLayout />}>
                  <Route index element={<LecturePage />} />
                  <Route path="lectures/:lectureId" element={<LecturePage />} />
                  <Route path="labs" element={<LabsRoute />} />
                  <Route path="labs/:labId" element={<LabsRoute />} />
                  <Route path="cheatsheet" element={<CheatSheetPage />} />
                  <Route path="quiz" element={<ModuleQuizPage />} />
                </Route>

                {/* Exams Module: Module-by-Module Revision Exam (80) + Final Exam (80) */}
                <Route path="/revision" element={<RevisionExamsPage />} />
                <Route path="/revision/exam" element={<RevisionExamPage />} />
                {/* The Midterm was merged into the Revision Exam; old links land there */}
                <Route path="/revision/midterm" element={<Navigate to="/revision/exam" replace />} />
                <Route path="/revision/final" element={<ExamPage key="final" examType="final" />} />
                <Route path="/revision/past/:examId" element={<PastExamPage />} />
                <Route path="/final-exam" element={<Navigate to="/revision/final" replace />} />

                {/* Student Auth & Protected Student Services */}
                <Route path="/login" element={<AuthPage />} />
                <Route
                  path="/notes"
                  element={
                    <ProtectedRoute>
                      <NotesPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/progress"
                  element={
                    <ProtectedRoute>
                      <ProgressPage />
                    </ProtectedRoute>
                  }
                />

                {/* Admin-only question management */}
                <Route
                  path="/admin"
                  element={
                    <AdminRoute>
                      <AdminPage />
                    </AdminRoute>
                  }
                />

                <Route
                  path="/account"
                  element={
                    <ProtectedRoute>
                      <AccountPage />
                    </ProtectedRoute>
                  }
                />

                {SHOW_PRIVACY_PAGE && <Route path="/privacy" element={<PrivacyPage />} />}

                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            )}
          </ErrorBoundary>
        </div>
      </main>

      <footer className="site-footer">
        <div className="container">
          WebCourse Companion · Web Applications Development
          <div className="footer-contact">
            Questions or feedback? <a href={`mailto:${CONTACT_EMAIL}`} title="Opens your email app">Contact me</a>
            {SHOW_PRIVACY_PAGE && (
              <>
                {' · '}
                <Link to="/privacy">Privacy Policy</Link>
              </>
            )}
          </div>
          <ReportIssueLink look="footer" path={pathname} />
        </div>
      </footer>
    </div>
  );
}
