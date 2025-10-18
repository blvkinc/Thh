import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  DollarSign,
  Calendar,
  Download,
  Filter
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import Button from '../components/shared/Button';
import './AnalyticsPage.css';

const AnalyticsPage = () => {
  const [dateRange, setDateRange] = useState('30d');

  // Mock analytics data
  const userGrowthData = [
    { month: 'Jan', customers: 120, practitioners: 15, centers: 3 },
    { month: 'Feb', customers: 180, practitioners: 22, centers: 5 },
    { month: 'Mar', customers: 240, practitioners: 28, centers: 7 },
    { month: 'Apr', customers: 320, practitioners: 35, centers: 9 },
    { month: 'May', customers: 420, practitioners: 42, centers: 12 },
    { month: 'Jun', customers: 520, practitioners: 48, centers: 15 }
  ];

  const revenueData = [
    { month: 'Jan', revenue: 12500, bookings: 145 },
    { month: 'Feb', revenue: 18200, bookings: 210 },
    { month: 'Mar', revenue: 24800, bookings: 285 },
    { month: 'Apr', revenue: 31200, bookings: 360 },
    { month: 'May', revenue: 38500, bookings: 445 },
    { month: 'Jun', revenue: 45200, bookings: 520 }
  ];

  const therapyDistribution = [
    { name: 'Acupuncture', value: 35, color: '#2563eb' },
    { name: 'Massage', value: 28, color: '#16a34a' },
    { name: 'Meditation', value: 18, color: '#ea580c' },
    { name: 'Yoga', value: 12, color: '#8b5cf6' },
    { name: 'Other', value: 7, color: '#64748b' }
  ];

  const topPerformers = [
    { name: 'Dr. Michael Chen', bookings: 156, revenue: 13260, rating: 4.9 },
    { name: 'Dr. Lisa Anderson', bookings: 142, revenue: 12180, rating: 4.8 },
    { name: 'Wellness Hub London', bookings: 89, revenue: 7565, rating: 4.7 },
    { name: 'Dr. Sarah Thompson', bookings: 78, revenue: 6630, rating: 4.9 },
    { name: 'Mindful Center', bookings: 65, revenue: 5525, rating: 4.6 }
  ];

  const dateRangeOptions = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 3 months' },
    { value: '1y', label: 'Last year' }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="chart-tooltip">
          <p className="tooltip-label">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="tooltip-value" style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="analytics-page">
      <Routes>
        <Route path="/" element={
          <>
            <div className="page-header">
              <div className="header-content">
                <h1 className="page-title">Analytics Dashboard</h1>
                <p className="page-subtitle">
                  Platform insights and performance metrics
                </p>
              </div>
              <div className="header-actions">
                <select 
                  className="date-range-select"
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                >
                  {dateRangeOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <Button
                  variant="secondary"
                  icon={Download}
                >
                  Export Report
                </Button>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="metrics-grid">
              <div className="metric-card">
                <div className="metric-header">
                  <div className="metric-icon users">
                    <Users size={24} />
                  </div>
                  <div className="metric-trend positive">
                    <TrendingUp size={16} />
                    +12.5%
                  </div>
                </div>
                <div className="metric-content">
                  <div className="metric-value">12,847</div>
                  <div className="metric-label">Total Users</div>
                  <div className="metric-breakdown">
                    <span>8,234 customers</span>
                    <span>3,891 practitioners</span>
                    <span>722 centers</span>
                  </div>
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-header">
                  <div className="metric-icon revenue">
                    <DollarSign size={24} />
                  </div>
                  <div className="metric-trend positive">
                    <TrendingUp size={16} />
                    +18.2%
                  </div>
                </div>
                <div className="metric-content">
                  <div className="metric-value">£45,200</div>
                  <div className="metric-label">Monthly Revenue</div>
                  <div className="metric-breakdown">
                    <span>520 bookings</span>
                    <span>£4,520 commissions</span>
                  </div>
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-header">
                  <div className="metric-icon bookings">
                    <Calendar size={24} />
                  </div>
                  <div className="metric-trend positive">
                    <TrendingUp size={16} />
                    +24.1%
                  </div>
                </div>
                <div className="metric-content">
                  <div className="metric-value">24.5%</div>
                  <div className="metric-label">Conversion Rate</div>
                  <div className="metric-breakdown">
                    <span>2,120 visits</span>
                    <span>520 bookings</span>
                  </div>
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-header">
                  <div className="metric-icon satisfaction">
                    <BarChart3 size={24} />
                  </div>
                  <div className="metric-trend positive">
                    <TrendingUp size={16} />
                    +5.1%
                  </div>
                </div>
                <div className="metric-content">
                  <div className="metric-value">4.8</div>
                  <div className="metric-label">Avg. Rating</div>
                  <div className="metric-breakdown">
                    <span>1,245 reviews</span>
                    <span>92% satisfaction</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Charts Section */}
            <div className="charts-grid">
              {/* User Growth Chart */}
              <div className="chart-card">
                <div className="chart-header">
                  <h3 className="chart-title">User Growth</h3>
                  <div className="chart-legend">
                    <div className="legend-item">
                      <div className="legend-color customers"></div>
                      <span>Customers</span>
                    </div>
                    <div className="legend-item">
                      <div className="legend-color practitioners"></div>
                      <span>Practitioners</span>
                    </div>
                    <div className="legend-item">
                      <div className="legend-color centers"></div>
                      <span>Centers</span>
                    </div>
                  </div>
                </div>
                <div className="chart-container">
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={userGrowthData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="month" stroke="#64748b" />
                      <YAxis stroke="#64748b" />
                      <Tooltip content={<CustomTooltip />} />
                      <Line 
                        type="monotone" 
                        dataKey="customers" 
                        stroke="#2563eb" 
                        strokeWidth={2}
                        dot={{ fill: '#2563eb', strokeWidth: 2, r: 4 }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="practitioners" 
                        stroke="#16a34a" 
                        strokeWidth={2}
                        dot={{ fill: '#16a34a', strokeWidth: 2, r: 4 }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="centers" 
                        stroke="#8b5cf6" 
                        strokeWidth={2}
                        dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Revenue Chart */}
              <div className="chart-card">
                <div className="chart-header">
                  <h3 className="chart-title">Revenue & Bookings</h3>
                </div>
                <div className="chart-container">
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="month" stroke="#64748b" />
                      <YAxis stroke="#64748b" />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="revenue" fill="#16a34a" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Therapy Distribution */}
              <div className="chart-card">
                <div className="chart-header">
                  <h3 className="chart-title">Popular Therapies</h3>
                </div>
                <div className="chart-container">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={therapyDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {therapyDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value) => [`${value}%`, 'Percentage']}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="pie-legend">
                  {therapyDistribution.map((item, index) => (
                    <div key={index} className="pie-legend-item">
                      <div 
                        className="pie-legend-color" 
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span className="pie-legend-label">{item.name}</span>
                      <span className="pie-legend-value">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Performers */}
              <div className="chart-card">
                <div className="chart-header">
                  <h3 className="chart-title">Top Performers</h3>
                </div>
                <div className="performers-list">
                  {topPerformers.map((performer, index) => (
                    <div key={index} className="performer-item">
                      <div className="performer-rank">#{index + 1}</div>
                      <div className="performer-info">
                        <div className="performer-name">{performer.name}</div>
                        <div className="performer-stats">
                          {performer.bookings} bookings • £{performer.revenue.toLocaleString()} revenue
                        </div>
                      </div>
                      <div className="performer-rating">
                        ⭐ {performer.rating}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        } />
      </Routes>
    </div>
  );
};

export default AnalyticsPage;