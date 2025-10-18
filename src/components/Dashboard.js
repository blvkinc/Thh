import React from 'react';
import KPISection from './dashboard/KPISection';
import ApprovalQueue from './dashboard/ApprovalQueue';
import UserManagement from './dashboard/UserManagement';
import ActivityFeed from './dashboard/ActivityFeed';
import FinancialOverview from './dashboard/FinancialOverview';
import ContentManagement from './dashboard/ContentManagement';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Super Admin Dashboard</h1>
        <p className="dashboard-subtitle">
          Welcome back! Here's what's happening with The Healing Hub today.
        </p>
      </div>

      {/* KPI Cards Section */}
      <KPISection />

      {/* Main Dashboard Grid */}
      <div className="dashboard-grid">
        {/* Left Column */}
        <div className="dashboard-column">
          <ApprovalQueue />
          <FinancialOverview />
        </div>

        {/* Center Column */}
        <div className="dashboard-column">
          <ActivityFeed />
        </div>

        {/* Right Column */}
        <div className="dashboard-column">
          <UserManagement />
          <ContentManagement />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;