import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Clock, 
  Edit, 
  Trash2,
  Ban,
  CheckCircle,
  AlertTriangle,
  Building,
  Briefcase,
  Globe,
  Star
} from 'lucide-react';
import Button from '../shared/Button';
import Modal from '../shared/Modal';
import './UserDetails.css';

const UserDetails = ({ user, onEdit, onClose }) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showSuspendModal, setShowSuspendModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    try {
      // API call to delete user
      console.log('Deleting user:', user.id);
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      setShowDeleteModal(false);
      onClose();
    } catch (error) {
      console.error('Error deleting user:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSuspend = async () => {
    setLoading(true);
    try {
      // API call to suspend user
      console.log('Suspending user:', user.id);
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      setShowSuspendModal(false);
      onClose();
    } catch (error) {
      console.error('Error suspending user:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <CheckCircle size={16} className="status-icon active" />;
      case 'inactive':
        return <Clock size={16} className="status-icon inactive" />;
      case 'pending':
        return <AlertTriangle size={16} className="status-icon pending" />;
      case 'suspended':
        return <Ban size={16} className="status-icon suspended" />;
      default:
        return null;
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'customer':
        return <User size={20} />;
      case 'practitioner':
        return <Briefcase size={20} />;
      case 'center':
        return <Building size={20} />;
      default:
        return <User size={20} />;
    }
  };

  return (
    <div className="user-details">
      {/* User Header */}
      <div className="user-header">
        <div className="user-avatar-large">
          {user.avatar ? (
            <img src={user.avatar} alt={user.name} />
          ) : (
            <div className="avatar-placeholder-large">
              {user.name.charAt(0)}
            </div>
          )}
        </div>
        
        <div className="user-header-info">
          <div className="user-title-section">
            <h2 className="user-name">{user.name}</h2>
            <div className="user-type-badge">
              {getTypeIcon(user.type)}
              <span>{user.type.charAt(0).toUpperCase() + user.type.slice(1)}</span>
            </div>
          </div>
          
          <div className="user-status">
            {getStatusIcon(user.status)}
            <span className={`status-text ${user.status}`}>
              {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
            </span>
          </div>
          
          <div className="user-meta">
            <span className="meta-item">
              <Calendar size={14} />
              Joined {new Date(user.joinDate).toLocaleDateString()}
            </span>
            <span className="meta-item">
              <Clock size={14} />
              Last active {user.lastActive}
            </span>
          </div>
        </div>

        <div className="user-actions">
          <Button
            variant="secondary"
            size="small"
            icon={Edit}
            onClick={onEdit}
          >
            Edit
          </Button>
          
          {user.status !== 'suspended' && (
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

      {/* User Details Sections */}
      <div className="details-sections">
        {/* Contact Information */}
        <div className="details-section">
          <h3 className="section-title">Contact Information</h3>
          <div className="info-grid">
            <div className="info-item">
              <Mail size={16} className="info-icon" />
              <div className="info-content">
                <span className="info-label">Email</span>
                <span className="info-value">{user.email}</span>
              </div>
            </div>
            
            <div className="info-item">
              <Phone size={16} className="info-icon" />
              <div className="info-content">
                <span className="info-label">Phone</span>
                <span className="info-value">{user.phone || 'Not provided'}</span>
              </div>
            </div>
            
            <div className="info-item">
              <MapPin size={16} className="info-icon" />
              <div className="info-content">
                <span className="info-label">Location</span>
                <span className="info-value">{user.location || 'Not provided'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Type Specific Information */}
        {user.type === 'practitioner' && (
          <div className="details-section">
            <h3 className="section-title">Professional Information</h3>
            <div className="info-grid">
              <div className="info-item">
                <Briefcase size={16} className="info-icon" />
                <div className="info-content">
                  <span className="info-label">Specialization</span>
                  <span className="info-value">{user.specialization || 'Not specified'}</span>
                </div>
              </div>
              
              <div className="info-item">
                <Star size={16} className="info-icon" />
                <div className="info-content">
                  <span className="info-label">Experience</span>
                  <span className="info-value">{user.experience || 'Not specified'} years</span>
                </div>
              </div>
              
              <div className="info-item full-width">
                <div className="info-content">
                  <span className="info-label">Qualifications</span>
                  <span className="info-value">{user.qualifications || 'Not provided'}</span>
                </div>
              </div>
              
              {user.bio && (
                <div className="info-item full-width">
                  <div className="info-content">
                    <span className="info-label">Bio</span>
                    <span className="info-value">{user.bio}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {user.type === 'center' && (
          <div className="details-section">
            <h3 className="section-title">Center Information</h3>
            <div className="info-grid">
              <div className="info-item">
                <Building size={16} className="info-icon" />
                <div className="info-content">
                  <span className="info-label">Practitioners</span>
                  <span className="info-value">{user.practitioners || 0}</span>
                </div>
              </div>
              
              {user.website && (
                <div className="info-item">
                  <Globe size={16} className="info-icon" />
                  <div className="info-content">
                    <span className="info-label">Website</span>
                    <a href={user.website} target="_blank" rel="noopener noreferrer" className="info-link">
                      {user.website}
                    </a>
                  </div>
                </div>
              )}
              
              {user.description && (
                <div className="info-item full-width">
                  <div className="info-content">
                    <span className="info-label">Description</span>
                    <span className="info-value">{user.description}</span>
                  </div>
                </div>
              )}
              
              {user.services && user.services.length > 0 && (
                <div className="info-item full-width">
                  <div className="info-content">
                    <span className="info-label">Services</span>
                    <div className="services-tags">
                      {user.services.map((service, index) => (
                        <span key={index} className="service-tag">
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Activity Statistics */}
        <div className="details-section">
          <h3 className="section-title">Activity Statistics</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-value">
                {user.type === 'customer' ? user.bookings : 
                 user.type === 'practitioner' ? user.bookings : 
                 user.practitioners}
              </div>
              <div className="stat-label">
                {user.type === 'customer' ? 'Bookings' : 
                 user.type === 'practitioner' ? 'Sessions' : 
                 'Practitioners'}
              </div>
            </div>
            
            <div className="stat-item">
              <div className="stat-value">
                {Math.floor(Math.random() * 50) + 10}
              </div>
              <div className="stat-label">Days Active</div>
            </div>
            
            {user.type === 'practitioner' && (
              <div className="stat-item">
                <div className="stat-value">4.8</div>
                <div className="stat-label">Rating</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete User"
        size="small"
      >
        <div className="confirmation-modal">
          <div className="confirmation-icon danger">
            <Trash2 size={24} />
          </div>
          <div className="confirmation-content">
            <h3>Are you sure?</h3>
            <p>
              This action cannot be undone. This will permanently delete the user account
              and remove all associated data.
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
              Delete User
            </Button>
          </div>
        </div>
      </Modal>

      {/* Suspend Confirmation Modal */}
      <Modal
        isOpen={showSuspendModal}
        onClose={() => setShowSuspendModal(false)}
        title="Suspend User"
        size="small"
      >
        <div className="confirmation-modal">
          <div className="confirmation-icon warning">
            <Ban size={24} />
          </div>
          <div className="confirmation-content">
            <h3>Suspend User Account?</h3>
            <p>
              This will temporarily disable the user's account. They won't be able to
              log in or access the platform until the suspension is lifted.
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
              Suspend User
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default UserDetails;