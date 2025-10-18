import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { 
  FileText, 
  Video, 
  Heart, 
  Plus, 
  Eye,
  Edit,
  Trash2,
  Filter,
  Download
} from 'lucide-react';
import DataTable from '../components/shared/DataTable';
import Button from '../components/shared/Button';
import Modal from '../components/shared/Modal';
import ContentForm from '../components/content/ContentForm';
import './ContentPage.css';

const ContentPage = () => {
  const navigate = useNavigate();
  const [selectedContent, setSelectedContent] = useState(null);
  const [showContentForm, setShowContentForm] = useState(false);
  const [contentType, setContentType] = useState('article');

  // Mock content data
  const content = [
    {
      id: 1,
      type: 'article',
      title: 'Benefits of Mindfulness Meditation',
      author: 'Dr. Sarah Johnson',
      status: 'published',
      publishDate: '2024-02-15',
      views: 1250,
      category: 'Meditation',
      excerpt: 'Discover how mindfulness meditation can transform your daily life...'
    },
    {
      id: 2,
      type: 'video',
      title: 'Yoga for Beginners: Basic Poses',
      author: 'Emma Wilson',
      status: 'published',
      publishDate: '2024-02-14',
      views: 890,
      duration: '15:30',
      category: 'Yoga',
      excerpt: 'Learn fundamental yoga poses perfect for beginners...'
    },
    {
      id: 3,
      type: 'story',
      title: 'My Journey with Acupuncture',
      author: 'Michael Chen',
      status: 'pending',
      submitDate: '2024-02-16',
      category: 'Acupuncture',
      excerpt: 'How acupuncture helped me overcome chronic pain...'
    },
    {
      id: 4,
      type: 'article',
      title: 'Understanding Holistic Healing',
      author: 'Dr. Lisa Anderson',
      status: 'draft',
      lastModified: '2024-02-13',
      category: 'General',
      excerpt: 'A comprehensive guide to holistic healing approaches...'
    }
  ];

  const therapies = [
    {
      id: 1,
      name: 'Acupuncture',
      description: 'Traditional Chinese medicine technique using thin needles',
      practitioners: 15,
      averagePrice: 85,
      status: 'active'
    },
    {
      id: 2,
      name: 'Massage Therapy',
      description: 'Therapeutic manipulation of soft tissues',
      practitioners: 22,
      averagePrice: 75,
      status: 'active'
    },
    {
      id: 3,
      name: 'Meditation',
      description: 'Mindfulness and meditation practices',
      practitioners: 8,
      averagePrice: 60,
      status: 'active'
    }
  ];

  const contentColumns = [
    {
      key: 'title',
      title: 'Title',
      sortable: true,
      render: (value, row) => (
        <div className="content-title-cell">
          <div className="content-type-icon">
            {row.type === 'article' && <FileText size={16} />}
            {row.type === 'video' && <Video size={16} />}
            {row.type === 'story' && <Heart size={16} />}
          </div>
          <div className="content-info">
            <div className="content-title">{value}</div>
            <div className="content-excerpt">{row.excerpt}</div>
          </div>
        </div>
      )
    },
    {
      key: 'author',
      title: 'Author',
      sortable: true
    },
    {
      key: 'category',
      title: 'Category',
      sortable: true,
      render: (value) => (
        <span className="category-tag">{value}</span>
      )
    },
    {
      key: 'status',
      title: 'Status',
      sortable: true,
      render: (value) => (
        <span className={`content-status ${value}`}>
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </span>
      )
    },
    {
      key: 'publishDate',
      title: 'Date',
      sortable: true,
      render: (value, row) => {
        const date = value || row.submitDate || row.lastModified;
        return date ? new Date(date).toLocaleDateString() : '-';
      }
    },
    {
      key: 'views',
      title: 'Views',
      sortable: true,
      render: (value) => value ? value.toLocaleString() : '-'
    }
  ];

  const therapyColumns = [
    {
      key: 'name',
      title: 'Therapy Name',
      sortable: true
    },
    {
      key: 'description',
      title: 'Description',
      sortable: false
    },
    {
      key: 'practitioners',
      title: 'Practitioners',
      sortable: true
    },
    {
      key: 'averagePrice',
      title: 'Avg. Price',
      sortable: true,
      render: (value) => `£${value}`
    },
    {
      key: 'status',
      title: 'Status',
      sortable: true,
      render: (value) => (
        <span className={`therapy-status ${value}`}>
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </span>
      )
    }
  ];

  const handleCreateContent = (type) => {
    setContentType(type);
    setSelectedContent(null);
    setShowContentForm(true);
  };

  const getContentStats = () => {
    const articles = content.filter(c => c.type === 'article').length;
    const videos = content.filter(c => c.type === 'video').length;
    const stories = content.filter(c => c.type === 'story').length;
    const pending = content.filter(c => c.status === 'pending').length;
    
    return { articles, videos, stories, pending };
  };

  const stats = getContentStats();

  return (
    <div className="content-page">
      <Routes>
        <Route path="/" element={
          <>
            <div className="page-header">
              <div className="header-content">
                <h1 className="page-title">Content Management</h1>
                <p className="page-subtitle">
                  Manage articles, videos, success stories, and therapies
                </p>
              </div>
              <div className="header-actions">
                <Button
                  variant="secondary"
                  icon={Download}
                >
                  Export
                </Button>
                <div className="create-dropdown">
                  <Button
                    variant="primary"
                    icon={Plus}
                    onClick={() => handleCreateContent('article')}
                  >
                    Create Content
                  </Button>
                </div>
              </div>
            </div>

            {/* Content Stats */}
            <div className="content-stats">
              <div className="stat-card articles">
                <div className="stat-icon">
                  <FileText size={24} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stats.articles}</div>
                  <div className="stat-label">Articles</div>
                </div>
                <Button
                  variant="ghost"
                  size="small"
                  onClick={() => navigate('/content/articles')}
                >
                  Manage
                </Button>
              </div>

              <div className="stat-card videos">
                <div className="stat-icon">
                  <Video size={24} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stats.videos}</div>
                  <div className="stat-label">Videos</div>
                </div>
                <Button
                  variant="ghost"
                  size="small"
                  onClick={() => handleCreateContent('video')}
                >
                  Add Video
                </Button>
              </div>

              <div className="stat-card stories">
                <div className="stat-icon">
                  <Heart size={24} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stats.stories}</div>
                  <div className="stat-label">Success Stories</div>
                </div>
                <Button
                  variant="ghost"
                  size="small"
                  onClick={() => navigate('/content/stories')}
                >
                  Review
                </Button>
              </div>

              <div className="stat-card pending">
                <div className="stat-icon">
                  <Eye size={24} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stats.pending}</div>
                  <div className="stat-label">Pending Review</div>
                </div>
                {stats.pending > 0 && (
                  <Button
                    variant="ghost"
                    size="small"
                  >
                    Review
                  </Button>
                )}
              </div>
            </div>

            {/* Recent Content */}
            <div className="content-table-container">
              <div className="section-header">
                <h2 className="section-title">Recent Content</h2>
                <Button
                  variant="ghost"
                  onClick={() => navigate('/content/articles')}
                >
                  View All
                </Button>
              </div>
              
              <DataTable
                data={content}
                columns={contentColumns}
                searchable={true}
                onRowClick={setSelectedContent}
              />
            </div>
          </>
        } />
        
        <Route path="/articles" element={
          <div>
            <div className="page-header">
              <div className="header-content">
                <h1 className="page-title">Articles & Media</h1>
                <p className="page-subtitle">Manage published articles and media content</p>
              </div>
              <div className="header-actions">
                <Button
                  variant="primary"
                  icon={Plus}
                  onClick={() => handleCreateContent('article')}
                >
                  New Article
                </Button>
              </div>
            </div>
            <DataTable
              data={content.filter(c => c.type === 'article' || c.type === 'video')}
              columns={contentColumns}
              searchable={true}
              filterable={true}
              exportable={true}
              onRowClick={setSelectedContent}
            />
          </div>
        } />
        
        <Route path="/stories" element={
          <div>
            <div className="page-header">
              <div className="header-content">
                <h1 className="page-title">Success Stories</h1>
                <p className="page-subtitle">Review and manage user success stories</p>
              </div>
            </div>
            <DataTable
              data={content.filter(c => c.type === 'story')}
              columns={contentColumns}
              searchable={true}
              onRowClick={setSelectedContent}
            />
          </div>
        } />
        
        <Route path="/therapies" element={
          <div>
            <div className="page-header">
              <div className="header-content">
                <h1 className="page-title">Therapies</h1>
                <p className="page-subtitle">Manage available therapy types</p>
              </div>
              <div className="header-actions">
                <Button
                  variant="primary"
                  icon={Plus}
                >
                  Add Therapy
                </Button>
              </div>
            </div>
            <DataTable
              data={therapies}
              columns={therapyColumns}
              searchable={true}
              filterable={true}
            />
          </div>
        } />
      </Routes>

      {/* Content Form Modal */}
      <Modal
        isOpen={showContentForm}
        onClose={() => setShowContentForm(false)}
        title={`Create ${contentType.charAt(0).toUpperCase() + contentType.slice(1)}`}
        size="large"
      >
        <ContentForm
          type={contentType}
          content={selectedContent}
          onSubmit={(data) => {
            console.log('Creating content:', data);
            setShowContentForm(false);
          }}
          onCancel={() => setShowContentForm(false)}
        />
      </Modal>
    </div>
  );
};

export default ContentPage;