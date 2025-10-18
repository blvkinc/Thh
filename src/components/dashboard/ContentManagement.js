import React from 'react';
import { Plus, FileText, Video, Heart, Eye, Edit, Calendar } from 'lucide-react';
import './ContentManagement.css';

const ContentManagement = () => {
  const contentStats = {
    articles: 156,
    videos: 89,
    therapies: 24,
    pending: 7
  };

  const recentContent = [
    {
      id: 1,
      type: 'article',
      title: 'Benefits of Mindfulness Meditation',
      author: 'Dr. Sarah Johnson',
      date: '2 hours ago',
      status: 'published',
      thumbnail: null
    },
    {
      id: 2,
      type: 'video',
      title: 'Yoga for Beginners: Basic Poses',
      author: 'Emma Wilson',
      date: '1 day ago',
      status: 'published',
      thumbnail: null
    },
    {
      id: 3,
      type: 'story',
      title: 'My Journey with Acupuncture',
      author: 'Michael Chen',
      date: '2 days ago',
      status: 'pending',
      thumbnail: null
    },
    {
      id: 4,
      type: 'article',
      title: 'Understanding Holistic Healing',
      author: 'Dr. Lisa Anderson',
      date: '3 days ago',
      status: 'published',
      thumbnail: null
    }
  ];

  const quickActions = [
    {
      icon: Plus,
      label: 'Add New Article/Video',
      description: 'Create new content',
      color: 'blue',
      primary: true
    },
    {
      icon: FileText,
      label: 'Manage Therapies',
      description: 'Edit therapy listings',
      color: 'green'
    },
    {
      icon: Heart,
      label: 'Review Pending Content',
      description: `${contentStats.pending} items waiting`,
      color: 'orange',
      badge: contentStats.pending
    }
  ];

  const handleQuickAction = (action) => {
    console.log(`Performing action: ${action}`);
  };

  const handleContentAction = (contentId, action) => {
    console.log(`${action} content ${contentId}`);
  };

  const getContentIcon = (type) => {
    switch (type) {
      case 'article':
        return <FileText size={16} />;
      case 'video':
        return <Video size={16} />;
      case 'story':
        return <Heart size={16} />;
      default:
        return <FileText size={16} />;
    }
  };

  const getStatusBadge = (status) => {
    return (
      <span className={`status-badge ${status}`}>
        {status === 'published' ? 'Published' : 'Pending'}
      </span>
    );
  };

  return (
    <div className="content-management">
      <div className="content-header">
        <h2 className="section-title">Content & Media Management</h2>
      </div>

      {/* Quick Action Buttons */}
      <div className="quick-actions">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return (
            <button
              key={index}
              className={`action-button ${action.color} ${action.primary ? 'primary' : ''}`}
              onClick={() => handleQuickAction(action.label)}
            >
              <div className="action-icon">
                <Icon size={20} />
                {action.badge && (
                  <span className="action-badge">{action.badge}</span>
                )}
              </div>
              <div className="action-content">
                <span className="action-label">{action.label}</span>
                <span className="action-description">{action.description}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Content Statistics */}
      <div className="content-stats">
        <h3 className="stats-title">Content Statistics</h3>
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-icon articles">
              <FileText size={20} />
            </div>
            <div className="stat-content">
              <span className="stat-value">{contentStats.articles}</span>
              <span className="stat-label">Articles Published</span>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-icon videos">
              <Video size={20} />
            </div>
            <div className="stat-content">
              <span className="stat-value">{contentStats.videos}</span>
              <span className="stat-label">Videos Available</span>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-icon therapies">
              <Heart size={20} />
            </div>
            <div className="stat-content">
              <span className="stat-value">{contentStats.therapies}</span>
              <span className="stat-label">Therapies Listed</span>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-icon pending">
              <Calendar size={20} />
            </div>
            <div className="stat-content">
              <span className="stat-value">{contentStats.pending}</span>
              <span className="stat-label">Pending Review</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Content Activity */}
      <div className="recent-content">
        <div className="content-activity-header">
          <h3 className="activity-title">Recent Content Activity</h3>
          <button className="view-all-btn">View All</button>
        </div>

        <div className="content-list">
          {recentContent.map((content) => (
            <div key={content.id} className="content-item">
              <div className="content-info">
                <div className="content-header-item">
                  <div className="content-thumbnail">
                    {content.thumbnail ? (
                      <img src={content.thumbnail} alt={content.title} />
                    ) : (
                      <div className="thumbnail-placeholder">
                        {getContentIcon(content.type)}
                      </div>
                    )}
                  </div>
                  
                  <div className="content-details">
                    <h4 className="content-title">{content.title}</h4>
                    <div className="content-meta">
                      <span className="content-author">by {content.author}</span>
                      <span className="content-date">{content.date}</span>
                    </div>
                  </div>
                </div>
                
                {getStatusBadge(content.status)}
              </div>

              <div className="content-actions">
                <button 
                  className="content-action-btn view"
                  onClick={() => handleContentAction(content.id, 'view')}
                  title="View content"
                >
                  <Eye size={16} />
                </button>
                <button 
                  className="content-action-btn edit"
                  onClick={() => handleContentAction(content.id, 'edit')}
                  title="Edit content"
                >
                  <Edit size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContentManagement;