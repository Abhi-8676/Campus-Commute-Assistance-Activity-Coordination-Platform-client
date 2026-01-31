import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { authService } from '../services/authService';

const AdminRoute = () => {
  const user = authService.getCurrentUser();

  // Check for authentication and admin role
  const isAdmin = user && user.role === 'admin';

  if (!isAdmin) {
    // If not an admin, redirect to the dashboard or a general access page
    // You could also show a "Not Authorized" page
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};

export default AdminRoute;