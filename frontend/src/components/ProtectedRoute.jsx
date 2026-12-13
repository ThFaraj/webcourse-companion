// src/components/ProtectedRoute.jsx — Route Guard for Authenticated Students (React Lecture 9)
// If the student is not logged in, <Navigate> redirects them to /login.

import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Save where the student wanted to go so Login can send them right back (React Lecture 9)
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
