import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Plus,
  Edit, 
  Trash2,
  Eye,
  MapPin,
  Phone,
  Mail,
  User,
  Truck,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { staffAPI } from '../services/api';
import './DeliveryStaff.css';

const DeliveryStaff = () => {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchStaff();
  }, [currentPage, searchTerm, statusFilter]);

  const fetchStaff = async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        limit: 10,
        search: searchTerm || undefined,
        status: statusFilter !== 'all' ? statusFilter : undefined
      };
      
      const response = await staffAPI.getStaff(params);
      setStaff(response.data.staff);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Error fetching staff:', error);
      // Set mock data for demo
      setStaff([
        {
          _id: '1',
          personalInfo: {
            name: 'Rajesh Kumar',
            email: 'rajesh@example.com',
            phone: '9876543210'
          },
          vehicle: {
            type: 'motorcycle',
            number: 'MH01AB1234'
          },
          employment: {
            status: 'active',
            salary: 15000
          },
          performance: {
            totalDeliveries: 45,
            successfulDeliveries: 42,
            averageRating: 4.5
          },
          currentAssignment: {
            status: 'available'
          }
        },
        {
          _id: '2',
          personalInfo: {
            name: 'Priya Sharma',
            email: 'priya@example.com',
            phone: '9876543211'
          },
          vehicle: {
            type: 'bicycle',
            number: 'B001'
          },
          employment: {
            status: 'active',
            salary: 12000
          },
          performance: {
            totalDeliveries: 38,
            successfulDeliveries: 36,
            averageRating: 4.2
          },
          currentAssignment: {
            status: 'on_delivery'
          }
        }
      ]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (staffId, newStatus) => {
    try {
      await staffAPI.updateStaffStatus(staffId, newStatus);
      fetchStaff();
    } catch (error) {
      console.error('Error updating staff status:', error);
    }
  };

  const handleDeleteStaff = async (staffId) => {
    if (window.confirm('Are you sure you want to delete this staff member?')) {
      try {
        await staffAPI.deleteStaff(staffId);
        fetchStaff();
      } catch (error) {
        console.error('Error deleting staff:', error);
      }
    }
  };

  const getStatusIcon = (status) => {
    const icons = {
      available: CheckCircle,
      assigned: Clock,
      on_delivery: Truck,
      offline: AlertCircle
    };
    return icons[status] || AlertCircle;
  };

  const getStatusColor = (status) => {
    const colors = {
      available: '#10b981',
      assigned: '#3b82f6',
      on_delivery: '#f59e0b',
      offline: '#6b7280'
    };
    return colors[status] || '#6b7280';
  };

  const getEmploymentStatusColor = (status) => {
    const colors = {
      active: '#10b981',
      inactive: '#6b7280',
      on_leave: '#f59e0b',
      terminated: '#ef4444'
    };
    return colors[status] || '#6b7280';
  };

  if (loading) {
    return (
      <div className="staff-loading">
        <div className="loading-spinner"></div>
        <p>Loading staff...</p>
      </div>
    );
  }

  return (
    <div className="staff-container">
      {/* Header */}
      <div className="staff-header">
        <div className="header-left">
          <h2>Delivery Staff Management</h2>
          <p>Manage your delivery team and assignments</p>
        </div>
        <button 
          className="add-staff-btn"
          onClick={() => setShowModal(true)}
        >
          <Plus size={20} />
          Add Staff
        </button>
      </div>

      {/* Filters */}
      <div className="staff-filters">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search staff..."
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
            <option value="inactive">Inactive</option>
            <option value="on_leave">On Leave</option>
            <option value="terminated">Terminated</option>
          </select>
        </div>
      </div>

      {/* Staff List */}
      <div className="staff-list">
        {staff.length > 0 ? (
          staff.map((member) => {
            const StatusIcon = getStatusIcon(member.currentAssignment?.status || 'offline');
            
            return (
              <div key={member._id} className="staff-card">
                <div className="staff-header-card">
                  <div className="staff-info">
                    <div className="staff-avatar">
                      <User size={24} />
                    </div>
                    <div className="staff-details">
                      <h3>{member.personalInfo.name}</h3>
                      <p>EMP{member._id}</p>
                      <div className="staff-contacts">
                        <span><Phone size={14} /> {member.personalInfo.phone}</span>
                        <span><Mail size={14} /> {member.personalInfo.email}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="staff-status">
                    <div className="assignment-status">
                      <StatusIcon 
                        size={16} 
                        color={getStatusColor(member.currentAssignment?.status || 'offline')}
                      />
                      <span style={{ color: getStatusColor(member.currentAssignment?.status || 'offline') }}>
                        {member.currentAssignment?.status?.replace('_', ' ').toUpperCase() || 'OFFLINE'}
                      </span>
                    </div>
                    <div 
                      className="employment-status"
                      style={{ color: getEmploymentStatusColor(member.employment.status) }}
                    >
                      {member.employment.status.replace('_', ' ').toUpperCase()}
                    </div>
                  </div>
                </div>

                <div className="staff-details-grid">
                  <div className="detail-item">
                    <span className="detail-label">Vehicle:</span>
                    <span className="detail-value">{member.vehicle.type}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Total Deliveries:</span>
                    <span className="detail-value">{member.performance.totalDeliveries}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Success Rate:</span>
                    <span className="detail-value">
                      {member.performance.totalDeliveries > 0 
                        ? Math.round((member.performance.successfulDeliveries / member.performance.totalDeliveries) * 100)
                        : 0}%
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Rating:</span>
                    <span className="detail-value">
                      {member.performance.averageRating.toFixed(1)}/5
                    </span>
                  </div>
                </div>

                <div className="staff-actions">
                  <button
                    className="action-btn view-btn"
                    onClick={() => {
                      setSelectedStaff(member);
                      setShowModal(true);
                    }}
                  >
                    <Eye size={16} />
                    View Details
                  </button>

                  <button
                    className="action-btn edit-btn"
                    onClick={() => {
                      setSelectedStaff(member);
                      setShowModal(true);
                    }}
                  >
                    <Edit size={16} />
                    Edit
                  </button>

                  <select
                    value={member.employment.status}
                    onChange={(e) => handleStatusUpdate(member._id, e.target.value)}
                    className="status-select"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="on_leave">On Leave</option>
                    <option value="terminated">Terminated</option>
                  </select>

                  <button
                    className="action-btn delete-btn"
                    onClick={() => handleDeleteStaff(member._id)}
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="no-staff">
            <div className="no-staff-icon">🚚</div>
            <h3>No staff members found</h3>
            <p>Add delivery staff to get started</p>
            <button 
              className="add-staff-btn"
              onClick={() => setShowModal(true)}
            >
              <Plus size={20} />
              Add Staff
            </button>
          </div>
        )}
      </div>

      {/* Staff Modal */}
      {showModal && (
        <StaffModal
          staff={selectedStaff}
          onClose={() => {
            setShowModal(false);
            setSelectedStaff(null);
          }}
          onSave={() => {
            fetchStaff();
            setShowModal(false);
            setSelectedStaff(null);
          }}
        />
      )}
    </div>
  );
};

// Staff Modal Component
const StaffModal = ({ staff, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    personalInfo: {
      name: '',
      email: '',
      phone: '',
      address: {
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: ''
      }
    },
    vehicle: {
      type: 'bicycle',
      number: '',
      model: '',
      color: ''
    },
    employment: {
      status: 'active',
      salary: '',
      workingHours: {
        start: '',
        end: ''
      },
      workingDays: []
    }
  });

  useEffect(() => {
    if (staff) {
      setFormData({
        personalInfo: {
          name: staff.personalInfo.name || '',
          email: staff.personalInfo.email || '',
          phone: staff.personalInfo.phone || '',
          address: {
            street: staff.personalInfo.address?.street || '',
            city: staff.personalInfo.address?.city || '',
            state: staff.personalInfo.address?.state || '',
            zipCode: staff.personalInfo.address?.zipCode || '',
            country: staff.personalInfo.address?.country || ''
          }
        },
        vehicle: {
          type: staff.vehicle?.type || 'bicycle',
          number: staff.vehicle?.number || '',
          model: staff.vehicle?.model || '',
          color: staff.vehicle?.color || ''
        },
        employment: {
          status: staff.employment?.status || 'active',
          salary: staff.employment?.salary || '',
          workingHours: {
            start: staff.employment?.workingHours?.start || '',
            end: staff.employment?.workingHours?.end || ''
          },
          workingDays: staff.employment?.workingDays || []
        }
      });
    }
  }, [staff]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNestedInputChange = (parent, field, value) => {
    setFormData(prev => ({
      ...prev,
      [parent]: {
        ...prev[parent],
        [field]: value
      }
    }));
  };

  const handleAddressChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        address: {
          ...prev.personalInfo.address,
          [field]: value
        }
      }
    }));
  };

  const handleWorkingDaysChange = (day) => {
    setFormData(prev => ({
      ...prev,
      employment: {
        ...prev.employment,
        workingDays: prev.employment.workingDays.includes(day)
          ? prev.employment.workingDays.filter(d => d !== day)
          : [...prev.employment.workingDays, day]
      }
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (staff) {
        await staffAPI.updateStaff(staff._id, formData);
      } else {
        await staffAPI.createStaff(formData);
      }
      onSave();
    } catch (error) {
      console.error('Error saving staff:', error);
    }
  };

  const daysOfWeek = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

  return (
    <div className="modal-overlay">
      <div className="staff-modal">
        <div className="modal-header">
          <h3>{staff ? 'Edit Staff Member' : 'Add New Staff Member'}</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="staff-form">
          <div className="form-section">
            <h4>Personal Information</h4>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={formData.personalInfo.name}
                  onChange={(e) => handleNestedInputChange('personalInfo', 'name', e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={formData.personalInfo.email}
                  onChange={(e) => handleNestedInputChange('personalInfo', 'email', e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  value={formData.personalInfo.phone}
                  onChange={(e) => handleNestedInputChange('personalInfo', 'phone', e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h4>Vehicle Information</h4>
            <div className="form-row">
              <div className="form-group">
                <label>Vehicle Type</label>
                <select
                  value={formData.vehicle.type}
                  onChange={(e) => handleNestedInputChange('vehicle', 'type', e.target.value)}
                >
                  <option value="bicycle">Bicycle</option>
                  <option value="motorcycle">Motorcycle</option>
                  <option value="scooter">Scooter</option>
                  <option value="car">Car</option>
                  <option value="walking">Walking</option>
                </select>
              </div>
              <div className="form-group">
                <label>Vehicle Number</label>
                <input
                  type="text"
                  value={formData.vehicle.number}
                  onChange={(e) => handleNestedInputChange('vehicle', 'number', e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h4>Employment Details</h4>
            <div className="form-row">
              <div className="form-group">
                <label>Status</label>
                <select
                  value={formData.employment.status}
                  onChange={(e) => handleNestedInputChange('employment', 'status', e.target.value)}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="on_leave">On Leave</option>
                  <option value="terminated">Terminated</option>
                </select>
              </div>
              <div className="form-group">
                <label>Salary</label>
                <input
                  type="number"
                  value={formData.employment.salary}
                  onChange={(e) => handleNestedInputChange('employment', 'salary', e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="save-btn">
              {staff ? 'Update Staff' : 'Add Staff'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DeliveryStaff;
