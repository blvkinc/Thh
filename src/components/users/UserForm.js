import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Building, Briefcase } from 'lucide-react';
import FormField from '../shared/FormField';
import Button from '../shared/Button';
import './UserForm.css';

const UserForm = ({ user = null, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    type: user?.type || 'customer',
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: user?.city || '',
    country: user?.country || 'United Kingdom',
    // Practitioner specific
    specialization: user?.specialization || '',
    qualifications: user?.qualifications || '',
    experience: user?.experience || '',
    bio: user?.bio || '',
    // Center specific
    centerName: user?.centerName || '',
    description: user?.description || '',
    services: user?.services || [],
    website: user?.website || '',
    // Common
    status: user?.status || 'active'
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const userTypes = [
    { value: 'customer', label: 'Customer' },
    { value: 'practitioner', label: 'Practitioner' },
    { value: 'center', label: 'Wellness Center' }
  ];

  const statusOptions = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'pending', label: 'Pending' },
    { value: 'suspended', label: 'Suspended' }
  ];

  const specializationOptions = [
    { value: 'acupuncture', label: 'Acupuncture' },
    { value: 'massage', label: 'Massage Therapy' },
    { value: 'meditation', label: 'Meditation' },
    { value: 'yoga', label: 'Yoga Therapy' },
    { value: 'counseling', label: 'Counseling' },
    { value: 'nutrition', label: 'Nutrition' },
    { value: 'physiotherapy', label: 'Physiotherapy' },
    { value: 'aromatherapy', label: 'Aromatherapy' }
  ];

  const serviceOptions = [
    { value: 'acupuncture', label: 'Acupuncture' },
    { value: 'massage', label: 'Massage Therapy' },
    { value: 'meditation', label: 'Meditation Classes' },
    { value: 'yoga', label: 'Yoga Classes' },
    { value: 'counseling', label: 'Counseling Services' },
    { value: 'nutrition', label: 'Nutrition Consultation' },
    { value: 'physiotherapy', label: 'Physiotherapy' },
    { value: 'aromatherapy', label: 'Aromatherapy' }
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name === 'services') {
      const currentServices = formData.services || [];
      if (checked) {
        setFormData(prev => ({
          ...prev,
          services: [...currentServices, value]
        }));
      } else {
        setFormData(prev => ({
          ...prev,
          services: currentServices.filter(service => service !== value)
        }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Common validations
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

    // Type specific validations
    if (formData.type === 'practitioner') {
      if (!formData.specialization) {
        newErrors.specialization = 'Specialization is required';
      }
      if (!formData.qualifications.trim()) {
        newErrors.qualifications = 'Qualifications are required';
      }
    }

    if (formData.type === 'center') {
      if (!formData.centerName.trim()) {
        newErrors.centerName = 'Center name is required';
      }
      if (!formData.description.trim()) {
        newErrors.description = 'Description is required';
      }
      if (!formData.services || formData.services.length === 0) {
        newErrors.services = 'At least one service must be selected';
      }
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
    <form onSubmit={handleSubmit} className="user-form">
      <div className="form-sections">
        {/* Basic Information */}
        <div className="form-section">
          <h3 className="section-title">Basic Information</h3>
          
          <FormField
            label="User Type"
            type="select"
            name="type"
            value={formData.type}
            onChange={handleChange}
            options={userTypes}
            required
          />

          <FormField
            label={formData.type === 'center' ? 'Contact Person Name' : 'Full Name'}
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter full name"
            icon={User}
            required
            error={errors.name}
          />

          {formData.type === 'center' && (
            <FormField
              label="Center Name"
              type="text"
              name="centerName"
              value={formData.centerName}
              onChange={handleChange}
              placeholder="Enter center name"
              icon={Building}
              required
              error={errors.centerName}
            />
          )}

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

          <FormField
            label="Status"
            type="select"
            name="status"
            value={formData.status}
            onChange={handleChange}
            options={statusOptions}
            required
          />
        </div>

        {/* Address Information */}
        <div className="form-section">
          <h3 className="section-title">Address Information</h3>
          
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
        </div>

        {/* Practitioner Specific Fields */}
        {formData.type === 'practitioner' && (
          <div className="form-section">
            <h3 className="section-title">Professional Information</h3>
            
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
              label="Qualifications"
              type="textarea"
              name="qualifications"
              value={formData.qualifications}
              onChange={handleChange}
              placeholder="List your qualifications and certifications"
              rows={3}
              required
              error={errors.qualifications}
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
            />

            <FormField
              label="Bio"
              type="textarea"
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              placeholder="Tell us about yourself and your approach to healing"
              rows={4}
              helperText="This will be displayed on your public profile"
            />
          </div>
        )}

        {/* Center Specific Fields */}
        {formData.type === 'center' && (
          <div className="form-section">
            <h3 className="section-title">Center Information</h3>
            
            <FormField
              label="Description"
              type="textarea"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your wellness center"
              rows={4}
              required
              error={errors.description}
            />

            <FormField
              label="Website"
              type="url"
              name="website"
              value={formData.website}
              onChange={handleChange}
              placeholder="https://your-website.com"
            />

            <div className="services-section">
              <label className="field-label">
                Services Offered
                <span className="required-indicator">*</span>
              </label>
              <div className="services-grid">
                {serviceOptions.map((service) => (
                  <FormField
                    key={service.value}
                    type="checkbox"
                    name="services"
                    value={service.value}
                    onChange={handleChange}
                    label={service.label}
                    checked={formData.services?.includes(service.value)}
                  />
                ))}
              </div>
              {errors.services && (
                <div className="field-error">
                  <span>{errors.services}</span>
                </div>
              )}
            </div>
          </div>
        )}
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
          {user ? 'Update User' : 'Create User'}
        </Button>
      </div>
    </form>
  );
};

export default UserForm;