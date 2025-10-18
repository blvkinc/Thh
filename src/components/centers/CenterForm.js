import React, { useState } from 'react';
import { Building, User, Mail, Phone, MapPin, Globe, Upload, Plus, Trash2, Clock } from 'lucide-react';
import FormField from '../shared/FormField';
import Button from '../shared/Button';
import './CenterForm.css';

const CenterForm = ({ center = null, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    // Basic Information
    name: center?.name || '',
    contactPerson: center?.contactPerson || '',
    email: center?.email || '',
    phone: center?.phone || '',
    website: center?.website || '',
    description: center?.description || '',
    logo: center?.logo || null,
    
    // Location Information
    address: center?.address || '',
    city: center?.city || '',
    country: center?.country || 'United Kingdom',
    
    // Services & Facilities
    services: center?.services || [],
    facilities: center?.facilities || [],
    
    // Operating Hours
    operatingHours: center?.operatingHours || {
      monday: '',
      tuesday: '',
      wednesday: '',
      thursday: '',
      friday: '',
      saturday: '',
      sunday: ''
    },
    
    // Business Information
    businessLicense: center?.businessLicense || '',
    insuranceProvider: center?.insuranceProvider || '',
    establishedYear: center?.establishedYear || '',
    
    // Status
    status: center?.status || 'pending'
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const statusOptions = [
    { value: 'pending', label: 'Pending Approval' },
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'suspended', label: 'Suspended' }
  ];

  const serviceOptions = [
    'Acupuncture',
    'Massage Therapy',
    'Yoga Classes',
    'Meditation',
    'Counseling',
    'Nutrition Counseling',
    'Physiotherapy',
    'Aromatherapy',
    'Reflexology',
    'Reiki Healing',
    'Naturopathy',
    'Homeopathy',
    'Herbal Medicine',
    'Chiropractic',
    'Osteopathy'
  ];

  const facilityOptions = [
    'Private Treatment Rooms',
    'Group Class Studio',
    'Reception Area',
    'Waiting Area',
    'Parking Available',
    'Wheelchair Accessible',
    'Changing Rooms',
    'Shower Facilities',
    'Meditation Room',
    'Garden/Outdoor Space',
    'Kitchen/Tea Room',
    'Library/Reading Area',
    'Children\'s Area',
    'Wi-Fi Available',
    'Air Conditioning'
  ];

  const timeSlots = [
    { value: '', label: 'Closed' },
    { value: '08:00-20:00', label: '8:00 AM - 8:00 PM' },
    { value: '09:00-18:00', label: '9:00 AM - 6:00 PM' },
    { value: '10:00-17:00', label: '10:00 AM - 5:00 PM' },
    { value: '08:00-17:00', label: '8:00 AM - 5:00 PM' },
    { value: '09:00-17:00', label: '9:00 AM - 5:00 PM' },
    { value: '10:00-16:00', label: '10:00 AM - 4:00 PM' },
    { value: '09:00-15:00', label: '9:00 AM - 3:00 PM' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name.startsWith('operatingHours.')) {
      const day = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        operatingHours: {
          ...prev.operatingHours,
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

  const handleMultiSelectChange = (field, value, checked) => {
    setFormData(prev => ({
      ...prev,
      [field]: checked 
        ? [...prev[field], value]
        : prev[field].filter(item => item !== value)
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    // Basic Information
    if (!formData.name.trim()) {
      newErrors.name = 'Center name is required';
    }

    if (!formData.contactPerson.trim()) {
      newErrors.contactPerson = 'Contact person is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    // Location Information
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }

    // Services
    if (formData.services.length === 0) {
      newErrors.services = 'At least one service must be selected';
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
    <form onSubmit={handleSubmit} className="center-form">
      <div className="form-sections">
        {/* Basic Information */}
        <div className="form-section">
          <h3 className="section-title">Basic Information</h3>
          
          <div className="logo-upload-section">
            <div className="logo-upload">
              {formData.logo ? (
                <div className="logo-preview">
                  <img src={formData.logo} alt="Logo" />
                  <button
                    type="button"
                    className="remove-logo-btn"
                    onClick={() => setFormData(prev => ({ ...prev, logo: null }))}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ) : (
                <div className="logo-placeholder">
                  <Upload size={24} />
                  <span>Upload Logo</span>
                </div>
              )}
            </div>
          </div>

          <FormField
            label="Center Name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter wellness center name"
            icon={Building}
            required
            error={errors.name}
          />

          <FormField
            label="Contact Person"
            type="text"
            name="contactPerson"
            value={formData.contactPerson}
            onChange={handleChange}
            placeholder="Enter contact person name"
            icon={User}
            required
            error={errors.contactPerson}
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
            label="Website"
            type="url"
            name="website"
            value={formData.website}
            onChange={handleChange}
            placeholder="https://your-website.com"
            icon={Globe}
          />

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
            helperText="This will be displayed on your public profile"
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
            required
            error={errors.address}
          />

          <div className="form-row">
            <FormField
              label="City"
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Enter city"
              required
              error={errors.city}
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

        {/* Services */}
        <div className="form-section">
          <h3 className="section-title">Services Offered</h3>
          
          <div className="services-grid">
            {serviceOptions.map((service) => (
              <FormField
                key={service}
                type="checkbox"
                name="services"
                value={service}
                onChange={(e) => handleMultiSelectChange('services', service, e.target.checked)}
                label={service}
                checked={formData.services.includes(service)}
              />
            ))}
          </div>
          
          {errors.services && (
            <div className="field-error">
              <span>{errors.services}</span>
            </div>
          )}
        </div>

        {/* Facilities */}
        <div className="form-section">
          <h3 className="section-title">Facilities & Amenities</h3>
          
          <div className="facilities-grid">
            {facilityOptions.map((facility) => (
              <FormField
                key={facility}
                type="checkbox"
                name="facilities"
                value={facility}
                onChange={(e) => handleMultiSelectChange('facilities', facility, e.target.checked)}
                label={facility}
                checked={formData.facilities.includes(facility)}
              />
            ))}
          </div>
        </div>

        {/* Operating Hours */}
        <div className="form-section">
          <h3 className="section-title">Operating Hours</h3>
          
          <div className="hours-grid">
            {Object.keys(formData.operatingHours).map(day => (
              <FormField
                key={day}
                label={day.charAt(0).toUpperCase() + day.slice(1)}
                type="select"
                name={`operatingHours.${day}`}
                value={formData.operatingHours[day]}
                onChange={handleChange}
                options={timeSlots}
                icon={Clock}
              />
            ))}
          </div>
        </div>

        {/* Business Information */}
        <div className="form-section">
          <h3 className="section-title">Business Information</h3>
          
          <div className="form-row">
            <FormField
              label="Business License Number"
              type="text"
              name="businessLicense"
              value={formData.businessLicense}
              onChange={handleChange}
              placeholder="Enter business license number"
            />

            <FormField
              label="Established Year"
              type="number"
              name="establishedYear"
              value={formData.establishedYear}
              onChange={handleChange}
              placeholder="2020"
              min="1900"
              max={new Date().getFullYear()}
            />
          </div>

          <FormField
            label="Insurance Provider"
            type="text"
            name="insuranceProvider"
            value={formData.insuranceProvider}
            onChange={handleChange}
            placeholder="Enter insurance provider name"
          />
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
          {center ? 'Update Center' : 'Create Center'}
        </Button>
      </div>
    </form>
  );
};

export default CenterForm;