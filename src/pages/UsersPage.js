import React, { useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Users, UserCheck, Building, Plus, Filter, Download } from 'lucide-react';
import DataTable from '../components/shared/DataTable';
import Button from '../components/shared/Button';
import Modal from '../components/shared/Modal';
import UserForm from '../components/users/UserForm';
import UserDetails from '../components/users/UserDetails';
import PractitionerManagement from '../components/practitioners/PractitionerManagement';
import CenterManagement from '../components/centers/CenterManagement';
import './UsersPage.css';

const UsersPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showUserForm, setShowUserForm] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [userType, setUserType] = useState('all');

  // Mock data
  const users = [
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@email.com',
      type: 'customer',
      status: 'active',
      joinDate: '2024-01-15',
      lastActive: '2 hours ago',
      bookings: 12,
      avatar: null
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      email: 'dr.chen@healingcenter.com',
      type: 'practitioner',
      status: 'active',
      joinDate: '2023-11-20',
      lastActive: '1 day ago',
      bookings: 156,
      specialization: 'Acupuncture',
      avatar: null
    },
    {
      id: 3,
      name: 'Wellness Hub London',
      email: 'contact@wellnesshub.co.uk',
      type: 'center',
      status: 'pending',
      joinDate: '2024-02-01',
      lastActive: '3 days ago',
      practitioners: 8,
      location: 'London, UK',
      avatar: null
    },
    {
      id: 4,
      name: 'Emma Wilson',
      email: 'emma.wilson@gmail.com',
      type: 'customer',
      status: 'active',
      joinDate: '2024-01-28',
      lastActive: '5 minutes ago',
      bookings: 3,
      avatar: null
    },
    {
      id: 5,
      name: 'Dr. Lisa Anderson',
      email: 'lisa@mindfultherapy.com',
      type: 'practitioner',
      status: 'inactive',
      joinDate: '2023-09-10',
      lastActive: '2 weeks ago',
      bookings: 89,
      specialization: 'Meditation Therapy',
      avatar: null
    }
  ];

  const getFilteredUsers = () => {
    const pathType = location.pathname.split('/')[2];
    if (pathType === 'customers') return users.filter(u => u.type === 'customer');
    if (pathType === 'practitioners') return users.filter(u => u.type === 'practitioner');
    if (pathType === 'centers') return users.filter(u => u.type === 'center');
    return users;
  };

  const columns = [
    {
      key: 'name',
      title: 'Name',
      sortable: true,
      render: (value, row) => (
        <div className="user-cell">
          <div className="user-avatar">
            {row.avatar ? (
              <img src={row.avatar} alt={row.name} />
            ) : (
              <div className="avatar-placeholder">
                {row.name.charAt(0)}
              </div>
            )}
          </div>
          <div className="user-info">
            <div className="user-name">{value}</div>
            <div className="user-email">{row.email}</div>
          </div>
        </div>
      )
    },
    {
      key: 'type',
      title: 'Type',
      sortable: true,
      render: (value) => (
        <span className={`user-type-badge ${value}`}>
          {value === 'customer' && <Users size={14} />}
          {value === 'practitioner' && <UserCheck size={14} />}
          {value === 'center' && <Building size={14} />}
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </span>
      )
    },
    {
      key: 'status',
      title: 'Status',
      sortable: true,
      render: (value) => (
        <span className={`status-badge ${value}`}>
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </span>
      )
    },
    {
      key: 'joinDate',
      title: 'Join Date',
      sortable: true,
      render: (value) => new Date(value).toLocaleDateString()
    },
    {
      key: 'lastActive',
      title: 'Last Active',
      sortable: false
    },
    {
      key: 'bookings',
      title: 'Activity',
      sortable: true,
      render: (value, row) => {
        if (row.type === 'customer') return `${value} bookings`;
        if (row.type === 'practitioner') return `${value} sessions`;
        if (row.type === 'center') return `${row.practitioners} practitioners`;
        return '-';
      }
    }
  ];

  const handleUserClick = (user) => {
    setSelectedUser(user);
  };

  const handleCreateUser = () => {
    setSelectedUser(null);
    setShowUserForm(true);
  };

  const handleExport = () => {
    console.log('Exporting users...');
  };

  const getUserTypeStats = () => {
    const customers = users.filter(u => u.type === 'customer').length;
    const practitioners = users.filter(u => u.type === 'practitioner').length;
    const centers = users.filter(u => u.type === 'center').length;
    return { customers, practitioners, centers };
  };

  const stats = getUserTypeStats();

  return (
    <div className="users-page">
      <Routes>
        <Route path="/" element={
          <>
            <div className="page-header">
              <div className="header-content">
                <h1 className="page-title">User Management</h1>
                <p className="page-subtitle">
                  Manage customers, practitioners, and wellness centers
                </p>
              </div>
              <div className="header-actions">
                <Button
                  variant="secondary"
                  icon={Download}
                  onClick={handleExport}
                >
                  Export
                </Button>
                <Button
                  variant="primary"
                  icon={Plus}
                  onClick={handleCreateUser}
                >
                  Add User
                </Button>
              </div>
            </div>

            {/* User Type Stats */}
            <div className="user-stats">
              <div className="stat-card customers">
                <div className="stat-icon">
                  <Users size={24} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stats.customers}</div>
                  <div className="stat-label">Customers</div>
                </div>
                <Button
                  variant="ghost"
                  size="small"
                  onClick={() => navigate('/users/customers')}
                >
                  View All
                </Button>
              </div>

              <div className="stat-card practitioners">
                <div className="stat-icon">
                  <UserCheck size={24} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stats.practitioners}</div>
                  <div className="stat-label">Practitioners</div>
                </div>
                <Button
                  variant="ghost"
                  size="small"
                  onClick={() => navigate('/users/practitioners')}
                >
                  View All
                </Button>
              </div>

              <div className="stat-card centers">
                <div className="stat-icon">
                  <Building size={24} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stats.centers}</div>
                  <div className="stat-label">Wellness Centers</div>
                </div>
                <Button
                  variant="ghost"
                  size="small"
                  onClick={() => navigate('/users/centers')}
                >
                  View All
                </Button>
              </div>
            </div>

            {/* Users Table */}
            <div className="users-table-container">
              <DataTable
                data={getFilteredUsers()}
                columns={columns}
                searchable={true}
                filterable={true}
                exportable={true}
                selectable={true}
                onRowClick={handleUserClick}
                onExport={handleExport}
              />
            </div>

            {/* User Form Modal */}
            <Modal
              isOpen={showUserForm}
              onClose={() => setShowUserForm(false)}
              title="Add New User"
              size="large"
            >
              <UserForm
                onSubmit={(data) => {
                  console.log('Creating user:', data);
                  setShowUserForm(false);
                }}
                onCancel={() => setShowUserForm(false)}
              />
            </Modal>

            {/* User Details Modal */}
            <Modal
              isOpen={!!selectedUser}
              onClose={() => setSelectedUser(null)}
              title="User Details"
              size="large"
            >
              {selectedUser && (
                <UserDetails
                  user={selectedUser}
                  onEdit={() => {
                    setShowUserForm(true);
                    setSelectedUser(null);
                  }}
                  onClose={() => setSelectedUser(null)}
                />
              )}
            </Modal>
          </>
        } />
        <Route path="/customers" element={
          <div>
            <div className="page-header">
              <div className="header-content">
                <h1 className="page-title">Customers</h1>
                <p className="page-subtitle">Manage customer accounts</p>
              </div>
            </div>
            <DataTable
              data={users.filter(u => u.type === 'customer')}
              columns={columns}
              searchable={true}
              onRowClick={handleUserClick}
            />
          </div>
        } />
        <Route path="/practitioners" element={<PractitionerManagement />} />
        <Route path="/centers" element={<CenterManagement />} />
      </Routes>
    </div>
  );
};

export default UsersPage;