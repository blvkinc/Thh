import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Award, Clock, DollarSign, Upload, Plus, Trash2 } from 'lucide-react';
import FormField from '../shared/FormField';
import Button from '../shared/Button';
import './PractitionerForm.css';

const PractitionerForm = ({ practitioner = null, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    // Personal Information
    name: practitioner?.name || '',
    email: practitioner?.email || '',
    phone: practitioner?.phone || '',
    bio: practitioner?.bio || '',
    avatar: practitioner?.avatar || null,
    
    // Professional Information
    specialization: practitioner?.specialization || '',
    qualifications: practitioner?.qualifications || '',
    experience: practitioner?.experience || '',
    licenseNumber: practitioner?.licenseNumber || '',
    
    // Location & Availability
    address: practitioner?.address || '',
    city: practitioner?.city || '',
    country: practitioner?.country || 'United Kingdom',
    availability: practitioner?.availability || {
      monday: '',
      tuesday: '',
      wednesday: '',
      thursday: '',
      friday: '',
      saturday: '',
      sunday: ''
    },
    
    // Services
    services: practitioner?.services || [
      { name: '', price: '', duration: '' }
    ],
    
    // Center Affiliation
    centerAffiliation: practitioner?.centerAffiliation || 'Independent',
    
    // Status
    status: practitioner?.status || 'pending'
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const specializationOptions = [
    { value: 'acupuncture', label: 'Acupuncture' },
    { value: 'massage', label: 'Massage Therapy' },
    { value: 'meditation', label: 'Meditation & Mindfulness' },
    { value: 'yoga', label: 'Yoga Therapy' },
    { value: 'counseling', label: 'Counseling & Psychology' },
    { value: 'nutrition', label: 'Nutrition & Dietetics' },
    { value: 'physiotherapy', label: 'Physiotherapy' },
    { value: 'aromatherapy', label: 'Aromatherapy' },
    { value: 'reflexology', label: 'Reflexology' },
    { value: 'reiki', label: 'Reiki Healing' },
    { value: 'other', label: 'Other' }
  ];

  const statusOptions = [
    { value: 'pending', label: 'Pending Approval' },
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'suspended', label: 'Suspended' }
  ];

  const timeSlots = [
    { value: '', label: 'Closed' },
    { value: '09:00-17:00', label: '9:00 AM - 5:00 PM' },
    { value: '10:00-18:00', label: '10:00 AM - 6:00 PM' },
    { value: '08:00-16:00', label: '8:00 AM - 4:00 PM' },
    { value: '11:00-19:00', label: '11:00 AM - 7:00 PM' },
    { value: '09:00-15:00', label: '9:00 AM - 3:00 PM' },
    { value: '10:00-14:00', label: '10:00 AM - 2:00 PM' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name.startsWith('availability.')) {
      const day = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        availability: {
          ...prev.availability,
          [day]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleServiceChange = (index, field, value) => {
    const updatedServices = [...formData.services];
    updatedServices[index] = {
      ...updatedServices[index],
      [field]: value
    };
    setFormData(prev => ({
      ...prev,
      services: updatedServices
    }));
  };

  const addService = () => {
    setFormData(prev => ({
      ...prev,
      services: [...prev.services, { name: '', price: '', duration: '' }]
    }));
  };

  const removeService = (index) => {
    if (formData.services.length > 1) {
      const updatedServices = formData.services.filter((_, i) => i !== index);
      setFormData(prev => ({
        ...prev,
        services: updatedServices
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Personal Information
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    // Professional Information
    if (!formData.specialization) {
      newErrors.specialization = 'Specialization is required';
    }

    if (!formData.qualifications.trim()) {
      newErrors.qualifications = 'Qualifications are required';
    }

    if (!formData.experience || formData.experience < 0) {
      newErrors.experience = 'Valid experience is required';
    }

    // Services validation
    const hasValidService = formData.services.some(service => 
      service.name.trim() && service.price && service.duration
    );
    
    if (!hasValidService) {
      newErrors.services = 'At least one complete service is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    
    try {
      await onSubmit(formData);
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="practitioner-form">
      <div className="form-sections">
        {/* Personal Information */}
        <div className="form-section">
          <h3 className="section-title">Personal Information</h3>
          
          <div className="avatar-upload-section">
            <div className="avatar-upload">
              {formData.avatar ? (
                <div className="avatar-preview">
                  <img src={formData.avatar} alt="Avatar" />
                  <button
                    type="button"
                    className="remove-avatar-btn"
                    onClick={() => setFormData(prev => ({ ...prev, avatar: null }))}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ) : (
                <div className="avatar-placeholder">
                  <Upload size={24} />
                  <span>Upload Photo</span>
                </div>
              )}
            </div>
          </div>

          <FormField
            label="Full Name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter full name"
            icon={User}
            required
            error={errors.name}
          />

          <div className="form-row">
            <FormField
              label="Email Address"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email address"
              icon={Mail}
              required
              error={errors.email}
            />

            <FormField
              label="Phone Number"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
              icon={Phone}
              required
              error={errors.phone}
            />
          </div>

          <FormField
            label="Bio"
            type="textarea"
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            placeholder="Brief professional bio"
            rows={4}
            helperText="This will be displayed on the practitioner's public profile"
          />
        </div>

        {/* Professional Information */}
        <div className="form-section">
          <h3 className="section-title">Professional Information</h3>
          
          <div className="form-row">
            <FormField
              label="Specialization"
              type="select"
              name="specialization"
              value={formData.specialization}
              onChange={handleChange}
              options={specializationOptions}
              placeholder="Select specialization"
              required
              error={errors.specialization}
            />

            <FormField
              label="Years of Experience"
              type="number"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              placeholder="Enter years of experience"
              min="0"
              max="50"
              required
              error={errors.experience}
            />
          </div>

          <FormField
            label="Qualifications & Certifications"
            type="textarea"
            name="qualifications"
            value={formData.qualifications}
            onChange={handleChange}
            placeholder="List your qualifications, certifications, and credentials"
            rows={3}
            required
            error={errors.qualifications}
          />

          <FormField
            label="License Number"
            type="text"
            name="licenseNumber"
            value={formData.licenseNumber}
            onChange={handleChange}
            placeholder="Professional license number (if applicable)"
            icon={Award}
          />
        </div>

        {/* Location Information */}
        <div className="form-section">
          <h3 className="section-title">Location Information</h3>
          
          <FormField
            label="Address"
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter street address"
            icon={MapPin}
          />

          <div className="form-row">
            <FormField
              label="City"
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Enter city"
            />

            <FormField
              label="Country"
              type="select"
              name="country"
              value={formData.country}
              onChange={handleChange}
              options={[
                { value: 'United Kingdom', label: 'United Kingdom' },
                { value: 'Ireland', label: 'Ireland' },
                { value: 'United States', label: 'United States' },
                { value: 'Canada', label: 'Canada' },
                { value: 'Australia', label: 'Australia' }
              ]}
            />
          </div>

          <FormField
            label="Center Affiliation"
            type="text"
            name="centerAffiliation"
            value={formData.centerAffiliation}
            onChange={handleChange}
            placeholder="Independent or wellness center name"
            helperText="Enter 'Independent' if not affiliated with a center"
          />
        </div>

        {/* Availability */}
        <div className="form-section">
          <h3 className="section-title">Availability</h3>
          
          <div className="availability-grid">
            {Object.keys(formData.availability).map(day => (
              <FormField
                key={day}
                label={day.charAt(0).toUpperCase() + day.slice(1)}
                type="select"
                name={`availability.${day}`}
                value={formData.availability[day]}
                onChange={handleChange}
                options={timeSlots}
              />
            ))}
          </div>
        </div>

        {/* Services */}
        <div className="form-section">
          <h3 className="section-title">Services Offered</h3>
          
          {formData.services.map((service, index) => (
            <div key={index} className="service-item">
              <div className="service-header">
                <h4>Service {index + 1}</h4>
                {formData.services.length > 1 && (
                  <button
                    type="button"
                    className="remove-service-btn"
                    onClick={() => removeService(index)}
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
              
              <div className="service-fields">
                <FormField
                  label="Service Name"
                  type="text"
                  value={service.name}
                  onChange={(e) => handleServiceChange(index, 'name', e.target.value)}
                  placeholder="e.g., Traditional Acupuncture"
                />
                
                <div className="form-row">
                  <FormField
                    label="Price (£)"
                    type="number"
                    value={service.price}
                    onChange={(e) => handleServiceChange(index, 'price', e.target.value)}
                    placeholder="85"
                    min="1"
                    icon={DollarSign}
                  />
                  
                  <FormField
                    label="Duration (minutes)"
                    type="number"
                    value={service.duration}
                    onChange={(e) => handleServiceChange(index, 'duration', e.target.value)}
                    placeholder="60"
                    min="15"
                    max="240"
                    icon={Clock}
                  />
                </div>
              </div>
            </div>
          ))}
          
          <Button
            type="button"
            variant="ghost"
            icon={Plus}
            onClick={addService}
            className="add-service-btn"
          >
            Add Another Service
          </Button>
          
          {errors.services && (
            <div className="field-error">
              <span>{errors.services}</span>
            </div>
          )}
        </div>

        {/* Status */}
        <div className="form-section">
          <h3 className="section-title">Status</h3>
          
          <FormField
            label="Account Status"
            type="select"
            name="status"
            value={formData.status}
            onChange={handleChange}
            options={statusOptions}
            required
          />
        </div>
      </div>

      {/* Form Actions */}
      <div className="form-actions">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          loading={loading}
        >
          {practitioner ? 'Update Practitioner' : 'Create Practitioner'}
        </Button>
      </div>
    </form>
  );
};

export default PractitionerForm;