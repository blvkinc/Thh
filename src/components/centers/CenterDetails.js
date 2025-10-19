import React, { useState } from 'react';
import { 
  Building, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Globe,
  Star,
  Users,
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
import './CenterDetails.css';

const CenterDetails = ({ center, onEdit, onApprove, onClose }) => {
  const [showSuspendModal, setShowSuspendModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSuspend = async () => {
    setLoading(true);
    try {
      console.log('Suspending center:', center.id);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setShowSuspendModal(false);
      onClose();
    } catch (error) {
      console.error('Error suspending center:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      console.log('Deleting center:', center.id);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setShowDeleteModal(false);
      onClose();
    } catch (error) {
      console.error('Error deleting center:', error);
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
    <div className="center-details">
      {/* Header */}
      <div className="center-header">
        <div className="center-avatar-section">
          <div className="center-avatar-large">
            {center.logo ? (
              <img src={center.logo} alt={center.name} />
            ) : (
              <div className="avatar-placeholder-large">
                <Building size={32} />
              </div>
            )}
            {center.verified && (
              <div className="verified-badge-large">
                <CheckCircle size={16} />
              </div>
            )}
          </div>
          
          <div className="center-header-info">
            <div className="center-title-section">
              <h2 className="center-name">{center.name}</h2>
              <div className="center-location-badge">
                <MapPin size={14} />
                {center.city}, {center.country}
              </div>
            </div>
            
            <div className="center-rating">
              <Star size={16} fill="#fbbf24" color="#fbbf24" />
              <span className="rating-value">{center.rating}</span>
              <span className="rating-practitioners">({center.totalPractitioners} practitioners)</span>
            </div>
            
            <div className="center-status">
              {getStatusIcon(center.status)}
              <span className={`status-text ${center.status}`}>
                {center.status.charAt(0).toUpperCase() + center.status.slice(1)}
              </span>
            </div>
            
            <div className="center-meta">
              <span className="meta-item">
                <Calendar size={14} />
                Joined {new Date(center.joinDate).toLocaleDateString()}
              </span>
              <span className="meta-item">
                <Clock size={14} />
                Last active {center.lastActive}
              </span>
              <span className="meta-item">
                <User size={14} />
                Contact: {center.contactPerson}
              </span>
            </div>
          </div>

          <div className="center-actions">
            <Button
              variant="secondary"
              size="small"
              icon={Edit}
              onClick={onEdit}
            >
              Edit
            </Button>
            
            {center.status === 'pending' && (
              <Button
                variant="success"
                size="small"
                icon={CheckCircle}
                onClick={onApprove}
              >
                Approve
              </Button>
            )}
            
            {center.status === 'active' && (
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
                <span className="info-value">{center.email}</span>
              </div>
            </div>
            
            <div className="info-item">
              <Phone size={16} className="info-icon" />
              <div className="info-content">
                <span className="info-label">Phone</span>
                <span className="info-value">{center.phone}</span>
              </div>
            </div>
            
            <div className="info-item">
              <MapPin size={16} className="info-icon" />
              <div className="info-content">
                <span className="info-label">Address</span>
                <span className="info-value">{center.address}</span>
              </div>
            </div>
            
            {center.website && (
              <div className="info-item">
                <Globe size={16} className="info-icon" />
                <div className="info-content">
                  <span className="info-label">Website</span>
                  <a href={center.website} target="_blank" rel="noopener noreferrer" className="info-link">
                    {center.website}
                  </a>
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
              <div className="metric-value">{center.totalPractitioners}</div>
              <div className="metric-label">Practitioners</div>
            </div>
            
            <div className="metric-item">
              <div className="metric-value">£{center.monthlyRevenue.toLocaleString()}</div>
              <div className="metric-label">Monthly Revenue</div>
            </div>
            
            <div className="metric-item">
              <div className="metric-value">{center.rating}</div>
              <div className="metric-label">Average Rating</div>
            </div>
            
            <div className="metric-item">
              <div className="metric-value">95%</div>
              <div className="metric-label">Satisfaction Rate</div>
            </div>
          </div>
        </div>

        {/* Description */}
        {center.description && (
          <div className="details-section full-width">
            <h3 className="section-title">About</h3>
            <div className="description-content">
              <p>{center.description}</p>
            </div>
          </div>
        )}

        {/* Services */}
        <div className="details-section">
          <h3 className="section-title">Services Offered</h3>
          <div className="services-list">
            {center.services.map((service, index) => (
              <div key={index} className="service-tag">
                {service}
              </div>
            ))}
          </div>
        </div>

        {/* Social Media Links */}
        {center.socialMedia && Object.values(center.socialMedia).some(link => link) && (
          <div className="details-section">
            <h3 className="section-title">Social Media</h3>
            <div className="social-media-links">
              {center.socialMedia.facebook && (
                <a href={center.socialMedia.facebook} target="_blank" rel="noopener noreferrer" className="social-link facebook">
                  <Globe size={16} />
                  Facebook
                </a>
              )}
              {center.socialMedia.instagram && (
                <a href={center.socialMedia.instagram} target="_blank" rel="noopener noreferrer" className="social-link instagram">
                  <Globe size={16} />
                  Instagram
                </a>
              )}
              {center.socialMedia.twitter && (
                <a href={center.socialMedia.twitter} target="_blank" rel="noopener noreferrer" className="social-link twitter">
                  <Globe size={16} />
                  Twitter
                </a>
              )}
              {center.socialMedia.linkedin && (
                <a href={center.socialMedia.linkedin} target="_blank" rel="noopener noreferrer" className="social-link linkedin">
                  <Globe size={16} />
                  LinkedIn
                </a>
              )}
              {center.socialMedia.youtube && (
                <a href={center.socialMedia.youtube} target="_blank" rel="noopener noreferrer" className="social-link youtube">
                  <Globe size={16} />
                  YouTube
                </a>
              )}
              {center.socialMedia.tiktok && (
                <a href={center.socialMedia.tiktok} target="_blank" rel="noopener noreferrer" className="social-link tiktok">
                  <Globe size={16} />
                  TikTok
                </a>
              )}
            </div>
          </div>
        )}

        {/* Facilities */}
        <div className="details-section">
          <h3 className="section-title">Facilities & Amenities</h3>
          <div className="facilities-list">
            {center.facilities.map((facility, index) => (
              <div key={index} className="facility-item">
                <CheckCircle size={14} className="facility-icon" />
                <span>{facility}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Operating Hours */}
        <div className="details-section full-width">
          <h3 className="section-title">Operating Hours</h3>
          <div className="hours-grid">
            {Object.entries(center.operatingHours).map(([day, hours]) => (
              <div key={day} className="hours-item">
                <span className="hours-day">
                  {day.charAt(0).toUpperCase() + day.slice(1)}
                </span>
                <span className="hours-time">
                  {hours || 'Closed'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Services */}
        {center.additionalServices && center.additionalServices.length > 0 && (
          <div className="details-section full-width">
            <h3 className="section-title">Additional Services</h3>
            <div className="additional-services-list">
              {center.additionalServices.map((service, index) => (
                <div key={index} className="additional-service-tag">
                  {service}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Rooms & Spaces */}
        {center.roomsAndSpaces && center.roomsAndSpaces.length > 0 && (
          <div className="details-section full-width">
            <h3 className="section-title">Rooms & Spaces</h3>
            <div className="rooms-grid">
              {center.roomsAndSpaces.map((room, index) => (
                <div key={index} className="room-card">
                  <div className="room-header">
                    <h4 className="room-name">{room.name}</h4>
                    {room.capacity && (
                      <span className="room-capacity">
                        <Users size={14} />
                        {room.capacity} people
                      </span>
                    )}
                  </div>
                  {room.description && (
                    <p className="room-description">{room.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Classes & Workshops */}
        {center.classesWorkshops && center.classesWorkshops.length > 0 && (
          <div className="details-section full-width">
            <h3 className="section-title">Classes & Workshops</h3>
            <div className="classes-grid">
              {center.classesWorkshops.map((classItem, index) => (
                <div key={index} className="class-card">
                  <div className="class-header">
                    <h4 className="class-name">{classItem.name}</h4>
                    {classItem.price && (
                      <span className="class-price">£{classItem.price}</span>
                    )}
                  </div>
                  <div className="class-details">
                    {classItem.instructor && (
                      <div className="class-instructor">
                        <User size={14} />
                        {classItem.instructor}
                      </div>
                    )}
                    {classItem.duration && (
                      <div className="class-duration">
                        <Clock size={14} />
                        {classItem.duration} minutes
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Documents */}
        <div className="details-section full-width">
          <h3 className="section-title">Documents & Verification</h3>
          <div className="documents-list">
            {center.documents.map((doc, index) => (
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
        title="Suspend Wellness Center"
        size="small"
      >
        <div className="confirmation-modal">
          <div className="confirmation-icon warning">
            <Ban size={24} />
          </div>
          <div className="confirmation-content">
            <h3>Suspend {center.name}?</h3>
            <p>
              This will temporarily disable the wellness center's account. They won't be able to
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
              Suspend Center
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Wellness Center"
        size="small"
      >
        <div className="confirmation-modal">
          <div className="confirmation-icon danger">
            <Trash2 size={24} />
          </div>
          <div className="confirmation-content">
            <h3>Are you sure?</h3>
            <p>
              This action cannot be undone. This will permanently delete the wellness center's
              account and remove all associated data including practitioner relationships and booking history.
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
              Delete Center
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default CenterDetails;