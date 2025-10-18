import React, { useState } from 'react';
import { 
  CheckCircle, 
  XCircle, 
  FileText, 
  Award, 
  User,
  Mail,
  Phone,
  MapPin,
  Clock,
  AlertTriangle,
  Eye,
  Download
} from 'lucide-react';
import FormField from '../shared/FormField';
import Button from '../shared/Button';
import './PractitionerApproval.css';

const PractitionerApproval = ({ practitioner, onApprove, onReject, onCancel }) => {
  const [approvalData, setApprovalData] = useState({
    commissionRate: 10,
    welcomeMessage: '',
    notes: '',
    documentsVerified: false,
    qualificationsVerified: false,
    backgroundCheckPassed: false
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
    if (!approvalData.documentsVerified || !approvalData.qualificationsVerified) {
      alert('Please verify all required items before approving.');
      return;
    }

    setLoading(true);
    try {
      await onApprove({
        ...approvalData,
        practitionerId: practitioner.id,
        approvedAt: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error approving practitioner:', error);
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
        practitionerId: practitioner.id,
        reason: rejectionReason,
        rejectedAt: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error rejecting practitioner:', error);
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
                              approvalData.qualificationsVerified;

  if (showRejectionForm) {
    return (
      <div className="practitioner-approval rejection-form">
        <div className="rejection-header">
          <div className="rejection-icon">
            <XCircle size={32} />
          </div>
          <h3>Reject Application</h3>
          <p>Please provide a detailed reason for rejecting this practitioner's application.</p>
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
    <div className="practitioner-approval">
      {/* Practitioner Summary */}
      <div className="approval-header">
        <div className="practitioner-summary">
          <div className="practitioner-avatar">
            {practitioner.avatar ? (
              <img src={practitioner.avatar} alt={practitioner.name} />
            ) : (
              <div className="avatar-placeholder">
                {practitioner.name.charAt(0)}
              </div>
            )}
          </div>
          <div className="practitioner-info">
            <h3 className="practitioner-name">{practitioner.name}</h3>
            <p className="practitioner-specialization">{practitioner.specialization}</p>
            <div className="practitioner-details">
              <span className="detail-item">
                <MapPin size={14} />
                {practitioner.location}
              </span>
              <span className="detail-item">
                <Clock size={14} />
                {practitioner.experience} years experience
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
            Applied: {new Date(practitioner.joinDate).toLocaleDateString()}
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
                {practitioner.documents.map((doc, index) => (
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
                name="qualificationsVerified"
                checked={approvalData.qualificationsVerified}
                onChange={handleApprovalChange}
                label="Qualifications Verified"
              />
            </div>
            <div className="verification-content">
              <div className="qualifications-info">
                <div className="info-item">
                  <Award size={16} />
                  <div className="info-content">
                    <span className="info-label">Qualifications</span>
                    <span className="info-value">{practitioner.qualifications}</span>
                  </div>
                </div>
                <div className="info-item">
                  <User size={16} />
                  <div className="info-content">
                    <span className="info-label">Experience</span>
                    <span className="info-value">{practitioner.experience} years</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="verification-item">
            <FormField
              type="checkbox"
              name="backgroundCheckPassed"
              checked={approvalData.backgroundCheckPassed}
              onChange={handleApprovalChange}
              label="Background Check Completed (Optional)"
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
              <span className="contact-value">{practitioner.email}</span>
            </div>
          </div>
          <div className="contact-item">
            <Phone size={16} />
            <div className="contact-info">
              <span className="contact-label">Phone</span>
              <span className="contact-value">{practitioner.phone}</span>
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
          min="5"
          max="25"
          helperText="Platform commission rate for this practitioner"
        />

        <FormField
          label="Welcome Message"
          type="textarea"
          name="welcomeMessage"
          value={approvalData.welcomeMessage}
          onChange={handleApprovalChange}
          placeholder="Optional welcome message to send to the practitioner..."
          rows={3}
          helperText="This message will be sent via email upon approval"
        />

        <FormField
          label="Internal Notes"
          type="textarea"
          name="notes"
          value={approvalData.notes}
          onChange={handleApprovalChange}
          placeholder="Internal notes about this practitioner..."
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
          Approve Practitioner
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

export default PractitionerApproval;