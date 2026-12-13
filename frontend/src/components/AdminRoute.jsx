// src/components/AdminRoute.jsx — Route Guard for Admin-Only Pages
// Guests and students are sent to the Admin tab of the login page.

import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminRoute({ children }) {
  const { isAdmin } = useAuth();
  const location = useLocation();

  if (!isAdmin) {
    return <Navigate to="/login?as=admin" state={{ from: location }} replace />;
  }

  return children;
}
