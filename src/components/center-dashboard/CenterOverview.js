import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  Users, 
  DollarSign, 
  Star,
  TrendingUp,
  Eye,
  Plus,
  Edit,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  User
} from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import Button from '../shared/Button';
import Modal from '../shared/Modal';
import './CenterOverview.css';

const CenterOverview = () => {
  const [showBookingDetails, setShowBookingDetails] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);

  // Mock data for the center
  const centerData = {
    name: 'Wellness Hub London',
    totalEarnings: 25400,
    lastPayoutAmount: 22860,
    totalBookingsThisMonth: 156,
    mostBookedService: 'Acupuncture',
    overallRating: 4.7,
    totalReviews: 89
  };

  // Mock upcoming bookings
  const upcomingBookings = [
    {
      id: 'BK001',
      customerName: 'Sarah Johnson',
      therapistName: 'Dr. Michael Chen',
      service: 'Acupuncture Session',
      date: '2024-02-20',
      time: '14:00',
      duration: 60,
      status: 'confirmed',
      amount: 85
    },
    {
      id: 'BK002',
      customerName: 'Emma Wilson',
      therapistName: 'Dr. Lisa Anderson',
      service: 'Meditation Therapy',
      date: '2024-02-20',
      time: '15:30',
      duration: 90,
      status: 'confirmed',
      amount: 120
    },
    {
      id: 'BK003',
      customerName: 'James Brown',
      therapistName: 'Sarah Thompson',
      service: 'Massage Therapy',
      date: '2024-02-20',
      time: '16:00',
      duration: 60,
      status: 'pending',
      amount: 75
    },
    {
      id: 'BK004',
      customerName: 'Anna Taylor',
      therapistName: 'Dr. Michael Chen',
      service: 'Acupuncture Session',
      date: '2024-02-21',
      time: '10:00',
      duration: 60,
      status: 'confirmed',
      amount: 85
    },
    {
      id: 'BK005',
      customerName: 'Robert Wilson',
      therapistName: 'Dr. Lisa Anderson',
      service: 'Counseling Session',
      date: '2024-02-21',
      time: '11:30',
      duration: 60,
      status: 'pending',
      amount: 100
    }
  ];

  // Mock pending requests
  const pendingRequests = upcomingBookings.filter(booking => booking.status === 'pending');

  // Mock therapist data
  const therapists = [
    {
      id: 1,
      name: 'Dr. Michael Chen',
      specialization: 'Acupuncture',
      status: 'active',
      sessionsThisMonth: 45,
      rating: 4.9,
      nextAvailable: '2024-02-20 09:00'
    },
    {
      id: 2,
      name: 'Dr. Lisa Anderson',
      specialization: 'Meditation Therapy',
      status: 'active',
      sessionsThisMonth: 38,
      rating: 4.8,
      nextAvailable: '2024-02-20 14:00'
    },
    {
      id: 3,
      name: 'Sarah Thompson',
      specialization: 'Massage Therapy',
      status: 'active',
      sessionsThisMonth: 42,
      rating: 4.7,
      nextAvailable: '2024-02-21 10:00'
    }
  ];

  // Mock earnings data for chart
  const earningsData = [
    { day: 'Mon', earnings: 850 },
    { day: 'Tue', earnings: 1200 },
    { day: 'Wed', earnings: 950 },
    { day: 'Thu', earnings: 1400 },
    { day: 'Fri', earnings: 1650 },
    { day: 'Sat', earnings: 1100 },
    { day: 'Sun', earnings: 750 }
  ];

  const handleBookingClick = (booking) => {
    setSelectedBooking(booking);
    setShowBookingDetails(true);
  };

  const handleApproveBooking = (bookingId) => {
    console.log('Approving booking:', bookingId);
  };

  const handleRejectBooking = (bookingId) => {
    console.log('Rejecting booking:', bookingId);
  };

  return (
    <div className="center-overview">
      {/* Dashboard Header */}
      <div className="dashboard-header">
        <div className="header-content">
          <h1 className="dashboard-title">Welcome back to {centerData.name}</h1>
          <p className="dashboard-subtitle">
            Here's what's happening at your wellness center today
          </p>
        </div>
        <div className="header-date">
          <Calendar size={16} />
          <span>{new Date().toLocaleDateString('en-GB', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</span>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="quick-stats">
        <div className="stat-card bookings">
          <div className="stat-icon">
            <Calendar size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{centerData.totalBookingsThisMonth}</div>
            <div className="stat-label">Bookings This Month</div>
            <div className="stat-trend">
              <TrendingUp size={14} />
              +12% from last month
            </div>
          </div>
        </div>

        <div className="stat-card service">
          <div className="stat-icon">
            <Star size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{centerData.mostBookedService}</div>
            <div className="stat-label">Most Booked Service</div>
            <div className="stat-meta">45% of all bookings</div>
          </div>
        </div>

        <div className="stat-card rating">
          <div className="stat-icon">
            <Star size={24} fill="#fbbf24" color="#fbbf24" />
          </div>
          <div className="stat-content">
            <div className="stat-value">{centerData.overallRating}</div>
            <div className="stat-label">Overall Rating</div>
            <div className="stat-meta">{centerData.totalReviews} reviews</div>
          </div>
        </div>

        <div className="stat-card therapists">
          <div className="stat-icon">
            <Users size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{therapists.length}</div>
            <div className="stat-label">Active Therapists</div>
            <div className="stat-meta">All available today</div>
          </div>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="dashboard-grid">
        {/* Booking Overview */}
        <div className="dashboard-widget booking-overview">
          <div className="widget-header">
            <h2 className="widget-title">Booking Overview</h2>
            <Button
              variant="ghost"
              size="small"
              icon={ArrowRight}
              onClick={() => window.location.href = '/center/bookings'}
            >
              Full Calendar
            </Button>
          </div>

          <div className="booking-sections">
            {/* Upcoming Bookings */}
            <div className="booking-section">
              <h3 className="section-title">
                Upcoming Bookings
                <span className="section-count">({upcomingBookings.filter(b => b.status === 'confirmed').length})</span>
              </h3>
              
              <div className="booking-list">
                {upcomingBookings.filter(b => b.status === 'confirmed').slice(0, 5).map((booking) => (
                  <div 
                    key={booking.id} 
                    className="booking-item"
                    onClick={() => handleBookingClick(booking)}
                  >
                    <div className="booking-time">
                      <div className="time-display">{booking.time}</div>
                      <div className="date-display">{new Date(booking.date).toLocaleDateString()}</div>
                    </div>
                    <div className="booking-details">
                      <div className="booking-service">{booking.service}</div>
                      <div className="booking-participants">
                        <span className="customer-name">{booking.customerName}</span>
                        <span className="therapist-name">with {booking.therapistName}</span>
                      </div>
                    </div>
                    <div className="booking-amount">£{booking.amount}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pending Requests */}
            {pendingRequests.length > 0 && (
              <div className="booking-section pending">
                <h3 className="section-title">
                  Pending Requests
                  <span className="section-count urgent">({pendingRequests.length})</span>
                </h3>
                
                <div className="pending-list">
                  {pendingRequests.map((booking) => (
                    <div key={booking.id} className="pending-item">
                      <div className="pending-info">
                        <div className="pending-service">{booking.service}</div>
                        <div className="pending-details">
                          {booking.customerName} • {booking.therapistName}
                        </div>
                        <div className="pending-datetime">
                          {new Date(booking.date).toLocaleDateString()} at {booking.time}
                        </div>
                      </div>
                      <div className="pending-actions">
                        <Button
                          variant="success"
                          size="small"
                          icon={CheckCircle}
                          onClick={() => handleApproveBooking(booking.id)}
                        >
                          Approve
                        </Button>
                        <Button
                          variant="danger"
                          size="small"
                          onClick={() => handleRejectBooking(booking.id)}
                        >
                          Reject
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Therapist Management */}
        <div className="dashboard-widget therapist-management">
          <div className="widget-header">
            <h2 className="widget-title">Therapist Management</h2>
            <Button
              variant="ghost"
              size="small"
              icon={Plus}
            >
              Add Therapist
            </Button>
          </div>

          <div className="therapist-summary">
            <div className="summary-stat">
              <div className="summary-value">{therapists.length}</div>
              <div className="summary-label">Active Therapists</div>
            </div>
            <div className="summary-actions">
              <Button
                variant="secondary"
                size="small"
                icon={Users}
              >
                Manage Schedules
              </Button>
            </div>
          </div>

          <div className="therapist-list">
            {therapists.map((therapist) => (
              <div key={therapist.id} className="therapist-item">
                <div className="therapist-avatar">
                  {therapist.name.charAt(0)}
                </div>
                <div className="therapist-info">
                  <div className="therapist-name">{therapist.name}</div>
                  <div className="therapist-specialization">{therapist.specialization}</div>
                  <div className="therapist-stats">
                    <span className="sessions-count">{therapist.sessionsThisMonth} sessions</span>
                    <span className="therapist-rating">
                      <Star size={12} fill="#fbbf24" color="#fbbf24" />
                      {therapist.rating}
                    </span>
                  </div>
                </div>
                <div className={`therapist-status ${therapist.status}`}>
                  {therapist.status === 'active' ? 'Available' : 'Busy'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Financial Summary */}
        <div className="dashboard-widget financial-summary">
          <div className="widget-header">
            <h2 className="widget-title">Financial Summary</h2>
            <Button
              variant="ghost"
              size="small"
              icon={Eye}
            >
              View Reports
            </Button>
          </div>

          <div className="financial-cards">
            <div className="financial-card earnings">
              <div className="card-header">
                <div className="card-icon">
                  <DollarSign size={20} />
                </div>
                <div className="card-trend positive">
                  <TrendingUp size={14} />
                  +18%
                </div>
              </div>
              <div className="card-content">
                <div className="card-value">£{centerData.totalEarnings.toLocaleString()}</div>
                <div className="card-label">Total Earnings (MTD)</div>
              </div>
            </div>

            <div className="financial-card payout">
              <div className="card-header">
                <div className="card-icon">
                  <CheckCircle size={20} />
                </div>
              </div>
              <div className="card-content">
                <div className="card-value">£{centerData.lastPayoutAmount.toLocaleString()}</div>
                <div className="card-label">Last Payout Amount</div>
                <div className="card-meta">Received 5 days ago</div>
              </div>
            </div>
          </div>

          <div className="earnings-chart">
            <h4 className="chart-title">Weekly Earnings</h4>
            <ResponsiveContainer width="100%" height={120}>
              <BarChart data={earningsData}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip 
                  formatter={(value) => [`£${value}`, 'Earnings']}
                  labelStyle={{ color: '#374151' }}
                  contentStyle={{ 
                    background: 'white', 
                    border: '1px solid #e2e8f0',
                    borderRadius: '6px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Bar dataKey="earnings" fill="#16a34a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Center Profile Management */}
        <div className="dashboard-widget profile-management">
          <div className="widget-header">
            <h2 className="widget-title">Center Profile Management</h2>
          </div>

          <div className="profile-actions">
            <div className="action-item">
              <div className="action-icon">
                <Edit size={20} />
              </div>
              <div className="action-content">
                <div className="action-title">Edit Center Details</div>
                <div className="action-description">Update basic information and contact details</div>
              </div>
              <Button variant="ghost" size="small" icon={ArrowRight}>
                Edit
              </Button>
            </div>

            <div className="action-item">
              <div className="action-icon">
                <Star size={20} />
              </div>
              <div className="action-content">
                <div className="action-title">Manage Service Listings</div>
                <div className="action-description">Add, edit, or remove services and pricing</div>
              </div>
              <Button variant="ghost" size="small" icon={ArrowRight}>
                Manage
              </Button>
            </div>

            <div className="action-item">
              <div className="action-icon">
                <Calendar size={20} />
              </div>
              <div className="action-content">
                <div className="action-title">Update Workshops/Events</div>
                <div className="action-description">Manage upcoming classes and special events</div>
              </div>
              <Button variant="ghost" size="small" icon={ArrowRight}>
                Update
              </Button>
            </div>
          </div>
        </div>

        {/* My Profile */}
        <div className="dashboard-widget my-profile">
          <div className="widget-header">
            <h2 className="widget-title">My Profile</h2>
            <Button
              variant="ghost"
              size="small"
              icon={Edit}
            >
              Edit
            </Button>
          </div>

          <div className="profile-info">
            <div className="profile-avatar">
              <User size={24} />
            </div>
            <div className="profile-details">
              <div className="profile-name">James Wilson</div>
              <div className="profile-role">Center Manager</div>
              <div className="profile-email">james@wellnesshub.co.uk</div>
            </div>
          </div>

          <div className="profile-quick-actions">
            <Button variant="secondary" size="small" fullWidth>
              Change Password
            </Button>
            <Button variant="secondary" size="small" fullWidth>
              Notification Settings
            </Button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="dashboard-widget recent-activity">
          <div className="widget-header">
            <h2 className="widget-title">Recent Activity</h2>
          </div>

          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-icon success">
                <CheckCircle size={16} />
              </div>
              <div className="activity-content">
                <div className="activity-text">New booking confirmed</div>
                <div className="activity-meta">Sarah Johnson • 2 hours ago</div>
              </div>
            </div>

            <div className="activity-item">
              <div className="activity-icon warning">
                <AlertCircle size={16} />
              </div>
              <div className="activity-content">
                <div className="activity-text">Booking requires approval</div>
                <div className="activity-meta">Emma Wilson • 3 hours ago</div>
              </div>
            </div>

            <div className="activity-item">
              <div className="activity-icon info">
                <User size={16} />
              </div>
              <div className="activity-content">
                <div className="activity-text">New therapist application</div>
                <div className="activity-meta">Dr. Sarah Green • 1 day ago</div>
              </div>
            </div>

            <div className="activity-item">
              <div className="activity-icon success">
                <DollarSign size={16} />
              </div>
              <div className="activity-content">
                <div className="activity-text">Payout processed</div>
                <div className="activity-meta">£22,860 • 5 days ago</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Details Modal */}
      <Modal
        isOpen={showBookingDetails}
        onClose={() => setShowBookingDetails(false)}
        title="Booking Details"
        size="medium"
      >
        {selectedBooking && (
          <div className="booking-details-modal">
            <div className="booking-summary">
              <div className="summary-header">
                <h3>{selectedBooking.service}</h3>
                <span className={`booking-status ${selectedBooking.status}`}>
                  {selectedBooking.status.charAt(0).toUpperCase() + selectedBooking.status.slice(1)}
                </span>
              </div>
              
              <div className="summary-details">
                <div className="detail-item">
                  <User size={16} />
                  <span>Customer: {selectedBooking.customerName}</span>
                </div>
                <div className="detail-item">
                  <Users size={16} />
                  <span>Therapist: {selectedBooking.therapistName}</span>
                </div>
                <div className="detail-item">
                  <Calendar size={16} />
                  <span>Date: {new Date(selectedBooking.date).toLocaleDateString()}</span>
                </div>
                <div className="detail-item">
                  <Clock size={16} />
                  <span>Time: {selectedBooking.time} ({selectedBooking.duration} min)</span>
                </div>
                <div className="detail-item">
                  <DollarSign size={16} />
                  <span>Amount: £{selectedBooking.amount}</span>
                </div>
              </div>
            </div>

            <div className="booking-actions">
              <Button variant="secondary" onClick={() => setShowBookingDetails(false)}>
                Close
              </Button>
              {selectedBooking.status === 'pending' && (
                <>
                  <Button 
                    variant="danger"
                    onClick={() => {
                      handleRejectBooking(selectedBooking.id);
                      setShowBookingDetails(false);
                    }}
                  >
                    Reject
                  </Button>
                  <Button 
                    variant="success"
                    onClick={() => {
                      handleApproveBooking(selectedBooking.id);
                      setShowBookingDetails(false);
                    }}
                  >
                    Approve
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default CenterOverview;