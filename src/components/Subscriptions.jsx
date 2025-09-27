import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  Pause,
  Play,
  X,
  CheckCircle,
  Clock,
  AlertCircle,
  Users
} from 'lucide-react';
import { subscriptionsAPI } from '../services/api';
import './Subscriptions.css';

const Subscriptions = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedSubscription, setSelectedSubscription] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchSubscriptions();
  }, [currentPage, searchTerm, statusFilter]);

  const fetchSubscriptions = async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        limit: 10,
        search: searchTerm || undefined,
        status: statusFilter !== 'all' ? statusFilter : undefined
      };
      
      const response = await subscriptionsAPI.getSubscriptions(params);
      setSubscriptions(response.data.subscriptions);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Error fetching subscriptions:', error);
      // Set mock data for demo
      setSubscriptions([
        {
          _id: '1',
          customer: { name: 'John Doe', email: 'john@example.com', phone: '9876543210' },
          plan: { name: 'Weekly Lunch Plan', type: 'weekly' },
          status: 'active',
          startDate: '2024-01-01',
          endDate: '2024-12-31',
          totalAmount: 2000,
          nextDeliveryDate: '2024-01-15'
        },
        {
          _id: '2',
          customer: { name: 'Jane Smith', email: 'jane@example.com', phone: '9876543211' },
          plan: { name: 'Monthly Dinner Plan', type: 'monthly' },
          status: 'paused',
          startDate: '2024-01-01',
          endDate: '2024-12-31',
          totalAmount: 5000,
          nextDeliveryDate: null
        }
      ]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (subscriptionId, newStatus) => {
    try {
      await subscriptionsAPI.updateSubscriptionStatus(subscriptionId, newStatus);
      fetchSubscriptions();
    } catch (error) {
      console.error('Error updating subscription status:', error);
    }
  };

  const getStatusIcon = (status) => {
    const icons = {
      active: CheckCircle,
      paused: Pause,
      cancelled: X,
      expired: Clock,
      completed: CheckCircle
    };
    return icons[status] || AlertCircle;
  };

  const getStatusColor = (status) => {
    const colors = {
      active: '#10b981',
      paused: '#f59e0b',
      cancelled: '#ef4444',
      expired: '#6b7280',
      completed: '#3b82f6'
    };
    return colors[status] || '#6b7280';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getDaysRemaining = (endDate) => {
    const today = new Date();
    const end = new Date(endDate);
    const diffTime = end - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  if (loading) {
    return (
      <div className="subscriptions-loading">
        <div className="loading-spinner"></div>
        <p>Loading subscriptions...</p>
      </div>
    );
  }

  return (
    <div className="subscriptions-container">
      {/* Header */}
      <div className="subscriptions-header">
        <div className="header-left">
          <h2>Subscriptions Management</h2>
          <p>Manage customer subscription plans</p>
        </div>
      </div>

      {/* Filters */}
      <div className="subscriptions-filters">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search subscriptions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="filter-group">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="paused">Paused</option>
            <option value="cancelled">Cancelled</option>
            <option value="expired">Expired</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Subscriptions List */}
      <div className="subscriptions-list">
        {subscriptions.length > 0 ? (
          subscriptions.map((subscription) => {
            const StatusIcon = getStatusIcon(subscription.status);
            const daysRemaining = getDaysRemaining(subscription.endDate);
            
            return (
              <div key={subscription._id} className="subscription-card">
                <div className="subscription-header">
                  <div className="subscription-info">
                    <h3>{subscription.customer.name}</h3>
                    <p>{subscription.customer.email}</p>
                    <span className="subscription-plan">{subscription.plan.name}</span>
                  </div>
                  
                  <div className="subscription-status">
                    <StatusIcon 
                      size={20} 
                      color={getStatusColor(subscription.status)}
                    />
                    <span style={{ color: getStatusColor(subscription.status) }}>
                      {subscription.status.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="subscription-details">
                  <div className="subscription-meta">
                    <div className="meta-item">
                      <span className="meta-label">Plan Type:</span>
                      <span className="meta-value">{subscription.plan.type}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-label">Start Date:</span>
                      <span className="meta-value">{formatDate(subscription.startDate)}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-label">End Date:</span>
                      <span className="meta-value">{formatDate(subscription.endDate)}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-label">Amount:</span>
                      <span className="meta-value">₹{subscription.totalAmount}</span>
                    </div>
                  </div>

                  <div className="subscription-timeline">
                    <div className="timeline-item">
                      <span className="timeline-label">Days Remaining:</span>
                      <span className={`timeline-value ${daysRemaining < 7 ? 'urgent' : ''}`}>
                        {daysRemaining > 0 ? `${daysRemaining} days` : 'Expired'}
                      </span>
                    </div>
                    <div className="timeline-item">
                      <span className="timeline-label">Next Delivery:</span>
                      <span className="timeline-value">
                        {subscription.nextDeliveryDate ? formatDate(subscription.nextDeliveryDate) : 'N/A'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="subscription-actions">
                  <button
                    className="action-btn view-btn"
                    onClick={() => {
                      setSelectedSubscription(subscription);
                      setShowModal(true);
                    }}
                  >
                    <Eye size={16} />
                    View Details
                  </button>

                  <div className="status-actions">
                    {subscription.status === 'active' && (
                      <button
                        className="action-btn pause-btn"
                        onClick={() => handleStatusUpdate(subscription._id, 'paused')}
                      >
                        <Pause size={16} />
                        Pause
                      </button>
                    )}
                    
                    {subscription.status === 'paused' && (
                      <button
                        className="action-btn resume-btn"
                        onClick={() => handleStatusUpdate(subscription._id, 'active')}
                      >
                        <Play size={16} />
                        Resume
                      </button>
                    )}
                    
                    {subscription.status === 'active' && (
                      <button
                        className="action-btn cancel-btn"
                        onClick={() => handleStatusUpdate(subscription._id, 'cancelled')}
                      >
                        <X size={16} />
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="no-subscriptions">
            <div className="no-subscriptions-icon">👥</div>
            <h3>No subscriptions found</h3>
            <p>Customer subscriptions will appear here</p>
          </div>
        )}
      </div>

      {/* Subscription Details Modal */}
      {showModal && selectedSubscription && (
        <SubscriptionDetailsModal
          subscription={selectedSubscription}
          onClose={() => {
            setShowModal(false);
            setSelectedSubscription(null);
          }}
          onStatusUpdate={handleStatusUpdate}
        />
      )}
    </div>
  );
};

// Subscription Details Modal Component
const SubscriptionDetailsModal = ({ subscription, onClose, onStatusUpdate }) => {
  const [newStatus, setNewStatus] = useState(subscription.status);

  const handleStatusUpdate = () => {
    onStatusUpdate(subscription._id, newStatus);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="subscription-modal">
        <div className="modal-header">
          <h3>Subscription Details - {subscription.customer.name}</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          <div className="subscription-detail-section">
            <h4>Customer Information</h4>
            <div className="customer-info">
              <p><strong>Name:</strong> {subscription.customer.name}</p>
              <p><strong>Email:</strong> {subscription.customer.email}</p>
              <p><strong>Phone:</strong> {subscription.customer.phone}</p>
            </div>
          </div>

          <div className="subscription-detail-section">
            <h4>Subscription Plan</h4>
            <div className="plan-info">
              <div className="plan-details">
                <h5>{subscription.plan.name}</h5>
                <p><strong>Type:</strong> {subscription.plan.type}</p>
                <p><strong>Price:</strong> ₹{subscription.plan.price || subscription.totalAmount}</p>
              </div>
            </div>
          </div>

          <div className="subscription-detail-section">
            <h4>Subscription Management</h4>
            <div className="subscription-management">
              <div className="status-update">
                <label>Update Status:</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                >
                  <option value="active">Active</option>
                  <option value="paused">Paused</option>
                  <option value="cancelled">Cancelled</option>
                  <option value="expired">Expired</option>
                  <option value="completed">Completed</option>
                </select>
                <button onClick={handleStatusUpdate} className="update-btn">
                  Update Status
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="cancel-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default Subscriptions;
