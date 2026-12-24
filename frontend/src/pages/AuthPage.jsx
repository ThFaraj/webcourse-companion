// src/pages/AuthPage.jsx — Login Page with Two Distinct Logins: Student & Admin (HTML5 L3, React L6, L8 & L9)
// - Student tab: sign in, register, continue with Google, or reset a forgotten password (Firebase Authentication)
// - Admin tab:   admin-only sign in (accounts with role "admin" in Firestore), leading to the Admin dashboard

import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { EncryptionChoiceDialog } from '../components/EncryptionNotices';
import { usePageTitle } from '../utils/usePageTitle';
import { SHOW_PRIVACY_PAGE } from '../config';

const EMPTY_FORM = { name: '', studentId: '', email: '', password: '' };

export default function AuthPage() {
  const { login, adminLogin, register, googleLogin, resetPassword } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const [audience, setAudience] = useState(searchParams.get('as') === 'admin' ? 'admin' : 'student');
  const [mode, setMode] = useState('login'); // student only: 'login' | 'register'
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState(location.state?.notice || '');
  const [askEncryption, setAskEncryption] = useState(false); // the "encrypt my data?" window

  const isAdminTab = audience === 'admin';
  // A message passed by another page (e.g. "your account was deleted")
  useEffect(() => {
    if (location.state?.notice) setNotice(location.state.notice);
  }, [location.state]);
  usePageTitle(isAdminTab ? 'Admin Login' : mode === 'register' ? 'Create Account' : 'Login');
  const fromPath = location.state?.from
    ? `${location.state.from.pathname}${location.state.from.search || ''}${location.state.from.hash || ''}`
    : '';

  function switchAudience(next) {
    setAudience(next);
    setMode('login');
    setForm(EMPTY_FORM);
    setError('');
    setNotice('');
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError('');
  }

  async function handleForgotPassword() {
    setError('');
    setNotice('');
    if (!form.email.trim()) {
      setError('Enter your email above first, then click "Forgot password?".');
      return;
    }
    try {
      await resetPassword(form.email);
      setNotice(`If an account exists for ${form.email.trim()}, a password reset link is on its way. Check your inbox and spam folder.`);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleGoogle() {
    setError('');
    setNotice('');
    try {
      setSubmitting(true);
      const signedIn = await googleLogin({ asAdmin: isAdminTab });
      if (!signedIn) return; // redirecting to Google; the session is restored when the page comes back
      if (isAdminTab) {
        navigate(fromPath.startsWith('/admin') ? fromPath : '/admin', { replace: true });
      } else {
        navigate(fromPath && !fromPath.startsWith('/admin') ? fromPath : '/progress', { replace: true });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    try {
      setSubmitting(true);
      if (isAdminTab) {
        await adminLogin(form.email, form.password);
        navigate(fromPath.startsWith('/admin') ? fromPath : '/admin', { replace: true });
        return;
      }

      if (mode === 'login') {
        await login(form.email, form.password);
      } else {
        if (!form.name.trim()) {
          setError('Please enter your full name.');
          return;
        }
        // Ask about end-to-end encryption in a pop-up window first (it is optional)
        setAskEncryption(true);
        return;
      }
      // Programmatic navigation after successful auth (React Lecture 9: useNavigate)
      navigate(fromPath && !fromPath.startsWith('/admin') ? fromPath : '/notes', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  // The student answered the encryption window: now create the account
  async function finishRegister(encrypt) {
    setError('');
    try {
      setSubmitting(true);
      await register(form, { encrypt });
      setAskEncryption(false);
      navigate(fromPath && !fromPath.startsWith('/admin') ? fromPath : '/notes', { replace: true });
    } catch (err) {
      setAskEncryption(false);
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  const heading = isAdminTab ? 'Admin Login' : mode === 'login' ? 'Student Login' : 'Create Student Account';
  const intro = isAdminTab
    ? 'Administrators can add and remove questions across lecture quizzes, module questions and exams.'
    : mode === 'login'
    ? 'Sign in to save your notes, exam scores and progress — or continue with your Google account.'
    : 'Register a free student account — your notes, exam scores and progress are saved to it.';

  return (
    <section className="card form-card" aria-labelledby="auth-heading">
      {askEncryption && (
        <EncryptionChoiceDialog
          onYes={() => finishRegister(true)}
          onNo={() => finishRegister(false)}
          onClose={submitting ? undefined : () => setAskEncryption(false)}
          busy={submitting}
        />
      )}
      {/* Two distinct logins */}
      <div className="auth-tabs" role="tablist" aria-label="Choose login type">
        <button
          type="button"
          role="tab"
          aria-selected={!isAdminTab}
          className={`auth-tab ${!isAdminTab ? 'active' : ''}`}
          onClick={() => switchAudience('student')}
        >
          Student
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={isAdminTab}
          className={`auth-tab ${isAdminTab ? 'active' : ''}`}
          onClick={() => switchAudience('admin')}
        >
          Admin
        </button>
      </div>

      <div className="card-top">
        <h1 id="auth-heading" style={{ margin: 0, fontSize: '1.5rem' }}>
          {heading}
        </h1>
      </div>

      <p className="muted">{intro}</p>

      {error && <div className="alert alert-error">{error}</div>}
      {notice && <div className="alert alert-success">{notice}</div>}

      <button type="button" className="btn btn-google" onClick={handleGoogle} disabled={submitting}>
        {/* Official Google "G" mark from Google's sign-in branding assets */}
        <img src="/google-g.svg" alt="" width="18" height="18" className="google-g" />
        {isAdminTab ? 'Admin sign-in with Google' : mode === 'register' ? 'Sign up with Google' : 'Continue with Google'}
      </button>

      <div className="auth-divider" role="separator">
        <span>or use your email</span>
      </div>

      <form onSubmit={handleSubmit} className="form-grid">
        {!isAdminTab && mode === 'register' && (
          <>
            <div className="field">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="e.g. Sara Al-Mansour"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="studentId">Student ID (optional, 9 digits)</label>
              <input
                id="studentId"
                name="studentId"
                type="text"
                placeholder="445100123"
                pattern="[0-9]{9}"
                title="Enter a 9-digit student ID"
                value={form.studentId}
                onChange={handleChange}
              />
            </div>
          </>
        )}

        <div className="field">
          <label htmlFor="email">{isAdminTab ? 'Admin Email' : 'University Email'}</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete={isAdminTab ? 'username' : 'email'}
            placeholder={isAdminTab ? 'admin@example.com' : 'student@example.edu'}
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
            placeholder="At least 6 characters"
            minLength={6}
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting
            ? 'Please wait...'
            : isAdminTab
            ? 'Sign In as Admin'
            : mode === 'login'
            ? 'Sign In'
            : 'Create Account'}
        </button>

        {!isAdminTab && mode === 'register' && (
          <p className="muted auth-legal">
            {SHOW_PRIVACY_PAGE && (
              <>
                By creating an account you agree to the <Link to="/privacy">Privacy Policy</Link>.{' '}
              </>
            )}
            Next you can choose whether to turn on end-to-end encryption, and you will confirm your email.
          </p>
        )}

        {mode === 'login' && (
          <button type="button" className="btn btn-outline btn-sm" onClick={handleForgotPassword}>
            Forgot password?
          </button>
        )}
      </form>

      {!isAdminTab && (
        <div className="card-footer">
          <span className="muted">
            {mode === 'login' ? 'New to the portal?' : 'Already have an account?'}
          </span>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => {
              setMode(mode === 'login' ? 'register' : 'login');
              setError('');
            }}
          >
            {mode === 'login' ? 'Create Account' : 'Back to Login'}
          </button>
        </div>
      )}
    </section>
  );
}
