import React, { useState } from 'react';
import { Clock, MapPin, User, Eye, Check, X, Filter } from 'lucide-react';
import './ApprovalQueue.css';

const ApprovalQueue = () => {
  const [activeTab, setActiveTab] = useState('centers');
  const [filter, setFilter] = useState('all');

  const pendingCenters = [
    {
      id: 1,
      name: 'Serenity Wellness Center',
      location: 'London, UK',
      submittedDate: '2 hours ago',
      status: 'new',
      logo: null
    },
    {
      id: 2,
      name: 'Mindful Healing Hub',
      location: 'Manchester, UK',
      submittedDate: '1 day ago',
      status: 'under-review',
      logo: null
    },
    {
      id: 3,
      name: 'Holistic Health Center',
      location: 'Birmingham, UK',
      submittedDate: '3 days ago',
      status: 'new',
      logo: null
    }
  ];

  const pendingStories = [
    {
      id: 1,
      title: 'How meditation changed my life completely',
      excerpt: 'After struggling with anxiety for years, I discovered the power of daily meditation...',
      submittedBy: 'Sarah Johnson',
      submittedDate: '4 hours ago',
      therapyType: 'Meditation'
    },
    {
      id: 2,
      title: 'My journey to recovery through acupuncture',
      excerpt: 'Chronic pain had taken over my life until I found an amazing acupuncturist...',
      submittedBy: 'Michael Chen',
      submittedDate: '1 day ago',
      therapyType: 'Acupuncture'
    },
    {
      id: 3,
      title: 'Finding peace through yoga therapy',
      excerpt: 'Yoga therapy helped me overcome trauma and find inner peace...',
      submittedBy: 'Emma Wilson',
      submittedDate: '2 days ago',
      therapyType: 'Yoga'
    }
  ];

  const totalPending = pendingCenters.length + pendingStories.length;

  const handleApprove = (id, type) => {
    console.log(`Approving ${type} with id: ${id}`);
  };

  const handleReject = (id, type) => {
    console.log(`Rejecting ${type} with id: ${id}`);
  };

  const handleReview = (id, type) => {
    console.log(`Reviewing ${type} with id: ${id}`);
  };

  return (
    <div className="approval-queue">
      <div className="queue-header">
        <div className="queue-title-section">
          <h2 className="queue-title">Approval Queue</h2>
          {totalPending > 0 && (
            <span className="pending-badge">{totalPending}</span>
          )}
        </div>
        
        <div className="queue-controls">
          <select 
            className="filter-select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All</option>
            <option value="urgent">Urgent</option>
            <option value="recent">Recent</option>
          </select>
          <Filter size={16} className="filter-icon" />
        </div>
      </div>

      <div className="queue-tabs">
        <button 
          className={`tab-button ${activeTab === 'centers' ? 'active' : ''}`}
          onClick={() => setActiveTab('centers')}
        >
          Wellness Centers
          {pendingCenters.length > 0 && (
            <span className="tab-badge">{pendingCenters.length}</span>
          )}
        </button>
        <button 
          className={`tab-button ${activeTab === 'stories' ? 'active' : ''}`}
          onClick={() => setActiveTab('stories')}
        >
          Success Stories
          {pendingStories.length > 0 && (
            <span className="tab-badge">{pendingStories.length}</span>
          )}
        </button>
      </div>

      <div className="queue-content">
        {activeTab === 'centers' && (
          <div className="centers-list">
            {pendingCenters.length === 0 ? (
              <div className="empty-state">
                <p>No pending wellness centers</p>
              </div>
            ) : (
              pendingCenters.map((center) => (
                <div key={center.id} className="queue-item">
                  <div className="item-info">
                    <div className="item-header">
                      <div className="item-avatar">
                        {center.logo ? (
                          <img src={center.logo} alt={center.name} />
                        ) : (
                          <div className="avatar-placeholder">
                            {center.name.charAt(0)}
                          </div>
                        )}
                      </div>
                      <div className="item-details">
                        <h4 className="item-title">{center.name}</h4>
                        <div className="item-meta">
                          <span className="meta-item">
                            <MapPin size={14} />
                            {center.location}
                          </span>
                          <span className="meta-item">
                            <Clock size={14} />
                            {center.submittedDate}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className={`status-badge ${center.status}`}>
                      {center.status === 'new' ? 'New' : 'Under Review'}
                    </div>
                  </div>
                  
                  <div className="item-actions">
                    <button 
                      className="action-btn review"
                      onClick={() => handleReview(center.id, 'center')}
                    >
                      <Eye size={16} />
                      Review
                    </button>
                    <button 
                      className="action-btn approve"
                      onClick={() => handleApprove(center.id, 'center')}
                    >
                      <Check size={16} />
                    </button>
                    <button 
                      className="action-btn reject"
                      onClick={() => handleReject(center.id, 'center')}
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'stories' && (
          <div className="stories-list">
            {pendingStories.length === 0 ? (
              <div className="empty-state">
                <p>No pending success stories</p>
              </div>
            ) : (
              pendingStories.map((story) => (
                <div key={story.id} className="queue-item">
                  <div className="item-info">
                    <div className="story-content">
                      <h4 className="item-title">{story.title}</h4>
                      <p className="story-excerpt">{story.excerpt}</p>
                      <div className="story-meta">
                        <span className="meta-item">
                          <User size={14} />
                          {story.submittedBy}
                        </span>
                        <span className="meta-item">
                          <Clock size={14} />
                          {story.submittedDate}
                        </span>
                        <span className="therapy-tag">{story.therapyType}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="item-actions">
                    <button 
                      className="action-btn review"
                      onClick={() => handleReview(story.id, 'story')}
                    >
                      <Eye size={16} />
                      Review
                    </button>
                    <button 
                      className="action-btn approve"
                      onClick={() => handleApprove(story.id, 'story')}
                    >
                      <Check size={16} />
                    </button>
                    <button 
                      className="action-btn reject"
                      onClick={() => handleReject(story.id, 'story')}
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ApprovalQueue;