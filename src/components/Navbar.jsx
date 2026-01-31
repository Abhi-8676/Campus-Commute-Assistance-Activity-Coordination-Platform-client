import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { authService } from '../services/authService';
import NotificationBell from './NotificationBell';

const Navbar = () => {
  const linkClasses = "px-3 py-2 rounded-md text-sm font-medium";
  const activeLinkClasses = "bg-blue-900 text-white";
  const inactiveLinkClasses = "text-blue-200 hover:bg-blue-700 hover:text-white";

  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setUser(authService.getCurrentUser());
  }, [location]);

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    navigate('/login');
  };

  return (
    <header className="bg-blue-800 text-white p-4 md:p-6 shadow-md sticky top-0 z-10">
      <nav className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl md:text-3xl font-bold">
          <NavLink to="/" className="text-white hover:text-blue-200">
            Campus Connect
          </NavLink>
        </h1>
        <div className="flex items-center gap-4">
          <NavLink
            to="/travel"
            className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}
          >
            Travel
          </NavLink>
          <NavLink
            to="/errands"
            className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}
          >
            Errands
          </NavLink>
          <NavLink
            to="/carpool"
            className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}
          >
            Carpool
          </NavLink>
          <NavLink
            to="/group-orders"
            className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}
          >
            Group Orders
          </NavLink>
          <NavLink
            to="/dashboard"
            className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/urgent-help"
            className={({ isActive }) => `${linkClasses} ${isActive ? 'text-red-300 bg-red-900' : 'text-red-200 hover:bg-red-700'}`}
          >
            Urgent Help
          </NavLink>
          {user && user.role === 'admin' && (
            <NavLink
              to="/admin"
              className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}
            >
              Admin
            </NavLink>
          )}
          {user ? (
            <>
              <NotificationBell />
              <span className="text-blue-300 text-sm hidden md:block">Hi, {user.name}</span>
              <button onClick={handleLogout} className={`${linkClasses} ${inactiveLinkClasses}`}>
                Logout
              </button>
            </>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}
            >
              Login
            </NavLink>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;