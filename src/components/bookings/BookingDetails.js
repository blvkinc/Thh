import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  User, 
  MapPin, 
  DollarSign, 
  Phone,
  Mail,
  FileText,
  CheckCircle,
  XCircle,
  AlertTriangle,
  MessageSquare,
  Edit
} from 'lucide-react';
import Button from '../shared/Button';
import Modal from '../shared/Modal';
import './BookingDetails.css';

const BookingDetails = ({ booking, onClose }) => {
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showRefundModal, setShowRefundModal] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleApprove = async () => {
    setLoading(true);
    try {
      console.log('Approving booking:', booking.id);
      await new Promise(resolve => setTimeout(resolve, 1000));
      onClose();
    } catch (error) {
      console.error('Error approving booking:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async () => {
    setLoading(true);
    try {
      console.log('Cancelling booking:', booking.id);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setShowCancelModal(false);
      onClose();
    } catch (error) {
      console.error('Error cancelling booking:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefund = async () => {
    setLoading(true);
    try {
      console.log('Processing refund for booking:', booking.id);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setShowRefundModal(false);
      onClose();
    } catch (error) {
      console.error('Error processing refund:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async () => {
    setLoading(true);
    try {
      console.log('Sending message:', message);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setShowMessageModal(false);
      setMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle size={20} className="status-icon confirmed" />;
      case 'pending':
        return <Clock size={20} className="status-icon pending" />;
      case 'cancelled':
        return <XCircle size={20} className="status-icon cancelled" />;
      case 'completed':
        return <CheckCircle size={20} className="status-icon completed" />;
      case 'disputed':
        return <AlertTriangle size={20} className="status-icon disputed" />;
      default:
        return null;
    }
  };

  const getStatusActions = () => {
    switch (booking.status) {
      case 'pending':
        return (
          <>
            <Button
              variant="success"
              onClick={handleApprove}
              loading={loading}
            >
              Approve Booking
            </Button>
            <Button
              variant="danger"
              onClick={() => setShowCancelModal(true)}
            >
              Reject Booking
            </Button>
          </>
        );
      case 'confirmed':
        return (
          <>
            <Button
              variant="secondary"
              icon={Edit}
            >
              Modify Booking
            </Button>
            <Button
              variant="danger"
              onClick={() => setShowCancelModal(true)}
            >
              Cancel Booking
            </Button>
          </>
        );
      case 'disputed':
        return (
          <>
            <Button
              variant="warning"
              onClick={() => setShowRefundModal(true)}
            >
              Process Refund
            </Button>
            <Button
              variant="secondary"
              icon={MessageSquare}
              onClick={() => setShowMessageModal(true)}
            >
              Contact Customer
            </Button>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="booking-details">
      {/* Booking Header */}
      <div className="booking-header">
        <div className="booking-id-section">
          <h2 className="booking-id">Booking {booking.id}</h2>
          <div className="booking-status-display">
            {getStatusIcon(booking.status)}
            <span className={`status-text ${booking.status}`}>
              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
            </span>
          </div>
        </div>
        
        <div className="booking-actions">
          {getStatusActions()}
        </div>
      </div>

      {/* Booking Details Grid */}
      <div className="details-grid">
        {/* Customer Information */}
        <div className="details-section">
          <h3 className="section-title">Customer Information</h3>
          <div className="info-items">
            <div className="info-item">
              <User size={16} className="info-icon" />
              <div className="info-content">
                <span className="info-label">Customer Name</span>
                <span className="info-value">{booking.customerName}</span>
              </div>
            </div>
            
            <div className="info-item">
              <Mail size={16} className="info-icon" />
              <div className="info-content">
                <span className="info-label">Email</span>
                <span className="info-value">{booking.customerEmail}</span>
              </div>
            </div>
            
            <div className="info-item">
              <Phone size={16} className="info-icon" />
              <div className="info-content">
                <span className="info-label">Phone</span>
                <span className="info-value">{booking.customerPhone || 'Not provided'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Service Information */}
        <div className="details-section">
          <h3 className="section-title">Service Information</h3>
          <div className="info-items">
            <div className="info-item">
              <FileText size={16} className="info-icon" />
              <div className="info-content">
                <span className="info-label">Service</span>
                <span className="info-value">{booking.service}</span>
              </div>
            </div>
            
            <div className="info-item">
              <User size={16} className="info-icon" />
              <div className="info-content">
                <span className="info-label">Practitioner</span>
                <span className="info-value">{booking.practitionerName}</span>
              </div>
            </div>
            
            <div className="info-item">
              <MapPin size={16} className="info-icon" />
              <div className="info-content">
                <span className="info-label">Center</span>
                <span className="info-value">{booking.centerName}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Appointment Details */}
        <div className="details-section">
          <h3 className="section-title">Appointment Details</h3>
          <div className="info-items">
            <div className="info-item">
              <Calendar size={16} className="info-icon" />
              <div className="info-content">
                <span className="info-label">Date</span>
                <span className="info-value">
                  {new Date(booking.date).toLocaleDateString('en-GB', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              </div>
            </div>
            
            <div className="info-item">
              <Clock size={16} className="info-icon" />
              <div className="info-content">
                <span className="info-label">Time</span>
                <span className="info-value">{booking.time}</span>
              </div>
            </div>
            
            <div className="info-item">
              <Clock size={16} className="info-icon" />
              <div className="info-content">
                <span className="info-label">Duration</span>
                <span className="info-value">{booking.duration} minutes</span>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Information */}
        <div className="details-section">
          <h3 className="section-title">Payment Information</h3>
          <div className="info-items">
            <div className="info-item">
              <DollarSign size={16} className="info-icon" />
              <div className="info-content">
                <span className="info-label">Amount</span>
                <span className="info-value">£{booking.amount.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="info-item">
              <CheckCircle size={16} className="info-icon" />
              <div className="info-content">
                <span className="info-label">Payment Status</span>
                <span className={`payment-status ${booking.paymentStatus}`}>
                  {booking.paymentStatus.charAt(0).toUpperCase() + booking.paymentStatus.slice(1)}
                </span>
              </div>
            </div>
            
            <div className="info-item">
              <Calendar size={16} className="info-icon" />
              <div className="info-content">
                <span className="info-label">Booked On</span>
                <span className="info-value">
                  {new Date(booking.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notes Section */}
      {booking.notes && (
        <div className="notes-section">
          <h3 className="section-title">Notes</h3>
          <div className="notes-content">
            <p>{booking.notes}</p>
          </div>
        </div>
      )}

      {/* Cancel Confirmation Modal */}
      <Modal
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        title="Cancel Booking"
        size="small"
      >
        <div className="confirmation-modal">
          <div className="confirmation-icon danger">
            <XCircle size={24} />
          </div>
          <div className="confirmation-content">
            <h3>Cancel this booking?</h3>
            <p>
              This action will cancel the booking and notify the customer and practitioner.
              {booking.paymentStatus === 'paid' && ' A refund may need to be processed separately.'}
            </p>
          </div>
          <div className="confirmation-actions">
            <Button
              variant="secondary"
              onClick={() => setShowCancelModal(false)}
              disabled={loading}
            >
              Keep Booking
            </Button>
            <Button
              variant="danger"
              onClick={handleCancel}
              loading={loading}
            >
              Cancel Booking
            </Button>
          </div>
        </div>
      </Modal>

      {/* Refund Modal */}
      <Modal
        isOpen={showRefundModal}
        onClose={() => setShowRefundModal(false)}
        title="Process Refund"
        size="small"
      >
        <div className="confirmation-modal">
          <div className="confirmation-icon warning">
            <DollarSign size={24} />
          </div>
          <div className="confirmation-content">
            <h3>Process refund for £{booking.amount.toFixed(2)}?</h3>
            <p>
              This will process a full refund to the customer's original payment method.
              The booking status will be updated to cancelled.
            </p>
          </div>
          <div className="confirmation-actions">
            <Button
              variant="secondary"
              onClick={() => setShowRefundModal(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              variant="warning"
              onClick={handleRefund}
              loading={loading}
            >
              Process Refund
            </Button>
          </div>
        </div>
      </Modal>

      {/* Message Modal */}
      <Modal
        isOpen={showMessageModal}
        onClose={() => setShowMessageModal(false)}
        title="Contact Customer"
        size="medium"
      >
        <div className="message-modal">
          <div className="message-form">
            <label className="message-label">
              Message to {booking.customerName}
            </label>
            <textarea
              className="message-textarea"
              rows={6}
              placeholder="Type your message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
          <div className="message-actions">
            <Button
              variant="secondary"
              onClick={() => setShowMessageModal(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleSendMessage}
              loading={loading}
              disabled={!message.trim()}
            >
              Send Message
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default BookingDetails;