import React, { useState } from 'react';
import { Search, Users, UserCheck, Building, Plus, Filter, Clock } from 'lucide-react';
import './UserManagement.css';

const UserManagement = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAdvancedFilter, setShowAdvancedFilter] = useState(false);

  const userCounts = {
    customers: 8234,
    practitioners: 3891,
    centers: 722
  };

  const recentActivity = [
    {
      id: 1,
      user: 'Sarah Johnson',
      avatar: null,
      action: 'New customer registration',
      timestamp: '5 minutes ago',
      type: 'customer'
    },
    {
      id: 2,
      user: 'Dr. Michael Chen',
      avatar: null,
      action: 'Practitioner profile updated',
      timestamp: '12 minutes ago',
      type: 'practitioner'
    },
    {
      id: 3,
      user: 'Wellness Hub London',
      avatar: null,
      action: 'Center information updated',
      timestamp: '1 hour ago',
      type: 'center'
    },
    {
      id: 4,
      user: 'Emma Wilson',
      avatar: null,
      action: 'Customer booking completed',
      timestamp: '2 hours ago',
      type: 'customer'
    },
    {
      id: 5,
      user: 'Mindful Therapy Center',
      avatar: null,
      action: 'New center registration',
      timestamp: '3 hours ago',
      type: 'center'
    }
  ];

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    // Implement search logic here
  };

  const handleQuickAction = (type) => {
    console.log(`Navigate to ${type} management`);
  };

  const handleUserClick = (userId, userType) => {
    console.log(`View ${userType} profile: ${userId}`);
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'customer':
        return <Users size={16} className="activity-icon customer" />;
      case 'practitioner':
        return <UserCheck size={16} className="activity-icon practitioner" />;
      case 'center':
        return <Building size={16} className="activity-icon center" />;
      default:
        return <Users size={16} className="activity-icon" />;
    }
  };

  const getUserInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="user-management">
      <div className="user-management-header">
        <h2 className="section-title">User Management</h2>
      </div>

      {/* Search Section */}
      <div className="search-section">
        <div className="search-container">
          <div className="search-input-wrapper">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={handleSearch}
              className="search-input"
            />
          </div>
          <button 
            className="advanced-filter-btn"
            onClick={() => setShowAdvancedFilter(!showAdvancedFilter)}
          >
            <Filter size={16} />
            Advanced
          </button>
        </div>

        {showAdvancedFilter && (
          <div className="advanced-filters">
            <select className="filter-select">
              <option value="">All User Types</option>
              <option value="customer">Customers</option>
              <option value="practitioner">Practitioners</option>
              <option value="center">Wellness Centers</option>
            </select>
            <select className="filter-select">
              <option value="">Registration Date</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
            <select className="filter-select">
              <option value="">Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="pending">Pending</option>
            </select>
          </div>
        )}
      </div>

      {/* Quick Action Buttons */}
      <div className="quick-actions">
        <button 
          className="quick-action-btn customers"
          onClick={() => handleQuickAction('customers')}
        >
          <div className="action-icon">
            <Users size={20} />
          </div>
          <div className="action-content">
            <span className="action-label">View All Customers</span>
            <span className="action-count">{userCounts.customers.toLocaleString()}</span>
          </div>
        </button>

        <button 
          className="quick-action-btn practitioners"
          onClick={() => handleQuickAction('practitioners')}
        >
          <div className="action-icon">
            <UserCheck size={20} />
          </div>
          <div className="action-content">
            <span className="action-label">Manage Practitioners</span>
            <span className="action-count">{userCounts.practitioners.toLocaleString()}</span>
          </div>
        </button>

        <button 
          className="quick-action-btn centers"
          onClick={() => handleQuickAction('centers')}
        >
          <div className="action-icon">
            <Building size={20} />
          </div>
          <div className="action-content">
            <span className="action-label">Manage Centers</span>
            <span className="action-count">{userCounts.centers.toLocaleString()}</span>
          </div>
        </button>

        <button 
          className="quick-action-btn create-user"
          onClick={() => handleQuickAction('create')}
        >
          <div className="action-icon">
            <Plus size={20} />
          </div>
          <div className="action-content">
            <span className="action-label">Create New User</span>
            <span className="action-description">Add customer or practitioner</span>
          </div>
        </button>
      </div>

      {/* Recent User Activity */}
      <div className="recent-activity">
        <div className="activity-header">
          <h3 className="activity-title">Recent User Activity</h3>
          <button className="view-all-btn">View All</button>
        </div>

        <div className="activity-list">
          {recentActivity.map((activity) => (
            <div 
              key={activity.id} 
              className="activity-item"
              onClick={() => handleUserClick(activity.id, activity.type)}
            >
              <div className="activity-avatar">
                {activity.avatar ? (
                  <img src={activity.avatar} alt={activity.user} />
                ) : (
                  <div className="avatar-placeholder">
                    {getUserInitials(activity.user)}
                  </div>
                )}
              </div>

              <div className="activity-content">
                <div className="activity-main">
                  <span className="activity-user">{activity.user}</span>
                  <span className="activity-action">{activity.action}</span>
                </div>
                <div className="activity-meta">
                  {getActivityIcon(activity.type)}
                  <Clock size={12} />
                  <span className="activity-time">{activity.timestamp}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserManagement;