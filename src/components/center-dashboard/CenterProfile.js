import React, { useState } from 'react';
import { 
  User, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Camera, 
  Edit3, 
  Save, 
  X,
  Star,
  Users,
  Calendar,
  Award,
  Globe,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';
import './CenterProfile.css';

const CenterProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('general');
  
  const [centerData, setCenterData] = useState({
    name: 'Serenity Wellness Center',
    description: 'A premier wellness destination offering comprehensive holistic health services including massage therapy, acupuncture, yoga, and meditation in a peaceful, healing environment.',
    address: '123 Wellness Boulevard, Harmony City, HC 12345',
    phone: '+1 (555) 123-4567',
    email: 'info@serenitywellness.com',
    website: 'www.serenitywellness.com',
    hours: {
      monday: '8:00 AM - 8:00 PM',
      tuesday: '8:00 AM - 8:00 PM',
      wednesday: '8:00 AM - 8:00 PM',
      thursday: '8:00 AM - 8:00 PM',
      friday: '8:00 AM - 6:00 PM',
      saturday: '9:00 AM - 5:00 PM',
      sunday: 'Closed'
    },
    socialMedia: {
      instagram: '@serenitywellness',
      facebook: 'Serenity Wellness Center',
      twitter: '@serenity_wellness'
    },
    services: [
      'Deep Tissue Massage',
      'Swedish Massage',
      'Acupuncture',
      'Aromatherapy',
      'Physical Therapy',
      'Yoga Classes',
      'Meditation Sessions',
      'Reiki Healing'
    ],
    amenities: [
      'Relaxation Lounge',
      'Steam Room',
      'Meditation Garden',
      'Herbal Tea Bar',
      'Parking Available',
      'Wheelchair Accessible'
    ],
    certifications: [
      'Licensed Wellness Facility',
      'State Health Department Certified',
      'Professional Massage Therapy Association Member',
      'Holistic Health Accreditation'
    ]
  });

  const [stats] = useState({
    totalClients: 1247,
    monthlyBookings: 342,
    averageRating: 4.8,
    totalReviews: 156,
    yearsInBusiness: 5
  });

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to backend
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset form data if needed
  };

  return (
    <div className="center-profile">
      <div className="profile-header">
        <div className="header-content">
          <div className="center-avatar">
            <img src="/api/placeholder/120/120" alt="Center Logo" />
            <button className="avatar-edit-btn">
              <Camera size={16} />
            </button>
          </div>
          
          <div className="center-info">
            <div className="info-header">
              <h1>{centerData.name}</h1>
              <div className="header-actions">
                {!isEditing ? (
                  <button className="btn-primary" onClick={() => setIsEditing(true)}>
                    <Edit3 size={16} />
                    Edit Profile
                  </button>
                ) : (
                  <div className="edit-actions">
                    <button className="btn-secondary" onClick={handleCancel}>
                      <X size={16} />
                      Cancel
                    </button>
                    <button className="btn-primary" onClick={handleSave}>
                      <Save size={16} />
                      Save Changes
                    </button>
                  </div>
                )}
              </div>
            </div>
            
            <div className="center-rating">
              <div className="rating-display">
                <Star size={20} fill="#fbbf24" color="#fbbf24" />
                <span className="rating-value">{stats.averageRating}</span>
                <span className="rating-count">({stats.totalReviews} reviews)</span>
              </div>
              <div className="business-years">
                <Award size={16} />
                <span>{stats.yearsInBusiness} years in business</span>
              </div>
            </div>
            
            <p className="center-description">
              {isEditing ? (
                <textarea 
                  value={centerData.description}
                  onChange={(e) => setCenterData({...centerData, description: e.target.value})}
                  rows={3}
                />
              ) : (
                centerData.description
              )}
            </p>
          </div>
        </div>

        <div className="profile-stats">
          <div className="stat-item">
            <Users size={24} />
            <div>
              <span className="stat-value">{stats.totalClients.toLocaleString()}</span>
              <span className="stat-label">Total Clients</span>
            </div>
          </div>
          <div className="stat-item">
            <Calendar size={24} />
            <div>
              <span className="stat-value">{stats.monthlyBookings}</span>
              <span className="stat-label">Monthly Bookings</span>
            </div>
          </div>
          <div className="stat-item">
            <Star size={24} />
            <div>
              <span className="stat-value">{stats.averageRating}</span>
              <span className="stat-label">Average Rating</span>
            </div>
          </div>
        </div>
      </div>

      <div className="profile-navigation">
        <button 
          className={`nav-tab ${activeTab === 'general' ? 'active' : ''}`}
          onClick={() => setActiveTab('general')}
        >
          General Info
        </button>
        <button 
          className={`nav-tab ${activeTab === 'services' ? 'active' : ''}`}
          onClick={() => setActiveTab('services')}
        >
          Services & Amenities
        </button>
        <button 
          className={`nav-tab ${activeTab === 'hours' ? 'active' : ''}`}
          onClick={() => setActiveTab('hours')}
        >
          Hours & Contact
        </button>
        <button 
          className={`nav-tab ${activeTab === 'social' ? 'active' : ''}`}
          onClick={() => setActiveTab('social')}
        >
          Social Media
        </button>
      </div>

      <div className="profile-content">
        {activeTab === 'general' && (
          <div className="general-info">
            <div className="info-section">
              <h3>Basic Information</h3>
              <div className="info-grid">
                <div className="info-item">
                  <label>Center Name</label>
                  {isEditing ? (
                    <input 
                      type="text" 
                      value={centerData.name}
                      onChange={(e) => setCenterData({...centerData, name: e.target.value})}
                    />
                  ) : (
                    <span>{centerData.name}</span>
                  )}
                </div>
                
                <div className="info-item">
                  <label>Website</label>
                  {isEditing ? (
                    <input 
                      type="url" 
                      value={centerData.website}
                      onChange={(e) => setCenterData({...centerData, website: e.target.value})}
                    />
                  ) : (
                    <a href={`https://${centerData.website}`} target="_blank" rel="noopener noreferrer">
                      {centerData.website}
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="info-section">
              <h3>Contact Information</h3>
              <div className="contact-grid">
                <div className="contact-item">
                  <MapPin size={20} />
                  <div>
                    <label>Address</label>
                    {isEditing ? (
                      <textarea 
                        value={centerData.address}
                        onChange={(e) => setCenterData({...centerData, address: e.target.value})}
                        rows={2}
                      />
                    ) : (
                      <span>{centerData.address}</span>
                    )}
                  </div>
                </div>
                
                <div className="contact-item">
                  <Phone size={20} />
                  <div>
                    <label>Phone</label>
                    {isEditing ? (
                      <input 
                        type="tel" 
                        value={centerData.phone}
                        onChange={(e) => setCenterData({...centerData, phone: e.target.value})}
                      />
                    ) : (
                      <span>{centerData.phone}</span>
                    )}
                  </div>
                </div>
                
                <div className="contact-item">
                  <Mail size={20} />
                  <div>
                    <label>Email</label>
                    {isEditing ? (
                      <input 
                        type="email" 
                        value={centerData.email}
                        onChange={(e) => setCenterData({...centerData, email: e.target.value})}
                      />
                    ) : (
                      <span>{centerData.email}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="info-section">
              <h3>Certifications & Accreditations</h3>
              <div className="certifications-list">
                {centerData.certifications.map((cert, index) => (
                  <div key={index} className="certification-item">
                    <Award size={16} />
                    <span>{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="services-info">
            <div className="info-section">
              <h3>Services Offered</h3>
              <div className="services-grid">
                {centerData.services.map((service, index) => (
                  <div key={index} className="service-tag">
                    {service}
                  </div>
                ))}
              </div>
            </div>

            <div className="info-section">
              <h3>Amenities & Facilities</h3>
              <div className="amenities-grid">
                {centerData.amenities.map((amenity, index) => (
                  <div key={index} className="amenity-item">
                    <div className="amenity-icon">✓</div>
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'hours' && (
          <div className="hours-info">
            <div className="info-section">
              <h3>Business Hours</h3>
              <div className="hours-grid">
                {Object.entries(centerData.hours).map(([day, hours]) => (
                  <div key={day} className="hours-item">
                    <span className="day-name">{day.charAt(0).toUpperCase() + day.slice(1)}</span>
                    {isEditing ? (
                      <input 
                        type="text" 
                        value={hours}
                        onChange={(e) => setCenterData({
                          ...centerData, 
                          hours: {...centerData.hours, [day]: e.target.value}
                        })}
                      />
                    ) : (
                      <span className="hours-time">{hours}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'social' && (
          <div className="social-info">
            <div className="info-section">
              <h3>Social Media Presence</h3>
              <div className="social-grid">
                <div className="social-item">
                  <Instagram size={24} />
                  <div>
                    <label>Instagram</label>
                    {isEditing ? (
                      <input 
                        type="text" 
                        value={centerData.socialMedia.instagram}
                        onChange={(e) => setCenterData({
                          ...centerData, 
                          socialMedia: {...centerData.socialMedia, instagram: e.target.value}
                        })}
                      />
                    ) : (
                      <span>{centerData.socialMedia.instagram}</span>
                    )}
                  </div>
                </div>
                
                <div className="social-item">
                  <Facebook size={24} />
                  <div>
                    <label>Facebook</label>
                    {isEditing ? (
                      <input 
                        type="text" 
                        value={centerData.socialMedia.facebook}
                        onChange={(e) => setCenterData({
                          ...centerData, 
                          socialMedia: {...centerData.socialMedia, facebook: e.target.value}
                        })}
                      />
                    ) : (
                      <span>{centerData.socialMedia.facebook}</span>
                    )}
                  </div>
                </div>
                
                <div className="social-item">
                  <Twitter size={24} />
                  <div>
                    <label>Twitter</label>
                    {isEditing ? (
                      <input 
                        type="text" 
                        value={centerData.socialMedia.twitter}
                        onChange={(e) => setCenterData({
                          ...centerData, 
                          socialMedia: {...centerData.socialMedia, twitter: e.target.value}
                        })}
                      />
                    ) : (
                      <span>{centerData.socialMedia.twitter}</span>
                    )}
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

export default CenterProfile;