import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { 
  Settings, 
  CreditCard, 
  Mail, 
  Users,
  Shield,
  Globe,
  Bell,
  Save
} from 'lucide-react';
import FormField from '../components/shared/FormField';
import Button from '../components/shared/Button';
import './SettingsPage.css';

const SettingsPage = () => {
  const [platformSettings, setPlatformSettings] = useState({
    siteName: 'The Healing Hub',
    siteDescription: 'Connect with wellness practitioners and healing centers',
    contactEmail: 'admin@healinghub.com',
    supportEmail: 'support@healinghub.com',
    maintenanceMode: false,
    allowRegistrations: true,
    requireEmailVerification: true,
    defaultCommissionRate: 10,
    currency: 'GBP',
    timezone: 'Europe/London'
  });

  const [paymentSettings, setPaymentSettings] = useState({
    stripePublishableKey: 'pk_test_...',
    stripeSecretKey: 'sk_test_...',
    stripeWebhookSecret: 'whsec_...',
    paymentMethods: ['card', 'bank_transfer'],
    minimumBookingAmount: 25,
    maximumBookingAmount: 500,
    refundPolicy: 'flexible'
  });

  const [emailSettings, setEmailSettings] = useState({
    smtpHost: 'smtp.mailgun.org',
    smtpPort: 587,
    smtpUsername: 'postmaster@mg.healinghub.com',
    smtpPassword: '',
    fromEmail: 'noreply@healinghub.com',
    fromName: 'The Healing Hub',
    enableEmailNotifications: true,
    enableSMSNotifications: false
  });

  const [adminUsers, setAdminUsers] = useState([
    {
      id: 1,
      name: 'John Smith',
      email: 'john@healinghub.com',
      role: 'super_admin',
      status: 'active',
      lastLogin: '2024-02-16T10:30:00Z'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah@healinghub.com',
      role: 'admin',
      status: 'active',
      lastLogin: '2024-02-15T14:20:00Z'
    }
  ]);

  const [loading, setLoading] = useState(false);

  const handlePlatformSettingsChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPlatformSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handlePaymentSettingsChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPaymentSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleEmailSettingsChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEmailSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSaveSettings = async (settingsType) => {
    setLoading(true);
    try {
      console.log(`Saving ${settingsType} settings...`);
      await new Promise(resolve => setTimeout(resolve, 1000));
      // Show success message
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="settings-page">
      <Routes>
        <Route path="/" element={
          <>
            <div className="page-header">
              <div className="header-content">
                <h1 className="page-title">Settings</h1>
                <p className="page-subtitle">
                  Configure platform settings and preferences
                </p>
              </div>
            </div>

            {/* Settings Navigation */}
            <div className="settings-nav">
              <div className="nav-item active">
                <Settings size={20} />
                <span>Platform</span>
              </div>
              <div className="nav-item">
                <CreditCard size={20} />
                <span>Payments</span>
              </div>
              <div className="nav-item">
                <Mail size={20} />
                <span>Email</span>
              </div>
              <div className="nav-item">
                <Users size={20} />
                <span>Admin Users</span>
              </div>
            </div>

            {/* Platform Settings */}
            <div className="settings-section">
              <div className="section-header">
                <h2 className="section-title">Platform Configuration</h2>
                <Button
                  variant="primary"
                  icon={Save}
                  onClick={() => handleSaveSettings('platform')}
                  loading={loading}
                >
                  Save Changes
                </Button>
              </div>

              <div className="settings-form">
                <div className="form-group">
                  <h3 className="group-title">Basic Information</h3>
                  
                  <FormField
                    label="Site Name"
                    type="text"
                    name="siteName"
                    value={platformSettings.siteName}
                    onChange={handlePlatformSettingsChange}
                  />

                  <FormField
                    label="Site Description"
                    type="textarea"
                    name="siteDescription"
                    value={platformSettings.siteDescription}
                    onChange={handlePlatformSettingsChange}
                    rows={3}
                  />

                  <div className="form-row">
                    <FormField
                      label="Contact Email"
                      type="email"
                      name="contactEmail"
                      value={platformSettings.contactEmail}
                      onChange={handlePlatformSettingsChange}
                    />

                    <FormField
                      label="Support Email"
                      type="email"
                      name="supportEmail"
                      value={platformSettings.supportEmail}
                      onChange={handlePlatformSettingsChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <h3 className="group-title">Platform Settings</h3>
                  
                  <div className="checkbox-group">
                    <FormField
                      type="checkbox"
                      name="maintenanceMode"
                      checked={platformSettings.maintenanceMode}
                      onChange={handlePlatformSettingsChange}
                      label="Enable Maintenance Mode"
                    />

                    <FormField
                      type="checkbox"
                      name="allowRegistrations"
                      checked={platformSettings.allowRegistrations}
                      onChange={handlePlatformSettingsChange}
                      label="Allow New User Registrations"
                    />

                    <FormField
                      type="checkbox"
                      name="requireEmailVerification"
                      checked={platformSettings.requireEmailVerification}
                      onChange={handlePlatformSettingsChange}
                      label="Require Email Verification"
                    />
                  </div>

                  <div className="form-row">
                    <FormField
                      label="Default Commission Rate (%)"
                      type="number"
                      name="defaultCommissionRate"
                      value={platformSettings.defaultCommissionRate}
                      onChange={handlePlatformSettingsChange}
                      min="0"
                      max="50"
                    />

                    <FormField
                      label="Currency"
                      type="select"
                      name="currency"
                      value={platformSettings.currency}
                      onChange={handlePlatformSettingsChange}
                      options={[
                        { value: 'GBP', label: 'British Pound (£)' },
                        { value: 'USD', label: 'US Dollar ($)' },
                        { value: 'EUR', label: 'Euro (€)' }
                      ]}
                    />
                  </div>

                  <FormField
                    label="Timezone"
                    type="select"
                    name="timezone"
                    value={platformSettings.timezone}
                    onChange={handlePlatformSettingsChange}
                    options={[
                      { value: 'Europe/London', label: 'London (GMT)' },
                      { value: 'America/New_York', label: 'New York (EST)' },
                      { value: 'Europe/Paris', label: 'Paris (CET)' },
                      { value: 'Asia/Tokyo', label: 'Tokyo (JST)' }
                    ]}
                  />
                </div>
              </div>
            </div>
          </>
        } />
        
        <Route path="/payments" element={
          <div>
            <div className="page-header">
              <div className="header-content">
                <h1 className="page-title">Payment Settings</h1>
                <p className="page-subtitle">Configure payment processing and Stripe integration</p>
              </div>
              <div className="header-actions">
                <Button
                  variant="primary"
                  icon={Save}
                  onClick={() => handleSaveSettings('payment')}
                  loading={loading}
                >
                  Save Changes
                </Button>
              </div>
            </div>

            <div className="settings-form">
              <div className="form-group">
                <h3 className="group-title">Stripe Configuration</h3>
                
                <FormField
                  label="Stripe Publishable Key"
                  type="text"
                  name="stripePublishableKey"
                  value={paymentSettings.stripePublishableKey}
                  onChange={handlePaymentSettingsChange}
                  placeholder="pk_test_..."
                />

                <FormField
                  label="Stripe Secret Key"
                  type="password"
                  name="stripeSecretKey"
                  value={paymentSettings.stripeSecretKey}
                  onChange={handlePaymentSettingsChange}
                  placeholder="sk_test_..."
                />

                <FormField
                  label="Stripe Webhook Secret"
                  type="password"
                  name="stripeWebhookSecret"
                  value={paymentSettings.stripeWebhookSecret}
                  onChange={handlePaymentSettingsChange}
                  placeholder="whsec_..."
                />
              </div>

              <div className="form-group">
                <h3 className="group-title">Payment Limits</h3>
                
                <div className="form-row">
                  <FormField
                    label="Minimum Booking Amount (£)"
                    type="number"
                    name="minimumBookingAmount"
                    value={paymentSettings.minimumBookingAmount}
                    onChange={handlePaymentSettingsChange}
                    min="1"
                  />

                  <FormField
                    label="Maximum Booking Amount (£)"
                    type="number"
                    name="maximumBookingAmount"
                    value={paymentSettings.maximumBookingAmount}
                    onChange={handlePaymentSettingsChange}
                    min="1"
                  />
                </div>

                <FormField
                  label="Refund Policy"
                  type="select"
                  name="refundPolicy"
                  value={paymentSettings.refundPolicy}
                  onChange={handlePaymentSettingsChange}
                  options={[
                    { value: 'flexible', label: 'Flexible - Full refund up to 24h before' },
                    { value: 'moderate', label: 'Moderate - 50% refund up to 24h before' },
                    { value: 'strict', label: 'Strict - No refunds' }
                  ]}
                />
              </div>
            </div>
          </div>
        } />
        
        <Route path="/emails" element={
          <div>
            <div className="page-header">
              <div className="header-content">
                <h1 className="page-title">Email Settings</h1>
                <p className="page-subtitle">Configure email delivery and templates</p>
              </div>
              <div className="header-actions">
                <Button
                  variant="primary"
                  icon={Save}
                  onClick={() => handleSaveSettings('email')}
                  loading={loading}
                >
                  Save Changes
                </Button>
              </div>
            </div>

            <div className="settings-form">
              <div className="form-group">
                <h3 className="group-title">SMTP Configuration</h3>
                
                <div className="form-row">
                  <FormField
                    label="SMTP Host"
                    type="text"
                    name="smtpHost"
                    value={emailSettings.smtpHost}
                    onChange={handleEmailSettingsChange}
                  />

                  <FormField
                    label="SMTP Port"
                    type="number"
                    name="smtpPort"
                    value={emailSettings.smtpPort}
                    onChange={handleEmailSettingsChange}
                  />
                </div>

                <div className="form-row">
                  <FormField
                    label="SMTP Username"
                    type="text"
                    name="smtpUsername"
                    value={emailSettings.smtpUsername}
                    onChange={handleEmailSettingsChange}
                  />

                  <FormField
                    label="SMTP Password"
                    type="password"
                    name="smtpPassword"
                    value={emailSettings.smtpPassword}
                    onChange={handleEmailSettingsChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <h3 className="group-title">Email Settings</h3>
                
                <div className="form-row">
                  <FormField
                    label="From Email"
                    type="email"
                    name="fromEmail"
                    value={emailSettings.fromEmail}
                    onChange={handleEmailSettingsChange}
                  />

                  <FormField
                    label="From Name"
                    type="text"
                    name="fromName"
                    value={emailSettings.fromName}
                    onChange={handleEmailSettingsChange}
                  />
                </div>

                <div className="checkbox-group">
                  <FormField
                    type="checkbox"
                    name="enableEmailNotifications"
                    checked={emailSettings.enableEmailNotifications}
                    onChange={handleEmailSettingsChange}
                    label="Enable Email Notifications"
                  />

                  <FormField
                    type="checkbox"
                    name="enableSMSNotifications"
                    checked={emailSettings.enableSMSNotifications}
                    onChange={handleEmailSettingsChange}
                    label="Enable SMS Notifications"
                  />
                </div>
              </div>
            </div>
          </div>
        } />
        
        <Route path="/admins" element={
          <div>
            <div className="page-header">
              <div className="header-content">
                <h1 className="page-title">Admin Users</h1>
                <p className="page-subtitle">Manage administrator accounts</p>
              </div>
              <div className="header-actions">
                <Button
                  variant="primary"
                  icon={Users}
                >
                  Add Admin User
                </Button>
              </div>
            </div>

            <div className="admin-users-list">
              {adminUsers.map(admin => (
                <div key={admin.id} className="admin-user-card">
                  <div className="admin-avatar">
                    {admin.name.charAt(0)}
                  </div>
                  <div className="admin-info">
                    <div className="admin-name">{admin.name}</div>
                    <div className="admin-email">{admin.email}</div>
                    <div className="admin-meta">
                      <span className={`admin-role ${admin.role}`}>
                        {admin.role.replace('_', ' ').toUpperCase()}
                      </span>
                      <span className="admin-last-login">
                        Last login: {new Date(admin.lastLogin).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="admin-actions">
                    <Button variant="ghost" size="small">
                      Edit
                    </Button>
                    <Button variant="danger" size="small">
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        } />
      </Routes>
    </div>
  );
};

export default SettingsPage;