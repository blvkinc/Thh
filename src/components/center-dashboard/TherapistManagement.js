import React, { useState } from 'react';
import { 
  Users, 
  Plus, 
  Search, 
  Filter, 
  Star, 
  Calendar, 
  DollarSign, 
  Clock,
  Mail,
  Phone,
  MapPin,
  Award,
  TrendingUp
} from 'lucide-react';
import './TherapistManagement.css';

const TherapistManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedTherapist, setSelectedTherapist] = useState(null);

  const therapists = [
    {
      id: 1,
      name: 'Dr. Emily Chen',
      email: 'emily.chen@wellness.com',
      phone: '+1 (555) 123-4567',
      specialties: ['Deep Tissue Massage', 'Sports Therapy', 'Aromatherapy'],
      rating: 4.9,
      totalBookings: 156,
      monthlyEarnings: 8500,
      availability: 'Available',
      joinDate: '2023-01-15',
      certifications: ['Licensed Massage Therapist', 'Sports Medicine Certified'],
      avatar: '/api/placeholder/60/60',
      status: 'active'
    },
    {
      id: 2,
      name: 'Lisa Rodriguez',
      email: 'lisa.rodriguez@wellness.com',
      phone: '+1 (555) 234-5678',
      specialties: ['Acupuncture', 'Traditional Chinese Medicine', 'Pain Management'],
      rating: 4.8,
      totalBookings: 142,
      monthlyEarnings: 7200,
      availability: 'Busy',
      joinDate: '2023-03-20',
      certifications: ['Licensed Acupuncturist', 'TCM Practitioner'],
      avatar: '/api/placeholder/60/60',
      status: 'active'
    },
    {
      id: 3,
      name: 'Mark Thompson',
      email: 'mark.thompson@wellness.com',
      phone: '+1 (555) 345-6789',
      specialties: ['Physical Therapy', 'Rehabilitation', 'Exercise Therapy'],
      rating: 4.7,
      totalBookings: 98,
      monthlyEarnings: 6800,
      availability: 'Available',
      joinDate: '2023-06-10',
      certifications: ['Doctor of Physical Therapy', 'Orthopedic Specialist'],
      avatar: '/api/placeholder/60/60',
      status: 'active'
    },
    {
      id: 4,
      name: 'Sarah Williams',
      email: 'sarah.williams@wellness.com',
      phone: '+1 (555) 456-7890',
      specialties: ['Yoga Therapy', 'Meditation', 'Stress Management'],
      rating: 4.9,
      totalBookings: 89,
      monthlyEarnings: 5400,
      availability: 'Off Duty',
      joinDate: '2023-08-05',
      certifications: ['Certified Yoga Instructor', 'Mindfulness Coach'],
      avatar: '/api/placeholder/60/60',
      status: 'inactive'
    }
  ];

  const getAvailabilityColor = (availability) => {
    switch (availability) {
      case 'Available': return '#10b981';
      case 'Busy': return '#f59e0b';
      case 'Off Duty': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const filteredTherapists = therapists.filter(therapist => {
    const matchesSearch = therapist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         therapist.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesFilter = filterStatus === 'all' || therapist.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="therapist-management">
      <div className="management-header">
        <div className="header-left">
          <h1>Therapist Management</h1>
          <p>Manage your wellness center's therapists and practitioners</p>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            <Filter size={20} />
            Export
          </button>
          <button className="btn-primary">
            <Plus size={20} />
            Add Therapist
          </button>
        </div>
      </div>

      <div className="management-stats">
        <div className="stat-card">
          <div className="stat-icon">
            <Users size={24} />
          </div>
          <div className="stat-content">
            <h3>Total Therapists</h3>
            <p className="stat-number">{therapists.length}</p>
            <span className="stat-change positive">+2 this month</span>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">
            <Calendar size={24} />
          </div>
          <div className="stat-content">
            <h3>Active Bookings</h3>
            <p className="stat-number">485</p>
            <span className="stat-change positive">+12% vs last month</span>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">
            <DollarSign size={24} />
          </div>
          <div className="stat-content">
            <h3>Total Earnings</h3>
            <p className="stat-number">$27,900</p>
            <span className="stat-change positive">+8% vs last month</span>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">
            <Star size={24} />
          </div>
          <div className="stat-content">
            <h3>Avg Rating</h3>
            <p className="stat-number">4.8</p>
            <span className="stat-change positive">+0.2 vs last month</span>
          </div>
        </div>
      </div>

      <div className="management-controls">
        <div className="search-box">
          <Search size={20} />
          <input 
            type="text" 
            placeholder="Search therapists..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <select 
          value={filterStatus} 
          onChange={(e) => setFilterStatus(e.target.value)}
          className="status-filter"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <div className="therapists-grid">
        {filteredTherapists.map(therapist => (
          <div key={therapist.id} className="therapist-card">
            <div className="therapist-header">
              <div className="therapist-avatar">
                <img src={therapist.avatar} alt={therapist.name} />
                <div 
                  className="availability-indicator"
                  style={{ backgroundColor: getAvailabilityColor(therapist.availability) }}
                ></div>
              </div>
              <div className="therapist-info">
                <h3>{therapist.name}</h3>
                <p className="availability">{therapist.availability}</p>
                <div className="rating">
                  <Star size={16} fill="#fbbf24" color="#fbbf24" />
                  <span>{therapist.rating}</span>
                </div>
              </div>
            </div>

            <div className="therapist-contact">
              <div className="contact-item">
                <Mail size={16} />
                <span>{therapist.email}</span>
              </div>
              <div className="contact-item">
                <Phone size={16} />
                <span>{therapist.phone}</span>
              </div>
            </div>

            <div className="therapist-specialties">
              <h4>Specialties</h4>
              <div className="specialties-list">
                {therapist.specialties.map((specialty, index) => (
                  <span key={index} className="specialty-tag">{specialty}</span>
                ))}
              </div>
            </div>

            <div className="therapist-stats">
              <div className="stat-item">
                <Calendar size={16} />
                <span>{therapist.totalBookings} bookings</span>
              </div>
              <div className="stat-item">
                <DollarSign size={16} />
                <span>${therapist.monthlyEarnings.toLocaleString()}/month</span>
              </div>
            </div>

            <div className="therapist-actions">
              <button 
                className="btn-outline"
                onClick={() => setSelectedTherapist(therapist)}
              >
                View Details
              </button>
              <button className="btn-primary">Schedule</button>
            </div>
          </div>
        ))}
      </div>

      {selectedTherapist && (
        <div className="therapist-modal-overlay" onClick={() => setSelectedTherapist(null)}>
          <div className="therapist-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedTherapist.name}</h2>
              <button 
                className="close-btn"
                onClick={() => setSelectedTherapist(null)}
              >
                ×
              </button>
            </div>
            
            <div className="modal-content">
              <div className="therapist-profile">
                <img src={selectedTherapist.avatar} alt={selectedTherapist.name} />
                <div className="profile-info">
                  <h3>{selectedTherapist.name}</h3>
                  <p className="join-date">Joined {new Date(selectedTherapist.joinDate).toLocaleDateString()}</p>
                  <div className="rating-large">
                    <Star size={20} fill="#fbbf24" color="#fbbf24" />
                    <span>{selectedTherapist.rating} Rating</span>
                  </div>
                </div>
              </div>

              <div className="modal-sections">
                <div className="section">
                  <h4>Contact Information</h4>
                  <div className="contact-details">
                    <div className="contact-item">
                      <Mail size={16} />
                      <span>{selectedTherapist.email}</span>
                    </div>
                    <div className="contact-item">
                      <Phone size={16} />
                      <span>{selectedTherapist.phone}</span>
                    </div>
                  </div>
                </div>

                <div className="section">
                  <h4>Certifications</h4>
                  <div className="certifications-list">
                    {selectedTherapist.certifications.map((cert, index) => (
                      <div key={index} className="certification-item">
                        <Award size={16} />
                        <span>{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="section">
                  <h4>Performance Metrics</h4>
                  <div className="metrics-grid">
                    <div className="metric-item">
                      <Calendar size={20} />
                      <div>
                        <span className="metric-value">{selectedTherapist.totalBookings}</span>
                        <span className="metric-label">Total Bookings</span>
                      </div>
                    </div>
                    <div className="metric-item">
                      <DollarSign size={20} />
                      <div>
                        <span className="metric-value">${selectedTherapist.monthlyEarnings.toLocaleString()}</span>
                        <span className="metric-label">Monthly Earnings</span>
                      </div>
                    </div>
                    <div className="metric-item">
                      <TrendingUp size={20} />
                      <div>
                        <span className="metric-value">95%</span>
                        <span className="metric-label">Client Satisfaction</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TherapistManagement;