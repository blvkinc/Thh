import React, { useState } from 'react';
import { 
  CheckCircle, 
  XCircle, 
  FileText, 
  Building, 
  User,
  Mail,
  Phone,
  MapPin,
  Clock,
  AlertTriangle,
  Eye,
  Download,
  Globe
} from 'lucide-react';
import FormField from '../shared/FormField';
import Button from '../shared/Button';
import './CenterApproval.css';

const CenterApproval = ({ center, onApprove, onReject, onCancel }) => {
  const [approvalData, setApprovalData] = useState({
    commissionRate: 15,
    welcomeMessage: '',
    notes: '',
    documentsVerified: false,
    businessLicenseVerified: false,
    insuranceVerified: false,
    facilitiesInspected: false
  });

  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectionForm, setShowRejectionForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleApprovalChange = (e) => {
    const { name, value, type, checked } = e.target;
    setApprovalData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleApprove = async () => {
    if (!approvalData.documentsVerified || !approvalData.businessLicenseVerified) {
      alert('Please verify all required items before approving.');
      return;
    }

    setLoading(true);
    try {
      await onApprove({
        ...approvalData,
        centerId: center.id,
        approvedAt: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error approving center:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReject = async () => {
    if (!rejectionReason.trim()) {
      alert('Please provide a reason for rejection.');
      return;
    }

    setLoading(true);
    try {
      await onReject({
        centerId: center.id,
        reason: rejectionReason,
        rejectedAt: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error rejecting center:', error);
    } finally {
      setLoading(false);
    }
  };

  const getDocumentStatusIcon = (status) => {
    switch (status) {
      case 'verified':
        return <CheckCircle size={16} className="doc-status verified" />;
      case 'pending':
        return <Clock size={16} className="doc-status pending" />;
      case 'expired':
        return <XCircle size={16} className="doc-status expired" />;
      default:
        return <AlertTriangle size={16} className="doc-status unknown" />;
    }
  };

  const allRequiredVerified = approvalData.documentsVerified && 
                              approvalData.businessLicenseVerified &&
                              approvalData.insuranceVerified;

  if (showRejectionForm) {
    return (
      <div className="center-approval rejection-form">
        <div className="rejection-header">
          <div className="rejection-icon">
            <XCircle size={32} />
          </div>
          <h3>Reject Application</h3>
          <p>Please provide a detailed reason for rejecting this wellness center's application.</p>
        </div>

        <div className="rejection-form-content">
          <FormField
            label="Rejection Reason"
            type="textarea"
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
            placeholder="Explain why this application is being rejected..."
            rows={6}
            required
          />
        </div>

        <div className="rejection-actions">
          <Button
            variant="secondary"
            onClick={() => setShowRejectionForm(false)}
            disabled={loading}
          >
            Back
          </Button>
          <Button
            variant="danger"
            onClick={handleReject}
            loading={loading}
            disabled={!rejectionReason.trim()}
          >
            Reject Application
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="center-approval">
      {/* Center Summary */}
      <div className="approval-header">
        <div className="center-summary">
          <div className="center-avatar">
            {center.logo ? (
              <img src={center.logo} alt={center.name} />
            ) : (
              <div className="avatar-placeholder">
                <Building size={24} />
              </div>
            )}
          </div>
          <div className="center-info">
            <h3 className="center-name">{center.name}</h3>
            <p className="center-contact">Contact: {center.contactPerson}</p>
            <div className="center-details">
              <span className="detail-item">
                <MapPin size={14} />
                {center.city}, {center.country}
              </span>
              <span className="detail-item">
                <User size={14} />
                {center.totalPractitioners} practitioners
              </span>
            </div>
          </div>
        </div>
        
        <div className="application-status">
          <div className="status-badge pending">
            <Clock size={16} />
            Pending Approval
          </div>
          <div className="application-date">
            Applied: {new Date(center.joinDate).toLocaleDateString()}
          </div>
        </div>
      </div>

      {/* Verification Checklist */}
      <div className="verification-section">
        <h4 className="section-title">Verification Checklist</h4>
        
        <div className="verification-items">
          <div className="verification-item">
            <div className="verification-header">
              <FormField
                type="checkbox"
                name="documentsVerified"
                checked={approvalData.documentsVerified}
                onChange={handleApprovalChange}
                label="Documents Verified"
              />
            </div>
            <div className="verification-content">
              <div className="documents-list">
                {center.documents.map((doc, index) => (
                  <div key={index} className="document-item">
                    <div className="document-info">
                      <FileText size={16} />
                      <span className="document-name">{doc.name}</span>
                    </div>
                    <div className="document-status">
                      {getDocumentStatusIcon(doc.status)}
                      <span className={`status-text ${doc.status}`}>
                        {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                      </span>
                    </div>
                    <div className="document-actions">
                      <Button variant="ghost" size="small" icon={Eye}>
                        View
                      </Button>
                      <Button variant="ghost" size="small" icon={Download}>
                        Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="verification-item">
            <div className="verification-header">
              <FormField
                type="checkbox"
                name="businessLicenseVerified"
                checked={approvalData.businessLicenseVerified}
                onChange={handleApprovalChange}
                label="Business License Verified"
              />
            </div>
            <div className="verification-content">
              <div className="business-info">
                <div className="info-item">
                  <Building size={16} />
                  <div className="info-content">
                    <span className="info-label">Business Name</span>
                    <span className="info-value">{center.name}</span>
                  </div>
                </div>
                <div className="info-item">
                  <MapPin size={16} />
                  <div className="info-content">
                    <span className="info-label">Business Address</span>
                    <span className="info-value">{center.address}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="verification-item">
            <div className="verification-header">
              <FormField
                type="checkbox"
                name="insuranceVerified"
                checked={approvalData.insuranceVerified}
                onChange={handleApprovalChange}
                label="Insurance Coverage Verified"
              />
            </div>
          </div>

          <div className="verification-item">
            <FormField
              type="checkbox"
              name="facilitiesInspected"
              checked={approvalData.facilitiesInspected}
              onChange={handleApprovalChange}
              label="Facilities Inspected (Optional)"
            />
          </div>
        </div>
      </div>

      {/* Contact Information Review */}
      <div className="contact-review-section">
        <h4 className="section-title">Contact Information</h4>
        <div className="contact-grid">
          <div className="contact-item">
            <Mail size={16} />
            <div className="contact-info">
              <span className="contact-label">Email</span>
              <span className="contact-value">{center.email}</span>
            </div>
          </div>
          <div className="contact-item">
            <Phone size={16} />
            <div className="contact-info">
              <span className="contact-label">Phone</span>
              <span className="contact-value">{center.phone}</span>
            </div>
          </div>
          {center.website && (
            <div className="contact-item">
              <Globe size={16} />
              <div className="contact-info">
                <span className="contact-label">Website</span>
                <a href={center.website} target="_blank" rel="noopener noreferrer" className="contact-link">
                  {center.website}
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Services & Facilities Review */}
      <div className="services-review-section">
        <h4 className="section-title">Services & Facilities</h4>
        
        <div className="review-grid">
          <div className="review-item">
            <h5>Services Offered</h5>
            <div className="services-list">
              {center.services.map((service, index) => (
                <span key={index} className="service-tag">
                  {service}
                </span>
              ))}
            </div>
          </div>
          
          <div className="review-item">
            <h5>Facilities & Amenities</h5>
            <div className="facilities-list">
              {center.facilities.map((facility, index) => (
                <div key={index} className="facility-item">
                  <CheckCircle size={14} className="facility-icon" />
                  <span>{facility}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Approval Settings */}
      <div className="approval-settings">
        <h4 className="section-title">Approval Settings</h4>
        
        <FormField
          label="Commission Rate (%)"
          type="number"
          name="commissionRate"
          value={approvalData.commissionRate}
          onChange={handleApprovalChange}
          min="10"
          max="30"
          helperText="Platform commission rate for this wellness center"
        />

        <FormField
          label="Welcome Message"
          type="textarea"
          name="welcomeMessage"
          value={approvalData.welcomeMessage}
          onChange={handleApprovalChange}
          placeholder="Optional welcome message to send to the center..."
          rows={3}
          helperText="This message will be sent via email upon approval"
        />

        <FormField
          label="Internal Notes"
          type="textarea"
          name="notes"
          value={approvalData.notes}
          onChange={handleApprovalChange}
          placeholder="Internal notes about this wellness center..."
          rows={3}
          helperText="These notes are for internal use only"
        />
      </div>

      {/* Actions */}
      <div className="approval-actions">
        <Button
          variant="secondary"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </Button>
        
        <Button
          variant="danger"
          icon={XCircle}
          onClick={() => setShowRejectionForm(true)}
          disabled={loading}
        >
          Reject Application
        </Button>
        
        <Button
          variant="success"
          icon={CheckCircle}
          onClick={handleApprove}
          loading={loading}
          disabled={!allRequiredVerified}
        >
          Approve Center
        </Button>
      </div>

      {!allRequiredVerified && (
        <div className="approval-warning">
          <AlertTriangle size={16} />
          <span>Please verify all required items before approving the application.</span>
        </div>
      )}
    </div>
  );
};

export default CenterApproval;