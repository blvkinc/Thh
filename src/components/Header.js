import React from 'react';
import { Menu, Bell, User, LogOut } from 'lucide-react';
import './Header.css';

const Header = ({ onToggleSidebar }) => {
  return (
    <header className="header">
      <div className="header-left">
        <button 
          className="menu-toggle"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
        >
          <Menu size={20} />
        </button>
        <div className="brand">
          <h1 className="brand-title">The Healing Hub</h1>
          <span className="brand-subtitle">Admin Dashboard</span>
        </div>
      </div>
      
      <div className="header-right">
        <button className="notification-btn">
          <Bell size={20} />
          <span className="notification-badge">3</span>
        </button>
        
        <div className="admin-profile">
          <div className="profile-info">
            <span className="profile-name">Admin User</span>
            <span className="profile-role">Super Admin</span>
          </div>
          <div className="profile-avatar">
            <User size={20} />
          </div>
          <button className="logout-btn" aria-label="Logout">
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;