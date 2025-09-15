import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Student Portal</h2>
      </div>
      <nav className="sidebar-nav">
        <NavLink to="/dashboard" className="nav-link">Dashboard</NavLink>
        <NavLink to="/profile" className="nav-link">Profile</NavLink>
        <NavLink to="/counseling-request" className="nav-link">Counseling</NavLink>
        <NavLink to="/notifications" className="nav-link">Notifications</NavLink>
        <NavLink to="/risk-prediction" className="nav-link">Risk Prediction</NavLink>
        <NavLink to="/gamification" className="nav-link">Gamification</NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;
