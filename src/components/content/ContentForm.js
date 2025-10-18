import React, { useState } from 'react';
import { FileText, Video, Heart, Upload } from 'lucide-react';
import FormField from '../shared/FormField';
import Button from '../shared/Button';
import './ContentForm.css';

const ContentForm = ({ type = 'article', content = null, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: content?.title || '',
    excerpt: content?.excerpt || '',
    content: content?.content || '',
    category: content?.category || '',
    tags: content?.tags || [],
    status: content?.status || 'draft',
    // Video specific
    videoUrl: content?.videoUrl || '',
    duration: content?.duration || '',
    // Story specific
    therapyType: content?.therapyType || '',
    practitionerName: content?.practitionerName || '',
    // Common
    featuredImage: content?.featuredImage || null
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const categories = [
    { value: 'acupuncture', label: 'Acupuncture' },
    { value: 'massage', label: 'Massage Therapy' },
    { value: 'meditation', label: 'Meditation' },
    { value: 'yoga', label: 'Yoga' },
    { value: 'nutrition', label: 'Nutrition' },
    { value: 'general', label: 'General Wellness' }
  ];

  const statusOptions = [
    { value: 'draft', label: 'Draft' },
    { value: 'published', label: 'Published' },
    { value: 'archived', label: 'Archived' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.excerpt.trim()) {
      newErrors.excerpt = 'Excerpt is required';
    }

    if (type !== 'story' && !formData.content.trim()) {
      newErrors.content = 'Content is required';
    }

    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    if (type === 'video') {
      if (!formData.videoUrl.trim()) {
        newErrors.videoUrl = 'Video URL is required';
      }
    }

    if (type === 'story') {
      if (!formData.therapyType) {
        newErrors.therapyType = 'Therapy type is required';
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
      await onSubmit({ ...formData, type });
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setLoading(false);
    }
  };

  const getFormTitle = () => {
    switch (type) {
      case 'article':
        return content ? 'Edit Article' : 'Create Article';
      case 'video':
        return content ? 'Edit Video' : 'Add Video';
      case 'story':
        return content ? 'Edit Story' : 'Review Success Story';
      default:
        return 'Create Content';
    }
  };

  const getFormIcon = () => {
    switch (type) {
      case 'article':
        return <FileText size={20} />;
      case 'video':
        return <Video size={20} />;
      case 'story':
        return <Heart size={20} />;
      default:
        return <FileText size={20} />;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="content-form">
      <div className="form-header">
        <div className="form-title-section">
          <div className="form-icon">
            {getFormIcon()}
          </div>
          <h2 className="form-title">{getFormTitle()}</h2>
        </div>
      </div>

      <div className="form-sections">
        {/* Basic Information */}
        <div className="form-section">
          <h3 className="section-title">Basic Information</h3>
          
          <FormField
            label="Title"
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder={`Enter ${type} title`}
            required
            error={errors.title}
          />

          <FormField
            label="Excerpt"
            type="textarea"
            name="excerpt"
            value={formData.excerpt}
            onChange={handleChange}
            placeholder="Brief description or summary"
            rows={3}
            required
            error={errors.excerpt}
            helperText="This will be displayed in content previews"
          />

          <div className="form-row">
            <FormField
              label="Category"
              type="select"
              name="category"
              value={formData.category}
              onChange={handleChange}
              options={categories}
              placeholder="Select category"
              required
              error={errors.category}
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
        </div>

        {/* Content Section */}
        {type !== 'story' && (
          <div className="form-section">
            <h3 className="section-title">Content</h3>
            
            <FormField
              label="Content"
              type="textarea"
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder={`Write your ${type} content here...`}
              rows={12}
              required
              error={errors.content}
            />
          </div>
        )}

        {/* Video Specific Fields */}
        {type === 'video' && (
          <div className="form-section">
            <h3 className="section-title">Video Details</h3>
            
            <FormField
              label="Video URL"
              type="url"
              name="videoUrl"
              value={formData.videoUrl}
              onChange={handleChange}
              placeholder="https://youtube.com/watch?v=..."
              required
              error={errors.videoUrl}
              helperText="YouTube, Vimeo, or direct video URL"
            />

            <FormField
              label="Duration"
              type="text"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              placeholder="e.g., 15:30"
              helperText="Format: MM:SS or HH:MM:SS"
            />
          </div>
        )}

        {/* Story Specific Fields */}
        {type === 'story' && (
          <div className="form-section">
            <h3 className="section-title">Story Details</h3>
            
            <FormField
              label="Therapy Type"
              type="select"
              name="therapyType"
              value={formData.therapyType}
              onChange={handleChange}
              options={categories}
              placeholder="Select therapy type"
              required
              error={errors.therapyType}
            />

            <FormField
              label="Practitioner Name"
              type="text"
              name="practitionerName"
              value={formData.practitionerName}
              onChange={handleChange}
              placeholder="Name of the practitioner (optional)"
              helperText="Leave blank if customer prefers anonymity"
            />

            <FormField
              label="Full Story"
              type="textarea"
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="The complete success story..."
              rows={10}
              helperText="This is the customer's submitted story"
            />
          </div>
        )}

        {/* Media Section */}
        <div className="form-section">
          <h3 className="section-title">Featured Image</h3>
          
          <div className="image-upload-section">
            <div className="image-upload-area">
              {formData.featuredImage ? (
                <div className="image-preview">
                  <img src={formData.featuredImage} alt="Featured" />
                  <button
                    type="button"
                    className="remove-image-btn"
                    onClick={() => setFormData(prev => ({ ...prev, featuredImage: null }))}
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="upload-placeholder">
                  <Upload size={32} />
                  <p>Click to upload featured image</p>
                  <p className="upload-hint">PNG, JPG up to 2MB</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Tags Section */}
        <div className="form-section">
          <h3 className="section-title">Tags</h3>
          
          <FormField
            label="Tags"
            type="text"
            name="tags"
            value={formData.tags.join(', ')}
            onChange={(e) => {
              const tags = e.target.value.split(',').map(tag => tag.trim()).filter(Boolean);
              setFormData(prev => ({ ...prev, tags }));
            }}
            placeholder="healing, wellness, mindfulness"
            helperText="Separate tags with commas"
          />
          
          {formData.tags.length > 0 && (
            <div className="tags-preview">
              {formData.tags.map((tag, index) => (
                <span key={index} className="tag-preview">
                  {tag}
                </span>
              ))}
            </div>
          )}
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
        
        {type === 'story' && content?.status === 'pending' && (
          <>
            <Button
              type="button"
              variant="danger"
              disabled={loading}
            >
              Reject Story
            </Button>
            <Button
              type="submit"
              variant="success"
              loading={loading}
            >
              Approve Story
            </Button>
          </>
        )}
        
        {type !== 'story' && (
          <Button
            type="submit"
            variant="primary"
            loading={loading}
          >
            {content ? 'Update' : 'Create'} {type.charAt(0).toUpperCase() + type.slice(1)}
          </Button>
        )}
      </div>
    </form>
  );
};

export default ContentForm;