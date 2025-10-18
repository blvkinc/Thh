import React, { useState } from 'react';
import { 
  UserPlus, 
  Calendar, 
  X, 
  AlertTriangle, 
  RefreshCw, 
  Filter,
  Clock,
  ChevronDown
} from 'lucide-react';
import './ActivityFeed.css';

const ActivityFeed = () => {
  const [filter, setFilter] = useState('all');
  const [dateRange, setDateRange] = useState('today');

  const activities = [
    {
      id: 1,
      type: 'registration',
      icon: UserPlus,
      color: 'blue',
      title: 'New Customer Registration',
      description: 'Sarah Johnson joined as a new customer',
      actor: 'Sarah Johnson',
      timestamp: '2 minutes ago',
      actionable: false
    },
    {
      id: 2,
      type: 'booking',
      icon: Calendar,
      color: 'green',
      title: 'Booking Confirmed',
      description: 'Michael Chen booked a session with Dr. Smith',
      actor: 'Michael Chen',
      timestamp: '5 minutes ago',
      actionable: false
    },
    {
      id: 3,
      type: 'dispute',
      icon: AlertTriangle,
      color: 'red',
      title: 'Payment Dispute Raised',
      description: 'Emma Wilson disputed a charge for session #12345',
      actor: 'Emma Wilson',
      timestamp: '12 minutes ago',
      actionable: true,
      actionText: 'Resolve Dispute'
    },
    {
      id: 4,
      type: 'cancellation',
      icon: X,
      color: 'orange',
      title: 'Session Cancelled',
      description: 'James Brown cancelled his upcoming session',
      actor: 'James Brown',
      timestamp: '18 minutes ago',
      actionable: false
    },
    {
      id: 5,
      type: 'registration',
      icon: UserPlus,
      color: 'blue',
      title: 'New Practitioner Registration',
      description: 'Dr. Lisa Anderson registered as a new practitioner',
      actor: 'Dr. Lisa Anderson',
      timestamp: '25 minutes ago',
      actionable: false
    },
    {
      id: 6,
      type: 'booking',
      icon: Calendar,
      color: 'green',
      title: 'Booking Completed',
      description: 'Anna Taylor completed her session with Wellness Center',
      actor: 'Anna Taylor',
      timestamp: '32 minutes ago',
      actionable: false
    },
    {
      id: 7,
      type: 'dispute',
      icon: AlertTriangle,
      color: 'red',
      title: 'Service Quality Complaint',
      description: 'Robert Wilson filed a complaint about service quality',
      actor: 'Robert Wilson',
      timestamp: '45 minutes ago',
      actionable: true,
      actionText: 'Review Complaint'
    },
    {
      id: 8,
      type: 'registration',
      icon: UserPlus,
      color: 'blue',
      title: 'New Wellness Center',
      description: 'Harmony Healing Center submitted registration',
      actor: 'Harmony Healing Center',
      timestamp: '1 hour ago',
      actionable: false
    }
  ];

  const filterOptions = [
    { value: 'all', label: 'All Activities' },
    { value: 'registration', label: 'Registrations' },
    { value: 'booking', label: 'Bookings' },
    { value: 'cancellation', label: 'Cancellations' },
    { value: 'dispute', label: 'Disputes' }
  ];

  const filteredActivities = filter === 'all' 
    ? activities 
    : activities.filter(activity => activity.type === filter);

  const handleRefresh = () => {
    console.log('Refreshing activity feed...');
  };

  const handleAction = (activityId, actionType) => {
    console.log(`Performing action ${actionType} for activity ${activityId}`);
  };

  const handleActivityClick = (activity) => {
    console.log('View activity details:', activity);
  };

  const getActivityIcon = (activity) => {
    const Icon = activity.icon;
    return <Icon size={20} />;
  };

  return (
    <div className="activity-feed">
      <div className="feed-header">
        <div className="header-title">
          <h2 className="feed-title">Recent Activity Feed</h2>
          <p className="feed-subtitle">Real-time platform events and user actions</p>
        </div>
        
        <div className="header-controls">
          <button className="refresh-btn" onClick={handleRefresh}>
            <RefreshCw size={16} />
          </button>
        </div>
      </div>

      <div className="feed-filters">
        <div className="filter-group">
          <Filter size={16} className="filter-icon" />
          <select 
            className="filter-select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            {filterOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <Clock size={16} className="filter-icon" />
          <select 
            className="filter-select"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
        </div>
      </div>

      <div className="activity-timeline">
        {filteredActivities.length === 0 ? (
          <div className="empty-state">
            <p>No activities found for the selected filters</p>
          </div>
        ) : (
          filteredActivities.map((activity, index) => (
            <div 
              key={activity.id} 
              className="timeline-item"
              onClick={() => handleActivityClick(activity)}
            >
              <div className="timeline-connector">
                <div className={`timeline-dot ${activity.color}`}>
                  {getActivityIcon(activity)}
                </div>
                {index < filteredActivities.length - 1 && (
                  <div className="timeline-line"></div>
                )}
              </div>

              <div className="timeline-content">
                <div className="activity-header">
                  <h4 className="activity-title">{activity.title}</h4>
                  <span className="activity-timestamp">{activity.timestamp}</span>
                </div>

                <p className="activity-description">{activity.description}</p>

                <div className="activity-footer">
                  <span className="activity-actor">by {activity.actor}</span>
                  {activity.actionable && (
                    <button 
                      className={`action-button ${activity.color}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAction(activity.id, activity.type);
                      }}
                    >
                      {activity.actionText}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="feed-footer">
        <button className="load-more-btn">
          <span>Load More Activities</span>
          <ChevronDown size={16} />
        </button>
      </div>
    </div>
  );
};

export default ActivityFeed;