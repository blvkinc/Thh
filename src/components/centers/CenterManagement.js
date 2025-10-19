import React, { useState } from 'react';
import { 
  Building, 
  Plus, 
  Search, 
  Filter, 
  Download,
  Eye,
  Edit,
  Ban,
  CheckCircle,
  Star,
  Users,
  MapPin,
  Phone,
  Mail,
  Globe,
  Clock
} from 'lucide-react';
import DataTable from '../shared/DataTable';
import Button from '../shared/Button';
import Modal from '../shared/Modal';
import CenterForm from './CenterForm';
import CenterDetails from './CenterDetails';
import CenterApproval from './CenterApproval';
import './CenterManagement.css';

const CenterManagement = () => {
  const [selectedCenter, setSelectedCenter] = useState(null);
  const [showCenterForm, setShowCenterForm] = useState(false);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock centers data
  const centers = [
    {
      id: 1,
      name: 'Wellness Hub London',
      contactPerson: 'James Wilson',
      email: 'contact@wellnesshub.co.uk',
      phone: '+44 20 7123 4567',
      address: '123 Wellness Street, London, UK',
      city: 'London',
      country: 'United Kingdom',
      website: 'https://wellnesshub.co.uk',
      description: 'Premier wellness center offering comprehensive holistic healing services in the heart of London.',
      status: 'active',
      rating: 4.7,
      totalPractitioners: 8,
      monthlyRevenue: 25400,
      joinDate: '2023-09-15',
      lastActive: '1 hour ago',
      logo: null,
      verified: true,
      services: [
        'Acupuncture',
        'Massage Therapy',
        'Yoga Classes',
        'Meditation',
        'Nutrition Counseling'
      ],
      facilities: [
        'Private Treatment Rooms',
        'Group Class Studio',
        'Reception Area',
        'Parking Available',
        'Wheelchair Accessible'
      ],
      operatingHours: {
        monday: '08:00-20:00',
        tuesday: '08:00-20:00',
        wednesday: '08:00-20:00',
        thursday: '08:00-20:00',
        friday: '08:00-18:00',
        saturday: '09:00-17:00',
        sunday: '10:00-16:00'
      },
      documents: [
        { type: 'business_license', name: 'Business License', status: 'verified', uploadDate: '2023-09-10' },
        { type: 'insurance', name: 'Liability Insurance', status: 'verified', uploadDate: '2023-09-11' },
        { type: 'health_permit', name: 'Health Department Permit', status: 'verified', uploadDate: '2023-09-12' }
      ],
      socialMedia: {
        facebook: 'https://facebook.com/wellnesshublondon',
        instagram: 'https://instagram.com/wellnesshublondon',
        twitter: 'https://twitter.com/wellnesshublondon',
        linkedin: 'https://linkedin.com/company/wellnesshublondon',
        youtube: '',
        tiktok: ''
      },
      additionalServices: [
        'Spa Services',
        'Corporate Wellness Programs',
        'Online Consultations'
      ],
      roomsAndSpaces: [
        { name: 'Main Treatment Room', capacity: '1', description: 'Private room for individual treatments' },
        { name: 'Group Yoga Studio', capacity: '20', description: 'Large studio with mirrors and yoga equipment' },
        { name: 'Meditation Room', capacity: '12', description: 'Quiet space for meditation and mindfulness practices' }
      ],
      classesWorkshops: [
        { name: 'Beginner Yoga', instructor: 'Sarah Mitchell', duration: '60', price: '25' },
        { name: 'Mindfulness Workshop', instructor: 'Dr. James Wilson', duration: '90', price: '35' },
        { name: 'Stress Management', instructor: 'Lisa Chen', duration: '45', price: '20' }
      ]
    },
    {
      id: 2,
      name: 'Mindful Therapy Center',
      contactPerson: 'Sarah Thompson',
      email: 'info@mindfultherapy.com',
      phone: '+44 161 234 5678',
      address: '456 Healing Avenue, Manchester, UK',
      city: 'Manchester',
      country: 'United Kingdom',
      website: 'https://mindfultherapy.com',
      description: 'Specialized center focusing on mental wellness and mindfulness practices.',
      status: 'pending',
      rating: 4.5,
      totalPractitioners: 5,
      monthlyRevenue: 0,
      joinDate: '2024-02-08',
      lastActive: '2 days ago',
      logo: null,
      verified: false,
      services: [
        'Meditation Therapy',
        'Counseling',
        'Mindfulness Training',
        'Stress Management'
      ],
      facilities: [
        'Meditation Rooms',
        'Counseling Offices',
        'Quiet Garden',
        'Tea Room'
      ],
      operatingHours: {
        monday: '09:00-18:00',
        tuesday: '09:00-18:00',
        wednesday: '09:00-18:00',
        thursday: '09:00-18:00',
        friday: '09:00-17:00',
        saturday: '10:00-15:00',
        sunday: 'Closed'
      },
      documents: [
        { type: 'business_license', name: 'Business License', status: 'pending', uploadDate: '2024-02-05' },
        { type: 'insurance', name: 'Liability Insurance', status: 'verified', uploadDate: '2024-02-06' },
        { type: 'health_permit', name: 'Health Department Permit', status: 'pending', uploadDate: '2024-02-07' }
      ],
      socialMedia: {
        facebook: '',
        instagram: 'https://instagram.com/mindfultherapy',
        twitter: '',
        linkedin: 'https://linkedin.com/company/mindfultherapy',
        youtube: '',
        tiktok: ''
      },
      additionalServices: [
        'Online Consultations',
        'Mental Health Support'
      ],
      roomsAndSpaces: [
        { name: 'Meditation Room', capacity: '8', description: 'Peaceful room for meditation sessions' },
        { name: 'Counseling Office', capacity: '2', description: 'Private office for one-on-one counseling' }
      ],
      classesWorkshops: [
        { name: 'Group Meditation', instructor: 'Dr. Lisa Anderson', duration: '45', price: '15' },
        { name: 'Stress Relief Workshop', instructor: 'Sarah Thompson', duration: '120', price: '40' }
      ]
    },
    {
      id: 3,
      name: 'Holistic Health Center',
      contactPerson: 'Michael Brown',
      email: 'contact@holistichealth.co.uk',
      phone: '+44 121 345 6789',
      address: '789 Natural Way, Birmingham, UK',
      city: 'Birmingham',
      country: 'United Kingdom',
      website: 'https://holistichealth.co.uk',
      description: 'Comprehensive holistic health center with a wide range of natural healing modalities.',
      status: 'inactive',
      rating: 4.3,
      totalPractitioners: 12,
      monthlyRevenue: 0,
      joinDate: '2023-06-20',
      lastActive: '3 weeks ago',
      logo: null,
      verified: true,
      services: [
        'Naturopathy',
        'Homeopathy',
        'Herbal Medicine',
        'Reflexology',
        'Aromatherapy'
      ],
      facilities: [
        'Treatment Rooms',
        'Herbal Dispensary',
        'Consultation Rooms',
        'Relaxation Area'
      ],
      operatingHours: {
        monday: 'Closed',
        tuesday: 'Closed',
        wednesday: 'Closed',
        thursday: 'Closed',
        friday: 'Closed',
        saturday: 'Closed',
        sunday: 'Closed'
      },
      documents: [
        { type: 'business_license', name: 'Business License', status: 'verified', uploadDate: '2023-06-15' },
        { type: 'insurance', name: 'Liability Insurance', status: 'expired', uploadDate: '2023-06-16' },
        { type: 'health_permit', name: 'Health Department Permit', status: 'verified', uploadDate: '2023-06-17' }
      ],
      socialMedia: {
        facebook: 'https://facebook.com/holistichealthcenter',
        instagram: '',
        twitter: '',
        linkedin: '',
        youtube: 'https://youtube.com/c/holistichealthcenter',
        tiktok: ''
      },
      additionalServices: [
        'Detox Programs',
        'Weight Management',
        'Senior Care Programs'
      ],
      roomsAndSpaces: [
        { name: 'Treatment Room 1', capacity: '1', description: 'Individual treatment room' },
        { name: 'Treatment Room 2', capacity: '1', description: 'Individual treatment room' },
        { name: 'Herbal Dispensary', capacity: '3', description: 'Area for herbal consultations and dispensing' }
      ],
      classesWorkshops: [
        { name: 'Herbal Medicine Workshop', instructor: 'Dr. Michael Brown', duration: '180', price: '75' },
        { name: 'Natural Healing Seminar', instructor: 'Dr. Sarah Green', duration: '240', price: '95' }
      ]
    }
  ];

  const columns = [
    {
      key: 'name',
      title: 'Wellness Center',
      sortable: true,
      render: (value, row) => (
        <div className="center-cell">
          <div className="center-avatar">
            {row.logo ? (
              <img src={row.logo} alt={row.name} />
            ) : (
              <div className="avatar-placeholder">
                <Building size={20} />
              </div>
            )}
            {row.verified && (
              <div className="verified-badge">
                <CheckCircle size={12} />
              </div>
            )}
          </div>
          <div className="center-info">
            <div className="center-name">{value}</div>
            <div className="center-contact">{row.contactPerson}</div>
            <div className="center-location">
              <MapPin size={12} />
              {row.city}, {row.country}
            </div>
          </div>
        </div>
      )
    },
    {
      key: 'totalPractitioners',
      title: 'Practitioners',
      sortable: true,
      render: (value) => (
        <div className="practitioners-cell">
          <Users size={14} />
          {value}
        </div>
      )
    },
    {
      key: 'rating',
      title: 'Rating',
      sortable: true,
      render: (value) => (
        <div className="rating-cell">
          <div className="rating-value">
            <Star size={14} fill="#fbbf24" color="#fbbf24" />
            {value}
          </div>
        </div>
      )
    },
    {
      key: 'monthlyRevenue',
      title: 'Monthly Revenue',
      sortable: true,
      render: (value) => (
        <div className="revenue-cell">
          £{value.toLocaleString()}
        </div>
      )
    },
    {
      key: 'status',
      title: 'Status',
      sortable: true,
      render: (value) => (
        <span className={`center-status ${value}`}>
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </span>
      )
    },
    {
      key: 'lastActive',
      title: 'Last Active',
      sortable: false,
      render: (value) => (
        <div className="last-active">
          <Clock size={12} />
          {value}
        </div>
      )
    }
  ];

  const filteredCenters = centers.filter(center => {
    const matchesStatus = filterStatus === 'all' || center.status === filterStatus;
    const matchesSearch = center.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         center.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         center.city.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleCreateCenter = () => {
    setSelectedCenter(null);
    setShowCenterForm(true);
  };

  const handleEditCenter = (center) => {
    setSelectedCenter(center);
    setShowCenterForm(true);
  };

  const handleViewCenter = (center) => {
    setSelectedCenter(center);
  };

  const handleApproveCenter = (center) => {
    setSelectedCenter(center);
    setShowApprovalModal(true);
  };

  const getCenterStats = () => {
    const total = centers.length;
    const active = centers.filter(c => c.status === 'active').length;
    const pending = centers.filter(c => c.status === 'pending').length;
    const inactive = centers.filter(c => c.status === 'inactive').length;
    const totalRevenue = centers.reduce((sum, c) => sum + c.monthlyRevenue, 0);
    const totalPractitioners = centers.reduce((sum, c) => sum + c.totalPractitioners, 0);
    
    return { total, active, pending, inactive, totalRevenue, totalPractitioners };
  };

  const stats = getCenterStats();

  return (
    <div className="center-management">
      {/* Header */}
      <div className="management-header">
        <div className="header-content">
          <h1 className="page-title">Wellness Centers Management</h1>
          <p className="page-subtitle">
            Manage wellness centers, approvals, and partnerships
          </p>
        </div>
        <div className="header-actions">
          <Button
            variant="secondary"
            icon={Download}
          >
            Export
          </Button>
          <Button
            variant="primary"
            icon={Plus}
            onClick={handleCreateCenter}
          >
            Add Center
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="center-stats">
        <div className="stat-card total">
          <div className="stat-icon">
            <Building size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total Centers</div>
          </div>
        </div>

        <div className="stat-card active">
          <div className="stat-icon">
            <CheckCircle size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.active}</div>
            <div className="stat-label">Active</div>
          </div>
        </div>

        <div className="stat-card pending">
          <div className="stat-icon">
            <Clock size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.pending}</div>
            <div className="stat-label">Pending Approval</div>
          </div>
          {stats.pending > 0 && (
            <Button
              variant="ghost"
              size="small"
              onClick={() => setFilterStatus('pending')}
            >
              Review
            </Button>
          )}
        </div>

        <div className="stat-card practitioners">
          <div className="stat-icon">
            <Users size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalPractitioners}</div>
            <div className="stat-label">Total Practitioners</div>
          </div>
        </div>

        <div className="stat-card revenue">
          <div className="stat-icon">
            <Star size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">£{stats.totalRevenue.toLocaleString()}</div>
            <div className="stat-label">Monthly Revenue</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="management-filters">
        <div className="search-section">
          <div className="search-input-wrapper">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder="Search centers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        <div className="filter-section">
          <Filter size={16} className="filter-icon" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Centers Table */}
      <div className="centers-table">
        <DataTable
          data={filteredCenters}
          columns={columns}
          searchable={false}
          filterable={false}
          exportable={true}
          selectable={true}
          onRowClick={handleViewCenter}
          actions={[
            {
              label: 'View',
              icon: Eye,
              onClick: handleViewCenter
            },
            {
              label: 'Edit',
              icon: Edit,
              onClick: handleEditCenter
            },
            {
              label: 'Approve',
              icon: CheckCircle,
              onClick: handleApproveCenter,
              condition: (row) => row.status === 'pending'
            },
            {
              label: 'Suspend',
              icon: Ban,
              onClick: (row) => console.log('Suspend', row),
              condition: (row) => row.status === 'active'
            }
          ]}
        />
      </div>

      {/* Center Form Modal */}
      <Modal
        isOpen={showCenterForm}
        onClose={() => setShowCenterForm(false)}
        title={selectedCenter ? 'Edit Wellness Center' : 'Add New Wellness Center'}
        size="extra-large"
      >
        <CenterForm
          center={selectedCenter}
          onSubmit={(data) => {
            console.log('Center data:', data);
            setShowCenterForm(false);
          }}
          onCancel={() => setShowCenterForm(false)}
        />
      </Modal>

      {/* Center Details Modal */}
      <Modal
        isOpen={!!selectedCenter && !showCenterForm && !showApprovalModal}
        onClose={() => setSelectedCenter(null)}
        title="Wellness Center Details"
        size="extra-large"
      >
        {selectedCenter && (
          <CenterDetails
            center={selectedCenter}
            onEdit={() => {
              setShowCenterForm(true);
            }}
            onApprove={() => {
              setShowApprovalModal(true);
            }}
            onClose={() => setSelectedCenter(null)}
          />
        )}
      </Modal>

      {/* Approval Modal */}
      <Modal
        isOpen={showApprovalModal}
        onClose={() => setShowApprovalModal(false)}
        title="Wellness Center Approval"
        size="large"
      >
        {selectedCenter && (
          <CenterApproval
            center={selectedCenter}
            onApprove={(data) => {
              console.log('Approving center:', data);
              setShowApprovalModal(false);
              setSelectedCenter(null);
            }}
            onReject={(reason) => {
              console.log('Rejecting center:', reason);
              setShowApprovalModal(false);
              setSelectedCenter(null);
            }}
            onCancel={() => setShowApprovalModal(false)}
          />
        )}
      </Modal>
    </div>
  );
};

export default CenterManagement;