import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  // This is a placeholder for real authentication logic.
  // In a real app, you would check for a valid authentication token,
  // perhaps stored in localStorage or managed by a context provider.
  const isAuthenticated = !!localStorage.getItem('token');

  if (!isAuthenticated) {
    // If the user is not authenticated, redirect them to the travel page.
    // A real application would likely redirect to a '/login' page.
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;