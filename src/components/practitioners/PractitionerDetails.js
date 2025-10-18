import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Award, 
  Star,
  Calendar,
  Clock,
  DollarSign,
  Edit,
  CheckCircle,
  Ban,
  Trash2,
  FileText,
  Download,
  Eye
} from 'lucide-react';
import Button from '../shared/Button';
import Modal from '../shared/Modal';
import './PractitionerDetails.css';

const PractitionerDetails = ({ practitioner, onEdit, onApprove, onClose }) => {
  const [showSuspendModal, setShowSuspendModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSuspend = async () => {
    setLoading(true);
    try {
      console.log('Suspending practitioner:', practitioner.id);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setShowSuspendModal(false);
      onClose();
    } catch (error) {
      console.error('Error suspending practitioner:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      console.log('Deleting practitioner:', practitioner.id);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setShowDeleteModal(false);
      onClose();
    } catch (error) {
      console.error('Error deleting practitioner:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <CheckCircle size={16} className="status-icon active" />;
      case 'pending':
        return <Clock size={16} className="status-icon pending" />;
      case 'inactive':
        return <Clock size={16} className="status-icon inactive" />;
      case 'suspended':
        return <Ban size={16} className="status-icon suspended" />;
      default:
        return null;
    }
  };

  const getDocumentStatusIcon = (status) => {
    switch (status) {
      case 'verified':
        return <CheckCircle size={14} className="doc-status verified" />;
      case 'pending':
        return <Clock size={14} className="doc-status pending" />;
      case 'expired':
        return <Ban size={14} className="doc-status expired" />;
      default:
        return null;
    }
  };

  return (
    <div className="practitioner-details">
      {/* Header */}
      <div className="practitioner-header">
        <div className="practitioner-avatar-section">
          <div className="practitioner-avatar-large">
            {practitioner.avatar ? (
              <img src={practitioner.avatar} alt={practitioner.name} />
            ) : (
              <div className="avatar-placeholder-large">
                {practitioner.name.charAt(0)}
              </div>
            )}
            {practitioner.verified && (
              <div className="verified-badge-large">
                <CheckCircle size={16} />
              </div>
            )}
          </div>
          
          <div className="practitioner-header-info">
            <div className="practitioner-title-section">
              <h2 className="practitioner-name">{practitioner.name}</h2>
              <div className="practitioner-specialization-badge">
                {practitioner.specialization}
              </div>
            </div>
            
            <div className="practitioner-rating">
              <Star size={16} fill="#fbbf24" color="#fbbf24" />
              <span className="rating-value">{practitioner.rating}</span>
              <span className="rating-count">({practitioner.totalSessions} sessions)</span>
            </div>
            
            <div className="practitioner-status">
              {getStatusIcon(practitioner.status)}
              <span className={`status-text ${practitioner.status}`}>
                {practitioner.status.charAt(0).toUpperCase() + practitioner.status.slice(1)}
              </span>
            </div>
            
            <div className="practitioner-meta">
              <span className="meta-item">
                <Calendar size={14} />
                Joined {new Date(practitioner.joinDate).toLocaleDateString()}
              </span>
              <span className="meta-item">
                <Clock size={14} />
                Last active {practitioner.lastActive}
              </span>
              <span className="meta-item">
                <MapPin size={14} />
                {practitioner.location}
              </span>
            </div>
          </div>

          <div className="practitioner-actions">
            <Button
              variant="secondary"
              size="small"
              icon={Edit}
              onClick={onEdit}
            >
              Edit
            </Button>
            
            {practitioner.status === 'pending' && (
              <Button
                variant="success"
                size="small"
                icon={CheckCircle}
                onClick={onApprove}
              >
                Approve
              </Button>
            )}
            
            {practitioner.status === 'active' && (
              <Button
                variant="warning"
                size="small"
                icon={Ban}
                onClick={() => setShowSuspendModal(true)}
              >
                Suspend
              </Button>
            )}
            
            <Button
              variant="danger"
              size="small"
              icon={Trash2}
              onClick={() => setShowDeleteModal(true)}
            >
              Delete
            </Button>
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="details-grid">
        {/* Contact Information */}
        <div className="details-section">
          <h3 className="section-title">Contact Information</h3>
          <div className="info-items">
            <div className="info-item">
              <Mail size={16} className="info-icon" />
              <div className="info-content">
                <span className="info-label">Email</span>
                <span className="info-value">{practitioner.email}</span>
              </div>
            </div>
            
            <div className="info-item">
              <Phone size={16} className="info-icon" />
              <div className="info-content">
                <span className="info-label">Phone</span>
                <span className="info-value">{practitioner.phone}</span>
              </div>
            </div>
            
            <div className="info-item">
              <MapPin size={16} className="info-icon" />
              <div className="info-content">
                <span className="info-label">Location</span>
                <span className="info-value">{practitioner.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Professional Information */}
        <div className="details-section">
          <h3 className="section-title">Professional Information</h3>
          <div className="info-items">
            <div className="info-item">
              <Award size={16} className="info-icon" />
              <div className="info-content">
                <span className="info-label">Experience</span>
                <span className="info-value">{practitioner.experience} years</span>
              </div>
            </div>
            
            <div className="info-item">
              <User size={16} className="info-icon" />
              <div className="info-content">
                <span className="info-label">Center Affiliation</span>
                <span className="info-value">{practitioner.centerAffiliation}</span>
              </div>
            </div>
            
            <div className="info-item full-width">
              <div className="info-content">
                <span className="info-label">Qualifications</span>
                <span className="info-value">{practitioner.qualifications}</span>
              </div>
            </div>
            
            {practitioner.bio && (
              <div className="info-item full-width">
                <div className="info-content">
                  <span className="info-label">Bio</span>
                  <span className="info-value">{practitioner.bio}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="details-section">
          <h3 className="section-title">Performance Metrics</h3>
          <div className="metrics-grid">
            <div className="metric-item">
              <div className="metric-value">{practitioner.totalSessions}</div>
              <div className="metric-label">Total Sessions</div>
            </div>
            
            <div className="metric-item">
              <div className="metric-value">£{practitioner.monthlyEarnings.toLocaleString()}</div>
              <div className="metric-label">Monthly Earnings</div>
            </div>
            
            <div className="metric-item">
              <div className="metric-value">{practitioner.rating}</div>
              <div className="metric-label">Average Rating</div>
            </div>
            
            <div className="metric-item">
              <div className="metric-value">92%</div>
              <div className="metric-label">Completion Rate</div>
            </div>
          </div>
        </div>

        {/* Services */}
        <div className="details-section">
          <h3 className="section-title">Services Offered</h3>
          <div className="services-list">
            {practitioner.services.map((service, index) => (
              <div key={index} className="service-item">
                <div className="service-info">
                  <div className="service-name">{service.name}</div>
                  <div className="service-details">
                    <span className="service-price">
                      <DollarSign size={12} />
                      £{service.price}
                    </span>
                    <span className="service-duration">
                      <Clock size={12} />
                      {service.duration} min
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Availability */}
        <div className="details-section">
          <h3 className="section-title">Availability</h3>
          <div className="availability-list">
            {Object.entries(practitioner.availability).map(([day, hours]) => (
              <div key={day} className="availability-item">
                <span className="availability-day">
                  {day.charAt(0).toUpperCase() + day.slice(1)}
                </span>
                <span className="availability-hours">
                  {hours || 'Closed'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Documents */}
        <div className="details-section">
          <h3 className="section-title">Documents & Verification</h3>
          <div className="documents-list">
            {practitioner.documents.map((doc, index) => (
              <div key={index} className="document-item">
                <div className="document-info">
                  <FileText size={16} className="document-icon" />
                  <div className="document-details">
                    <div className="document-name">{doc.name}</div>
                    <div className="document-date">
                      Uploaded: {new Date(doc.uploadDate).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="document-status">
                  {getDocumentStatusIcon(doc.status)}
                  <span className={`status-label ${doc.status}`}>
                    {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                  </span>
                </div>
                <div className="document-actions">
                  <Button
                    variant="ghost"
                    size="small"
                    icon={Eye}
                  >
                    View
                  </Button>
                  <Button
                    variant="ghost"
                    size="small"
                    icon={Download}
                  >
                    Download
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Suspend Confirmation Modal */}
      <Modal
        isOpen={showSuspendModal}
        onClose={() => setShowSuspendModal(false)}
        title="Suspend Practitioner"
        size="small"
      >
        <div className="confirmation-modal">
          <div className="confirmation-icon warning">
            <Ban size={24} />
          </div>
          <div className="confirmation-content">
            <h3>Suspend {practitioner.name}?</h3>
            <p>
              This will temporarily disable the practitioner's account. They won't be able to
              accept new bookings or access the platform until the suspension is lifted.
            </p>
          </div>
          <div className="confirmation-actions">
            <Button
              variant="secondary"
              onClick={() => setShowSuspendModal(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              variant="warning"
              onClick={handleSuspend}
              loading={loading}
            >
              Suspend Practitioner
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Practitioner"
        size="small"
      >
        <div className="confirmation-modal">
          <div className="confirmation-icon danger">
            <Trash2 size={24} />
          </div>
          <div className="confirmation-content">
            <h3>Are you sure?</h3>
            <p>
              This action cannot be undone. This will permanently delete the practitioner's
              account and remove all associated data including booking history.
            </p>
          </div>
          <div className="confirmation-actions">
            <Button
              variant="secondary"
              onClick={() => setShowDeleteModal(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleDelete}
              loading={loading}
            >
              Delete Practitioner
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default PractitionerDetails;