import React, { useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  User, 
  MapPin, 
  DollarSign, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  Filter,
  Download,
  Eye
} from 'lucide-react';
import DataTable from '../components/shared/DataTable';
import Button from '../components/shared/Button';
import Modal from '../components/shared/Modal';
import BookingDetails from '../components/bookings/BookingDetails';
import './BookingsPage.css';

const BookingsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  // Mock booking data
  const bookings = [
    {
      id: 'BK001',
      customerName: 'Sarah Johnson',
      customerEmail: 'sarah.johnson@email.com',
      practitionerName: 'Dr. Michael Chen',
      centerName: 'Wellness Hub London',
      service: 'Acupuncture Session',
      date: '2024-02-15',
      time: '14:00',
      duration: 60,
      status: 'confirmed',
      amount: 85.00,
      paymentStatus: 'paid',
      notes: 'First time customer, needs consultation',
      createdAt: '2024-02-10T10:30:00Z'
    },
    {
      id: 'BK002',
      customerName: 'Emma Wilson',
      customerEmail: 'emma.wilson@gmail.com',
      practitionerName: 'Dr. Lisa Anderson',
      centerName: 'Mindful Therapy Center',
      service: 'Meditation Therapy',
      date: '2024-02-16',
      time: '10:30',
      duration: 90,
      status: 'pending',
      amount: 120.00,
      paymentStatus: 'pending',
      notes: 'Recurring customer, anxiety management',
      createdAt: '2024-02-12T15:45:00Z'
    },
    {
      id: 'BK003',
      customerName: 'James Brown',
      customerEmail: 'james.brown@email.com',
      practitionerName: 'Dr. Sarah Thompson',
      centerName: 'Holistic Health Center',
      service: 'Massage Therapy',
      date: '2024-02-14',
      time: '16:00',
      duration: 60,
      status: 'cancelled',
      amount: 75.00,
      paymentStatus: 'refunded',
      notes: 'Customer cancelled due to illness',
      createdAt: '2024-02-08T09:15:00Z'
    },
    {
      id: 'BK004',
      customerName: 'Anna Taylor',
      customerEmail: 'anna.taylor@email.com',
      practitionerName: 'Dr. Michael Chen',
      centerName: 'Wellness Hub London',
      service: 'Acupuncture Session',
      date: '2024-02-17',
      time: '11:00',
      duration: 60,
      status: 'completed',
      amount: 85.00,
      paymentStatus: 'paid',
      notes: 'Follow-up session, good progress',
      createdAt: '2024-02-13T14:20:00Z'
    },
    {
      id: 'BK005',
      customerName: 'Robert Wilson',
      customerEmail: 'robert.wilson@email.com',
      practitionerName: 'Dr. Lisa Anderson',
      centerName: 'Mindful Therapy Center',
      service: 'Counseling Session',
      date: '2024-02-15',
      time: '13:30',
      duration: 60,
      status: 'disputed',
      amount: 100.00,
      paymentStatus: 'disputed',
      notes: 'Customer complaint about service quality',
      createdAt: '2024-02-11T11:10:00Z'
    }
  ];

  const getFilteredBookings = () => {
    const pathType = location.pathname.split('/')[2];
    if (pathType === 'pending') return bookings.filter(b => b.status === 'pending');
    if (pathType === 'disputes') return bookings.filter(b => b.status === 'disputed');
    return bookings;
  };

  const columns = [
    {
      key: 'id',
      title: 'Booking ID',
      sortable: true,
      render: (value) => (
        <span className="booking-id">{value}</span>
      )
    },
    {
      key: 'customerName',
      title: 'Customer',
      sortable: true,
      render: (value, row) => (
        <div className="customer-cell">
          <div className="customer-info">
            <div className="customer-name">{value}</div>
            <div className="customer-email">{row.customerEmail}</div>
          </div>
        </div>
      )
    },
    {
      key: 'service',
      title: 'Service',
      sortable: true,
      render: (value, row) => (
        <div className="service-cell">
          <div className="service-name">{value}</div>
          <div className="service-provider">{row.practitionerName}</div>
          <div className="service-center">{row.centerName}</div>
        </div>
      )
    },
    {
      key: 'date',
      title: 'Date & Time',
      sortable: true,
      render: (value, row) => (
        <div className="datetime-cell">
          <div className="booking-date">
            <Calendar size={14} />
            {new Date(value).toLocaleDateString()}
          </div>
          <div className="booking-time">
            <Clock size={14} />
            {row.time} ({row.duration}min)
          </div>
        </div>
      )
    },
    {
      key: 'status',
      title: 'Status',
      sortable: true,
      render: (value) => (
        <span className={`booking-status ${value}`}>
          {getStatusIcon(value)}
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </span>
      )
    },
    {
      key: 'amount',
      title: 'Amount',
      sortable: true,
      render: (value, row) => (
        <div className="amount-cell">
          <div className="booking-amount">£{value.toFixed(2)}</div>
          <div className={`payment-status ${row.paymentStatus}`}>
            {row.paymentStatus}
          </div>
        </div>
      )
    }
  ];

  function getStatusIcon(status) {
    switch (status) {
      case 'confirmed':
        return <CheckCircle size={14} />;
      case 'pending':
        return <Clock size={14} />;
      case 'cancelled':
        return <XCircle size={14} />;
      case 'completed':
        return <CheckCircle size={14} />;
      case 'disputed':
        return <AlertTriangle size={14} />;
      default:
        return null;
    }
  }

  const handleBookingClick = (booking) => {
    setSelectedBooking(booking);
  };

  const handleExport = () => {
    console.log('Exporting bookings...');
  };

  const getBookingStats = () => {
    const confirmed = bookings.filter(b => b.status === 'confirmed').length;
    const pending = bookings.filter(b => b.status === 'pending').length;
    const disputed = bookings.filter(b => b.status === 'disputed').length;
    const completed = bookings.filter(b => b.status === 'completed').length;
    const totalRevenue = bookings
      .filter(b => b.paymentStatus === 'paid')
      .reduce((sum, b) => sum + b.amount, 0);
    
    return { confirmed, pending, disputed, completed, totalRevenue };
  };

  const stats = getBookingStats();

  return (
    <div className="bookings-page">
      <Routes>
        <Route path="/" element={
          <>
            <div className="page-header">
              <div className="header-content">
                <h1 className="page-title">Booking Management</h1>
                <p className="page-subtitle">
                  Manage all bookings, approvals, and disputes
                </p>
              </div>
              <div className="header-actions">
                <Button
                  variant="secondary"
                  icon={Filter}
                  onClick={() => setShowFilters(!showFilters)}
                >
                  Filters
                </Button>
                <Button
                  variant="secondary"
                  icon={Download}
                  onClick={handleExport}
                >
                  Export
                </Button>
              </div>
            </div>

            {/* Booking Stats */}
            <div className="booking-stats">
              <div className="stat-card confirmed">
                <div className="stat-icon">
                  <CheckCircle size={24} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stats.confirmed}</div>
                  <div className="stat-label">Confirmed</div>
                </div>
              </div>

              <div className="stat-card pending">
                <div className="stat-icon">
                  <Clock size={24} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stats.pending}</div>
                  <div className="stat-label">Pending</div>
                </div>
                <Button
                  variant="ghost"
                  size="small"
                  onClick={() => navigate('/bookings/pending')}
                >
                  Review
                </Button>
              </div>

              <div className="stat-card disputed">
                <div className="stat-icon">
                  <AlertTriangle size={24} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stats.disputed}</div>
                  <div className="stat-label">Disputed</div>
                </div>
                <Button
                  variant="ghost"
                  size="small"
                  onClick={() => navigate('/bookings/disputes')}
                >
                  Resolve
                </Button>
              </div>

              <div className="stat-card completed">
                <div className="stat-icon">
                  <CheckCircle size={24} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stats.completed}</div>
                  <div className="stat-label">Completed</div>
                </div>
              </div>

              <div className="stat-card revenue">
                <div className="stat-icon">
                  <DollarSign size={24} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">£{stats.totalRevenue.toFixed(0)}</div>
                  <div className="stat-label">Total Revenue</div>
                </div>
              </div>
            </div>

            {/* Bookings Table */}
            <div className="bookings-table-container">
              <DataTable
                data={getFilteredBookings()}
                columns={columns}
                searchable={true}
                filterable={true}
                exportable={true}
                selectable={true}
                onRowClick={handleBookingClick}
                onExport={handleExport}
              />
            </div>

            {/* Booking Details Modal */}
            <Modal
              isOpen={!!selectedBooking}
              onClose={() => setSelectedBooking(null)}
              title="Booking Details"
              size="large"
            >
              {selectedBooking && (
                <BookingDetails
                  booking={selectedBooking}
                  onClose={() => setSelectedBooking(null)}
                />
              )}
            </Modal>
          </>
        } />
        
        <Route path="/pending" element={
          <div>
            <div className="page-header">
              <div className="header-content">
                <h1 className="page-title">Pending Bookings</h1>
                <p className="page-subtitle">Bookings awaiting approval</p>
              </div>
            </div>
            <DataTable
              data={bookings.filter(b => b.status === 'pending')}
              columns={columns}
              searchable={true}
              onRowClick={handleBookingClick}
            />
          </div>
        } />
        
        <Route path="/disputes" element={
          <div>
            <div className="page-header">
              <div className="header-content">
                <h1 className="page-title">Disputed Bookings</h1>
                <p className="page-subtitle">Bookings with customer disputes</p>
              </div>
            </div>
            <DataTable
              data={bookings.filter(b => b.status === 'disputed')}
              columns={columns}
              searchable={true}
              onRowClick={handleBookingClick}
            />
          </div>
        } />
      </Routes>
    </div>
  );
};

export default BookingsPage;