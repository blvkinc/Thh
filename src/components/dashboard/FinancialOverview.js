import React from 'react';
import { DollarSign, AlertCircle, FileText, Settings, TrendingUp, Users, Building } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import './FinancialOverview.css';

const FinancialOverview = () => {
  const revenueBreakdown = [
    { name: 'Commissions', value: 65, amount: 80925, color: '#2563eb' },
    { name: 'Pending', value: 25, amount: 31142, color: '#ea580c' },
    { name: 'Refunds', value: 10, amount: 12450, color: '#dc2626' }
  ];

  const quickLinks = [
    {
      icon: FileText,
      label: 'View All Transactions',
      description: 'Complete transaction history',
      href: '#transactions'
    },
    {
      icon: TrendingUp,
      label: 'Generate Financial Reports',
      description: 'Custom date range reports',
      href: '#reports'
    },
    {
      icon: Settings,
      label: 'Manage Payment Settings',
      description: 'Stripe configuration',
      href: '#payment-settings'
    },
    {
      icon: AlertCircle,
      label: 'View Refund Requests',
      description: '3 pending requests',
      href: '#refunds',
      badge: '3'
    }
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="chart-tooltip">
          <p className="tooltip-label">{data.name}</p>
          <p className="tooltip-value">£{data.amount.toLocaleString()}</p>
          <p className="tooltip-percentage">{data.value}%</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="financial-overview">
      <div className="financial-header">
        <h2 className="section-title">Financial Overview</h2>
      </div>

      {/* Commission Cards */}
      <div className="commission-cards">
        <div className="commission-card primary">
          <div className="card-header">
            <div className="card-icon">
              <DollarSign size={24} />
            </div>
            <div className="card-info">
              <h3 className="card-title">Total Commissions</h3>
              <p className="card-subtitle">This Month</p>
            </div>
          </div>
          <div className="card-content">
            <div className="card-value">£80,925</div>
            <div className="card-trend positive">
              <TrendingUp size={16} />
              <span>+15.2% vs last month</span>
            </div>
          </div>
        </div>

        <div className="commission-card warning">
          <div className="card-header">
            <div className="card-icon">
              <AlertCircle size={24} />
            </div>
            <div className="card-info">
              <h3 className="card-title">Pending Payouts</h3>
              <p className="card-subtitle">Awaiting Processing</p>
            </div>
          </div>
          <div className="card-content">
            <div className="card-value">£31,142</div>
            <div className="payout-breakdown">
              <div className="breakdown-item">
                <Users size={14} />
                <span>Practitioners: £18,750</span>
              </div>
              <div className="breakdown-item">
                <Building size={14} />
                <span>Centers: £12,392</span>
              </div>
            </div>
          </div>
          <div className="card-action">
            <button className="process-payouts-btn">
              Process Payouts
            </button>
          </div>
        </div>
      </div>

      {/* Financial Snapshot Chart */}
      <div className="financial-snapshot">
        <div className="snapshot-header">
          <h3 className="snapshot-title">Revenue Breakdown</h3>
          <p className="snapshot-subtitle">Current month distribution</p>
        </div>
        
        <div className="snapshot-content">
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={revenueBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {revenueBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="chart-legend">
            {revenueBreakdown.map((item, index) => (
              <div key={index} className="legend-item">
                <div 
                  className="legend-color" 
                  style={{ backgroundColor: item.color }}
                ></div>
                <div className="legend-content">
                  <span className="legend-label">{item.name}</span>
                  <span className="legend-value">£{item.amount.toLocaleString()}</span>
                  <span className="legend-percentage">{item.value}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="quick-links">
        <h3 className="links-title">Quick Actions</h3>
        <div className="links-grid">
          {quickLinks.map((link, index) => {
            const Icon = link.icon;
            return (
              <a key={index} href={link.href} className="quick-link">
                <div className="link-icon">
                  <Icon size={20} />
                  {link.badge && (
                    <span className="link-badge">{link.badge}</span>
                  )}
                </div>
                <div className="link-content">
                  <span className="link-label">{link.label}</span>
                  <span className="link-description">{link.description}</span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FinancialOverview;