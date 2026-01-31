import React from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar'; 
import TravelPage from './pages/TravelPage';
import ErrandsPage from './pages/ErrandsPage';
import CarpoolPage from './pages/CarpoolPage';
import GroupOrdersPage from './pages/GroupOrdersPage';
import DashboardPage from './pages/DashboardPage';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import AdminDashboardPage from './pages/AdminDashboardPage';
import UrgentHelpPage from './pages/UrgentHelpPage';
import LoginPage from './pages/LoginPage';

const MainLayout = () => (
  <>
    <Navbar />
    <main className="container mx-auto p-4 md:p-6">
      <Outlet />
    </main>
  </>
);

function App() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/travel" replace />} /> 
          <Route path="/travel" element={<TravelPage />} />
          <Route path="/errands" element={<ErrandsPage />} />
          <Route path="/carpool" element={<CarpoolPage />} />
          <Route path="/group-orders" element={<GroupOrdersPage />} />
          <Route path="/urgent-help" element={<UrgentHelpPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route element={<AdminRoute />}>
              <Route path="/admin" element={<AdminDashboardPage />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </div>
  );
}

export default App;