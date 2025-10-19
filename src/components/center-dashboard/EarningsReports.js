import React, { useState } from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Download, 
  Filter,
  BarChart3,
  PieChart,
  Users,
  Clock
} from 'lucide-react';
import './EarningsReports.css';

const EarningsReports = () => {
  const [timeRange, setTimeRange] = useState('month');
  const [reportType, setReportType] = useState('overview');

  const earningsData = {
    totalRevenue: 45680,
    monthlyGrowth: 12.5,
    totalBookings: 342,
    averageBookingValue: 133.57,
    topServices: [
      { name: 'Deep Tissue Massage', revenue: 12450, bookings: 89, percentage: 27.3 },
      { name: 'Acupuncture', revenue: 9870, bookings: 76, percentage: 21.6 },
      { name: 'Aromatherapy', revenue: 8320, bookings: 52, percentage: 18.2 },
      { name: 'Physical Therapy', revenue: 7540, bookings: 68, percentage: 16.5 },
      { name: 'Yoga Therapy', revenue: 7500, bookings: 57, percentage: 16.4 }
    ],
    monthlyData: [
      { month: 'Jan', revenue: 38500, bookings: 285 },
      { month: 'Feb', revenue: 42300, bookings: 312 },
      { month: 'Mar', revenue: 39800, bookings: 298 },
      { month: 'Apr', revenue: 45200, bookings: 335 },
      { month: 'May', revenue: 48900, bookings: 358 },
      { month: 'Jun', revenue: 45680, bookings: 342 }
    ],
    therapistEarnings: [
      { name: 'Dr. Emily Chen', earnings: 8500, bookings: 156, commission: 2550 },
      { name: 'Lisa Rodriguez', earnings: 7200, bookings: 142, commission: 2160 },
      { name: 'Mark Thompson', earnings: 6800, bookings: 98, commission: 2040 },
      { name: 'Sarah Williams', earnings: 5400, bookings: 89, commission: 1620 }
    ]
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const getGrowthColor = (growth) => {
    return growth >= 0 ? '#10b981' : '#ef4444';
  };

  return (
    <div className="earnings-reports">
      <div className="reports-header">
        <div className="header-left">
          <h1>Earnings & Reports</h1>
          <p>Track your wellness center's financial performance</p>
        </div>
        <div className="header-actions">
          <select 
            value={timeRange} 
            onChange={(e) => setTimeRange(e.target.value)}
            className="time-range-select"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
          <button className="btn-secondary">
            <Download size={20} />
            Export Report
          </button>
        </div>
      </div>

      <div className="earnings-overview">
        <div className="overview-card primary">
          <div className="card-icon">
            <DollarSign size={32} />
          </div>
          <div className="card-content">
            <h3>Total Revenue</h3>
            <p className="amount">{formatCurrency(earningsData.totalRevenue)}</p>
            <div className="growth-indicator">
              <TrendingUp size={16} />
              <span style={{ color: getGrowthColor(earningsData.monthlyGrowth) }}>
                +{earningsData.monthlyGrowth}% vs last month
              </span>
            </div>
          </div>
        </div>

        <div className="overview-card">
          <div className="card-icon">
            <Calendar size={24} />
          </div>
          <div className="card-content">
            <h3>Total Bookings</h3>
            <p className="amount">{earningsData.totalBookings}</p>
            <span className="subtitle">+23 vs last month</span>
          </div>
        </div>

        <div className="overview-card">
          <div className="card-icon">
            <BarChart3 size={24} />
          </div>
          <div className="card-content">
            <h3>Avg Booking Value</h3>
            <p className="amount">{formatCurrency(earningsData.averageBookingValue)}</p>
            <span className="subtitle">+5.2% vs last month</span>
          </div>
        </div>

        <div className="overview-card">
          <div className="card-icon">
            <Users size={24} />
          </div>
          <div className="card-content">
            <h3>Active Therapists</h3>
            <p className="amount">{earningsData.therapistEarnings.length}</p>
            <span className="subtitle">All generating revenue</span>
          </div>
        </div>
      </div>

      <div className="reports-navigation">
        <button 
          className={`nav-btn ${reportType === 'overview' ? 'active' : ''}`}
          onClick={() => setReportType('overview')}
        >
          Overview
        </button>
        <button 
          className={`nav-btn ${reportType === 'services' ? 'active' : ''}`}
          onClick={() => setReportType('services')}
        >
          Services
        </button>
        <button 
          className={`nav-btn ${reportType === 'therapists' ? 'active' : ''}`}
          onClick={() => setReportType('therapists')}
        >
          Therapists
        </button>
        <button 
          className={`nav-btn ${reportType === 'trends' ? 'active' : ''}`}
          onClick={() => setReportType('trends')}
        >
          Trends
        </button>
      </div>

      <div className="reports-content">
        {reportType === 'overview' && (
          <div className="overview-content">
            <div className="revenue-chart-card">
              <div className="chart-header">
                <h3>Revenue Trend</h3>
                <div className="chart-legend">
                  <div className="legend-item">
                    <div className="legend-color revenue"></div>
                    <span>Revenue</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-color bookings"></div>
                    <span>Bookings</span>
                  </div>
                </div>
              </div>
              <div className="chart-container">
                <div className="chart-bars">
                  {earningsData.monthlyData.map((data, index) => (
                    <div key={index} className="chart-bar-group">
                      <div className="chart-bar-container">
                        <div 
                          className="chart-bar revenue"
                          style={{ 
                            height: `${(data.revenue / 50000) * 100}%` 
                          }}
                        ></div>
                        <div 
                          className="chart-bar bookings"
                          style={{ 
                            height: `${(data.bookings / 400) * 100}%` 
                          }}
                        ></div>
                      </div>
                      <span className="chart-label">{data.month}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="quick-stats">
              <div className="stat-item">
                <Clock size={20} />
                <div>
                  <span className="stat-value">2,847</span>
                  <span className="stat-label">Total Hours Booked</span>
                </div>
              </div>
              <div className="stat-item">
                <TrendingUp size={20} />
                <div>
                  <span className="stat-value">94%</span>
                  <span className="stat-label">Booking Completion Rate</span>
                </div>
              </div>
              <div className="stat-item">
                <DollarSign size={20} />
                <div>
                  <span className="stat-value">{formatCurrency(16.05)}</span>
                  <span className="stat-label">Revenue per Hour</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {reportType === 'services' && (
          <div className="services-content">
            <div className="services-performance">
              <h3>Top Performing Services</h3>
              <div className="services-list">
                {earningsData.topServices.map((service, index) => (
                  <div key={index} className="service-item">
                    <div className="service-info">
                      <h4>{service.name}</h4>
                      <div className="service-stats">
                        <span>{service.bookings} bookings</span>
                        <span>{service.percentage}% of total revenue</span>
                      </div>
                    </div>
                    <div className="service-revenue">
                      {formatCurrency(service.revenue)}
                    </div>
                    <div className="service-bar">
                      <div 
                        className="service-progress"
                        style={{ width: `${service.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {reportType === 'therapists' && (
          <div className="therapists-content">
            <div className="therapists-performance">
              <h3>Therapist Earnings</h3>
              <div className="therapists-table">
                <div className="table-header">
                  <span>Therapist</span>
                  <span>Earnings</span>
                  <span>Bookings</span>
                  <span>Commission</span>
                </div>
                {earningsData.therapistEarnings.map((therapist, index) => (
                  <div key={index} className="table-row">
                    <div className="therapist-cell">
                      <div className="therapist-avatar">
                        <img src="/api/placeholder/40/40" alt={therapist.name} />
                      </div>
                      <span>{therapist.name}</span>
                    </div>
                    <span className="earnings-cell">{formatCurrency(therapist.earnings)}</span>
                    <span className="bookings-cell">{therapist.bookings}</span>
                    <span className="commission-cell">{formatCurrency(therapist.commission)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {reportType === 'trends' && (
          <div className="trends-content">
            <div className="trends-analysis">
              <h3>Performance Insights</h3>
              <div className="insights-grid">
                <div className="insight-card">
                  <div className="insight-icon positive">
                    <TrendingUp size={24} />
                  </div>
                  <div className="insight-content">
                    <h4>Peak Hours</h4>
                    <p>Most bookings occur between 2-4 PM on weekdays</p>
                    <span className="insight-action">Optimize staffing</span>
                  </div>
                </div>
                
                <div className="insight-card">
                  <div className="insight-icon neutral">
                    <PieChart size={24} />
                  </div>
                  <div className="insight-content">
                    <h4>Service Mix</h4>
                    <p>Massage services account for 65% of total revenue</p>
                    <span className="insight-action">Consider expansion</span>
                  </div>
                </div>
                
                <div className="insight-card">
                  <div className="insight-icon positive">
                    <Users size={24} />
                  </div>
                  <div className="insight-content">
                    <h4>Client Retention</h4>
                    <p>78% of clients book follow-up appointments</p>
                    <span className="insight-action">Excellent retention</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EarningsReports;