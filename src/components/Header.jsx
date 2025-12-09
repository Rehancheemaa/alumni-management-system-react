import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  FaUser, FaSignInAlt, FaSignOutAlt, FaUserGraduate,
  FaHome, FaUsers, FaCalendarAlt, FaBriefcase, FaNewspaper,
  FaCommentDollar, FaComments, FaBars, FaTimes, FaDollarSign
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import '../assets/css/Navbar.css';

const Header = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // ✅ Prevent body scroll when drawer is open
  useEffect(() => {
    if (drawerOpen) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
  }, [drawerOpen]);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
      setDrawerOpen(false);
    } catch (error) {
      console.error('Logout failed', error);
    }
  };

  const navItems = [
    { to: '/admin/dashboard', text: 'Dashboard', icon: <FaHome /> },
    // { to: '/admin/managealumni', text: 'Manage Alumni', icon: <FaUsers /> },
    // { to: '/admin/manageusers', text: 'Manage Users', icon: <FaUsers /> },
    { to: '/admin/manageevents', text: 'Manage Events', icon: <FaCalendarAlt /> },
    { to: '/admin/managejobs', text: 'Manage Jobs', icon: <FaBriefcase /> },
    { to: '/admin/managenews', text: 'Manage News', icon: <FaNewspaper /> },
    { to: '/admin/managefeedback', text: 'Feedback', icon: <FaComments /> },
    { to: '/admin/managedonations', text: 'Donations', icon: <FaDollarSign /> },
  ];

  const getNavItems = () => {
    if (!user) return navItems; // Show public navigation items to all users
    
    switch(user.role) {
      case 'admin':
        return [...navItems, ...adminNavItems]; // Combine public and admin items
      case 'faculty':
        return [...navItems, ...facultyNavItems]; // Combine public and faculty items
      default:
        return navItems; // Show only public items for regular users
    }
  };

  const displayNavItems = getNavItems();
  
  // Add a class to the body when drawer is open for better scrolling
  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [drawerOpen]);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          <div className="menu-icon" onClick={() => setDrawerOpen(true)}>
            <FaBars />
          </div>

          <Link to="/" className="navbar-logo">
            <FaUserGraduate className="logo-icon" />
            <span className="logo-text">Alumni Connect</span>
          </Link>
        </div>
      </nav>

      {/* Drawer Menu */}
      <div className={`drawer ${drawerOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <h2><FaUserGraduate /> Alumni Connect</h2>
          <FaTimes className="close-icon" onClick={() => setDrawerOpen(false)} />
        </div>

        <div className="drawer-links">
          {displayNavItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `drawer-item ${isActive ? 'active' : ''}`}
              onClick={() => setDrawerOpen(false)}
            >
              <span className="icon">{item.icon}</span>
              {item.text}
            </NavLink>
          ))}
        </div>

        <div className="drawer-auth">
          {user ? (
            <>
              <Link to="/profile" className="drawer-profile" onClick={() => setDrawerOpen(false)}>
                <FaUser className="icon" />
                {user.displayName || 'Profile'}
              </Link>
              <button onClick={handleLogout} className="drawer-logout">
                <FaSignOutAlt className="icon" />
                Logout
              </button>
            </>
          ) : (
            <>
              {/* <Link to="/login" className="drawer-login" onClick={() => setDrawerOpen(false)}>
                <FaSignInAlt className="icon" /> Login
              </Link> */}
              <Link to="/register" className="drawer-register" onClick={() => setDrawerOpen(false)}>
                Log Out
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Overlay */}
      {drawerOpen && <div className="overlay" onClick={() => setDrawerOpen(false)}></div>}
    </>
  );
};

export default Header;
