import React, { useState } from 'react';
import { Calendar, Clock, User, MapPin, Filter, Search, Plus } from 'lucide-react';
import './BookingCalendar.css';

const BookingCalendar = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('day'); // day, week, month
  const [filterStatus, setFilterStatus] = useState('all');

  const bookings = [
    {
      id: 1,
      clientName: 'Sarah Johnson',
      therapist: 'Dr. Emily Chen',
      service: 'Deep Tissue Massage',
      time: '09:00 AM',
      duration: '60 min',
      status: 'confirmed',
      room: 'Room A',
      price: 120
    },
    {
      id: 2,
      clientName: 'Michael Brown',
      therapist: 'Lisa Rodriguez',
      service: 'Acupuncture Session',
      time: '10:30 AM',
      duration: '45 min',
      status: 'pending',
      room: 'Room B',
      price: 90
    },
    {
      id: 3,
      clientName: 'Emma Davis',
      therapist: 'Dr. Emily Chen',
      service: 'Aromatherapy',
      time: '02:00 PM',
      duration: '90 min',
      status: 'confirmed',
      room: 'Room C',
      price: 150
    },
    {
      id: 4,
      clientName: 'James Wilson',
      therapist: 'Mark Thompson',
      service: 'Physical Therapy',
      time: '03:30 PM',
      duration: '60 min',
      status: 'completed',
      room: 'Room A',
      price: 100
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return '#10b981';
      case 'pending': return '#f59e0b';
      case 'completed': return '#6b7280';
      case 'cancelled': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const filteredBookings = bookings.filter(booking => 
    filterStatus === 'all' || booking.status === filterStatus
  );

  return (
    <div className="booking-calendar">
      <div className="calendar-header">
        <div className="header-left">
          <h1>Booking Calendar</h1>
          <p>Manage your center's appointments and schedule</p>
        </div>
        <div className="header-actions">
          <button className="btn-primary">
            <Plus size={20} />
            New Booking
          </button>
        </div>
      </div>

      <div className="calendar-controls">
        <div className="view-controls">
          <button 
            className={`view-btn ${viewMode === 'day' ? 'active' : ''}`}
            onClick={() => setViewMode('day')}
          >
            Day
          </button>
          <button 
            className={`view-btn ${viewMode === 'week' ? 'active' : ''}`}
            onClick={() => setViewMode('week')}
          >
            Week
          </button>
          <button 
            className={`view-btn ${viewMode === 'month' ? 'active' : ''}`}
            onClick={() => setViewMode('month')}
          >
            Month
          </button>
        </div>

        <div className="filter-controls">
          <div className="search-box">
            <Search size={20} />
            <input type="text" placeholder="Search bookings..." />
          </div>
          <select 
            value={filterStatus} 
            onChange={(e) => setFilterStatus(e.target.value)}
            className="status-filter"
          >
            <option value="all">All Status</option>
            <option value="confirmed">Confirmed</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="calendar-content">
        <div className="date-navigation">
          <button className="nav-btn">‹</button>
          <h2>{selectedDate.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</h2>
          <button className="nav-btn">›</button>
        </div>

        <div className="bookings-list">
          {filteredBookings.map(booking => (
            <div key={booking.id} className="booking-card">
              <div className="booking-time">
                <Clock size={16} />
                <span>{booking.time}</span>
                <span className="duration">({booking.duration})</span>
              </div>
              
              <div className="booking-details">
                <div className="booking-main">
                  <h3>{booking.service}</h3>
                  <div className="booking-participants">
                    <div className="client">
                      <User size={16} />
                      <span>{booking.clientName}</span>
                    </div>
                    <div className="therapist">
                      <span>with {booking.therapist}</span>
                    </div>
                  </div>
                </div>
                
                <div className="booking-meta">
                  <div className="room">
                    <MapPin size={16} />
                    <span>{booking.room}</span>
                  </div>
                  <div className="price">${booking.price}</div>
                </div>
              </div>

              <div className="booking-status">
                <span 
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(booking.status) }}
                >
                  {booking.status}
                </span>
              </div>

              <div className="booking-actions">
                <button className="action-btn">View</button>
                <button className="action-btn">Edit</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BookingCalendar;