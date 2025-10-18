import React, { useState } from 'react';
import { 
  UserCheck, 
  Plus, 
  Search, 
  Filter, 
  Download,
  Eye,
  Edit,
  Ban,
  CheckCircle,
  Star,
  Calendar,
  DollarSign,
  MapPin,
  Phone,
  Mail,
  Award,
  Clock
} from 'lucide-react';
import DataTable from '../shared/DataTable';
import Button from '../shared/Button';
import Modal from '../shared/Modal';
import PractitionerForm from './PractitionerForm';
import PractitionerDetails from './PractitionerDetails';
import PractitionerApproval from './PractitionerApproval';
import './PractitionerManagement.css';

const PractitionerManagement = () => {
  const [selectedPractitioner, setSelectedPractitioner] = useState(null);
  const [showPractitionerForm, setShowPractitionerForm] = useState(false);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock practitioners data
  const practitioners = [
    {
      id: 1,
      name: 'Dr. Michael Chen',
      email: 'dr.chen@healingcenter.com',
      phone: '+44 20 7123 4567',
      specialization: 'Acupuncture',
      qualifications: 'PhD in Traditional Chinese Medicine, Licensed Acupuncturist',
      experience: 15,
      location: 'London, UK',
      status: 'active',
      rating: 4.9,
      totalSessions: 156,
      monthlyEarnings: 13260,
      joinDate: '2023-11-20',
      lastActive: '2 hours ago',
      bio: 'Experienced acupuncturist specializing in pain management and stress relief.',
      avatar: null,
      verified: true,
      centerAffiliation: 'Wellness Hub London',
      availability: {
        monday: '09:00-17:00',
        tuesday: '09:00-17:00',
        wednesday: '09:00-17:00',
        thursday: '09:00-17:00',
        friday: '09:00-15:00',
        saturday: 'Closed',
        sunday: 'Closed'
      },
      services: [
        { name: 'Traditional Acupuncture', price: 85, duration: 60 },
        { name: 'Cupping Therapy', price: 65, duration: 45 },
        { name: 'Herbal Consultation', price: 95, duration: 90 }
      ],
      documents: [
        { type: 'license', name: 'Acupuncture License', status: 'verified', uploadDate: '2023-11-15' },
        { type: 'insurance', name: 'Professional Insurance', status: 'verified', uploadDate: '2023-11-16' },
        { type: 'qualification', name: 'PhD Certificate', status: 'verified', uploadDate: '2023-11-17' }
      ]
    },
    {
      id: 2,
      name: 'Dr. Lisa Anderson',
      email: 'lisa@mindfultherapy.com',
      phone: '+44 20 7234 5678',
      specialization: 'Meditation Therapy',
      qualifications: 'MSc Psychology, Certified Meditation Instructor',
      experience: 8,
      location: 'Manchester, UK',
      status: 'pending',
      rating: 4.8,
      totalSessions: 89,
      monthlyEarnings: 8920,
      joinDate: '2024-02-10',
      lastActive: '1 day ago',
      bio: 'Meditation therapist helping clients achieve mental wellness and inner peace.',
      avatar: null,
      verified: false,
      centerAffiliation: 'Independent',
      availability: {
        monday: '10:00-18:00',
        tuesday: '10:00-18:00',
        wednesday: '10:00-18:00',
        thursday: '10:00-18:00',
        friday: '10:00-16:00',
        saturday: '10:00-14:00',
        sunday: 'Closed'
      },
      services: [
        { name: 'Individual Meditation', price: 75, duration: 60 },
        { name: 'Group Meditation', price: 45, duration: 90 },
        { name: 'Mindfulness Training', price: 120, duration: 120 }
      ],
      documents: [
        { type: 'license', name: 'Therapy License', status: 'pending', uploadDate: '2024-02-08' },
        { type: 'insurance', name: 'Professional Insurance', status: 'verified', uploadDate: '2024-02-09' },
        { type: 'qualification', name: 'MSc Certificate', status: 'pending', uploadDate: '2024-02-10' }
      ]
    },
    {
      id: 3,
      name: 'Sarah Thompson',
      email: 'sarah@holistichealth.com',
      phone: '+44 20 7345 6789',
      specialization: 'Massage Therapy',
      qualifications: 'Certified Massage Therapist, Aromatherapy Specialist',
      experience: 12,
      location: 'Birmingham, UK',
      status: 'inactive',
      rating: 4.7,
      totalSessions: 234,
      monthlyEarnings: 0,
      joinDate: '2023-08-15',
      lastActive: '2 weeks ago',
      bio: 'Holistic massage therapist with expertise in Swedish and deep tissue massage.',
      avatar: null,
      verified: true,
      centerAffiliation: 'Holistic Health Center',
      availability: {
        monday: 'Closed',
        tuesday: 'Closed',
        wednesday: 'Closed',
        thursday: 'Closed',
        friday: 'Closed',
        saturday: 'Closed',
        sunday: 'Closed'
      },
      services: [
        { name: 'Swedish Massage', price: 70, duration: 60 },
        { name: 'Deep Tissue Massage', price: 85, duration: 75 },
        { name: 'Aromatherapy Massage', price: 90, duration: 90 }
      ],
      documents: [
        { type: 'license', name: 'Massage License', status: 'verified', uploadDate: '2023-08-10' },
        { type: 'insurance', name: 'Professional Insurance', status: 'expired', uploadDate: '2023-08-11' }
      ]
    }
  ];

  const columns = [
    {
      key: 'name',
      title: 'Practitioner',
      sortable: true,
      render: (value, row) => (
        <div className="practitioner-cell">
          <div className="practitioner-avatar">
            {row.avatar ? (
              <img src={row.avatar} alt={row.name} />
            ) : (
              <div className="avatar-placeholder">
                {row.name.charAt(0)}
              </div>
            )}
            {row.verified && (
              <div className="verified-badge">
                <CheckCircle size={12} />
              </div>
            )}
          </div>
          <div className="practitioner-info">
            <div className="practitioner-name">{value}</div>
            <div className="practitioner-specialization">{row.specialization}</div>
            <div className="practitioner-location">
              <MapPin size={12} />
              {row.location}
            </div>
          </div>
        </div>
      )
    },
    {
      key: 'experience',
      title: 'Experience',
      sortable: true,
      render: (value) => `${value} years`
    },
    {
      key: 'rating',
      title: 'Rating',
      sortable: true,
      render: (value, row) => (
        <div className="rating-cell">
          <div className="rating-value">
            <Star size={14} fill="#fbbf24" color="#fbbf24" />
            {value}
          </div>
          <div className="rating-sessions">{row.totalSessions} sessions</div>
        </div>
      )
    },
    {
      key: 'monthlyEarnings',
      title: 'Monthly Earnings',
      sortable: true,
      render: (value) => (
        <div className="earnings-cell">
          <DollarSign size={14} />
          £{value.toLocaleString()}
        </div>
      )
    },
    {
      key: 'status',
      title: 'Status',
      sortable: true,
      render: (value) => (
        <span className={`practitioner-status ${value}`}>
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

  const filteredPractitioners = practitioners.filter(practitioner => {
    const matchesStatus = filterStatus === 'all' || practitioner.status === filterStatus;
    const matchesSearch = practitioner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         practitioner.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         practitioner.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleCreatePractitioner = () => {
    setSelectedPractitioner(null);
    setShowPractitionerForm(true);
  };

  const handleEditPractitioner = (practitioner) => {
    setSelectedPractitioner(practitioner);
    setShowPractitionerForm(true);
  };

  const handleViewPractitioner = (practitioner) => {
    setSelectedPractitioner(practitioner);
  };

  const handleApprovePractitioner = (practitioner) => {
    setSelectedPractitioner(practitioner);
    setShowApprovalModal(true);
  };

  const getPractitionerStats = () => {
    const total = practitioners.length;
    const active = practitioners.filter(p => p.status === 'active').length;
    const pending = practitioners.filter(p => p.status === 'pending').length;
    const inactive = practitioners.filter(p => p.status === 'inactive').length;
    const totalEarnings = practitioners.reduce((sum, p) => sum + p.monthlyEarnings, 0);
    
    return { total, active, pending, inactive, totalEarnings };
  };

  const stats = getPractitionerStats();

  return (
    <div className="practitioner-management">
      {/* Header */}
      <div className="management-header">
        <div className="header-content">
          <h1 className="page-title">Practitioner Management</h1>
          <p className="page-subtitle">
            Manage wellness practitioners, approvals, and performance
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
            onClick={handleCreatePractitioner}
          >
            Add Practitioner
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="practitioner-stats">
        <div className="stat-card total">
          <div className="stat-icon">
            <UserCheck size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total Practitioners</div>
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

        <div className="stat-card earnings">
          <div className="stat-icon">
            <DollarSign size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">£{stats.totalEarnings.toLocaleString()}</div>
            <div className="stat-label">Total Monthly Earnings</div>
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
              placeholder="Search practitioners..."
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

      {/* Practitioners Table */}
      <div className="practitioners-table">
        <DataTable
          data={filteredPractitioners}
          columns={columns}
          searchable={false}
          filterable={false}
          exportable={true}
          selectable={true}
          onRowClick={handleViewPractitioner}
          actions={[
            {
              label: 'View',
              icon: Eye,
              onClick: handleViewPractitioner
            },
            {
              label: 'Edit',
              icon: Edit,
              onClick: handleEditPractitioner
            },
            {
              label: 'Approve',
              icon: CheckCircle,
              onClick: handleApprovePractitioner,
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

      {/* Practitioner Form Modal */}
      <Modal
        isOpen={showPractitionerForm}
        onClose={() => setShowPractitionerForm(false)}
        title={selectedPractitioner ? 'Edit Practitioner' : 'Add New Practitioner'}
        size="extra-large"
      >
        <PractitionerForm
          practitioner={selectedPractitioner}
          onSubmit={(data) => {
            console.log('Practitioner data:', data);
            setShowPractitionerForm(false);
          }}
          onCancel={() => setShowPractitionerForm(false)}
        />
      </Modal>

      {/* Practitioner Details Modal */}
      <Modal
        isOpen={!!selectedPractitioner && !showPractitionerForm && !showApprovalModal}
        onClose={() => setSelectedPractitioner(null)}
        title="Practitioner Details"
        size="extra-large"
      >
        {selectedPractitioner && (
          <PractitionerDetails
            practitioner={selectedPractitioner}
            onEdit={() => {
              setShowPractitionerForm(true);
            }}
            onApprove={() => {
              setShowApprovalModal(true);
            }}
            onClose={() => setSelectedPractitioner(null)}
          />
        )}
      </Modal>

      {/* Approval Modal */}
      <Modal
        isOpen={showApprovalModal}
        onClose={() => setShowApprovalModal(false)}
        title="Practitioner Approval"
        size="large"
      >
        {selectedPractitioner && (
          <PractitionerApproval
            practitioner={selectedPractitioner}
            onApprove={(data) => {
              console.log('Approving practitioner:', data);
              setShowApprovalModal(false);
              setSelectedPractitioner(null);
            }}
            onReject={(reason) => {
              console.log('Rejecting practitioner:', reason);
              setShowApprovalModal(false);
              setSelectedPractitioner(null);
            }}
            onCancel={() => setShowApprovalModal(false)}
          />
        )}
      </Modal>
    </div>
  );
};

export default PractitionerManagement;