import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  EyeOff, 
  Search,
  Filter,
  MoreVertical
} from 'lucide-react';
import { menusAPI } from '../services/api';
import './MenuManager.css';

const MenuManager = () => {
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editingMenu, setEditingMenu] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchMenus();
  }, [currentPage, searchTerm, statusFilter]);

  const fetchMenus = async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        limit: 10,
        search: searchTerm || undefined,
        status: statusFilter !== 'all' ? statusFilter : undefined
      };
      
      const response = await menusAPI.getMenus(params);
      setMenus(response.data.menus);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Error fetching menus:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleStatusFilter = (status) => {
    setStatusFilter(status);
    setCurrentPage(1);
  };

  const handlePublishToggle = async (menuId, isPublished) => {
    try {
      await menusAPI.publishMenu(menuId, !isPublished);
      fetchMenus();
    } catch (error) {
      console.error('Error updating menu status:', error);
    }
  };

  const handleDeleteMenu = async (menuId) => {
    if (window.confirm('Are you sure you want to delete this menu?')) {
      try {
        await menusAPI.deleteMenu(menuId);
        fetchMenus();
      } catch (error) {
        console.error('Error deleting menu:', error);
      }
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusBadge = (isPublished) => {
    return (
      <span className={`status-badge ${isPublished ? 'published' : 'draft'}`}>
        {isPublished ? 'Published' : 'Draft'}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="menu-manager-loading">
        <div className="loading-spinner"></div>
        <p>Loading menus...</p>
      </div>
    );
  }

  return (
    <div className="menu-manager">
      {/* Header */}
      <div className="menu-header">
        <div className="header-left">
          <h2>Menu Management</h2>
          <p>Manage your daily and weekly menus</p>
        </div>
        <button 
          className="add-menu-btn"
          onClick={() => setShowModal(true)}
        >
          <Plus size={20} />
          Add Menu
        </button>
      </div>

      {/* Filters */}
      <div className="menu-filters">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search menus..."
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>
        
        <div className="filter-buttons">
          <button
            className={`filter-btn ${statusFilter === 'all' ? 'active' : ''}`}
            onClick={() => handleStatusFilter('all')}
          >
            All
          </button>
          <button
            className={`filter-btn ${statusFilter === 'published' ? 'active' : ''}`}
            onClick={() => handleStatusFilter('published')}
          >
            Published
          </button>
          <button
            className={`filter-btn ${statusFilter === 'draft' ? 'active' : ''}`}
            onClick={() => handleStatusFilter('draft')}
          >
            Draft
          </button>
        </div>
      </div>

      {/* Menu List */}
      <div className="menu-list">
        {menus.length > 0 ? (
          menus.map((menu) => (
            <div key={menu._id} className="menu-card">
              <div className="menu-info">
                <div className="menu-title">
                  <h3>{menu.title}</h3>
                  {getStatusBadge(menu.isPublished)}
                </div>
                <p className="menu-description">{menu.description}</p>
                <div className="menu-meta">
                  <span className="menu-items">
                    {menu.items.length} items
                  </span>
                  <span className="menu-dates">
                    {formatDate(menu.availability.startDate)} - {formatDate(menu.availability.endDate)}
                  </span>
                </div>
              </div>
              
              <div className="menu-actions">
                <button
                  className="action-btn publish-btn"
                  onClick={() => handlePublishToggle(menu._id, menu.isPublished)}
                  title={menu.isPublished ? 'Unpublish' : 'Publish'}
                >
                  {menu.isPublished ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
                
                <button
                  className="action-btn edit-btn"
                  onClick={() => {
                    setEditingMenu(menu);
                    setShowModal(true);
                  }}
                  title="Edit"
                >
                  <Edit size={16} />
                </button>
                
                <button
                  className="action-btn delete-btn"
                  onClick={() => handleDeleteMenu(menu._id)}
                  title="Delete"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-menus">
            <div className="no-menus-icon">🍽️</div>
            <h3>No menus found</h3>
            <p>Create your first menu to get started</p>
            <button 
              className="add-menu-btn"
              onClick={() => setShowModal(true)}
            >
              <Plus size={20} />
              Add Menu
            </button>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn"
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          
          <div className="pagination-info">
            Page {currentPage} of {totalPages}
          </div>
          
          <button
            className="pagination-btn"
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}

      {/* Menu Modal */}
      {showModal && (
        <MenuModal
          menu={editingMenu}
          onClose={() => {
            setShowModal(false);
            setEditingMenu(null);
          }}
          onSave={() => {
            fetchMenus();
            setShowModal(false);
            setEditingMenu(null);
          }}
        />
      )}
    </div>
  );
};

// Menu Modal Component
const MenuModal = ({ menu, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    items: [{ name: '', description: '', price: '', category: 'lunch' }],
    availability: {
      startDate: '',
      endDate: '',
      daysOfWeek: [],
      timeSlots: [{ start: '', end: '' }]
    },
    tags: []
  });

  useEffect(() => {
    if (menu) {
      setFormData({
        title: menu.title || '',
        description: menu.description || '',
        items: menu.items?.length > 0 ? menu.items : [{ name: '', description: '', price: '', category: 'lunch' }],
        availability: {
          startDate: menu.availability?.startDate ? new Date(menu.availability.startDate).toISOString().split('T')[0] : '',
          endDate: menu.availability?.endDate ? new Date(menu.availability.endDate).toISOString().split('T')[0] : '',
          daysOfWeek: menu.availability?.daysOfWeek || [],
          timeSlots: menu.availability?.timeSlots?.length > 0 ? menu.availability.timeSlots : [{ start: '', end: '' }]
        },
        tags: menu.tags || []
      });
    }
  }, [menu]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleItemChange = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const addMenuItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { name: '', description: '', price: '', category: 'lunch' }]
    }));
  };

  const removeMenuItem = (index) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (menu) {
        await menusAPI.updateMenu(menu._id, formData);
      } else {
        await menusAPI.createMenu(formData);
      }
      onSave();
    } catch (error) {
      console.error('Error saving menu:', error);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="menu-modal">
        <div className="modal-header">
          <h3>{menu ? 'Edit Menu' : 'Add New Menu'}</h3>
          <button className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="menu-form">
          <div className="form-group">
            <label>Menu Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              rows={3}
            />
          </div>

          <div className="form-group">
            <label>Availability</label>
            <div className="date-inputs">
              <input
                type="date"
                value={formData.availability.startDate}
                onChange={(e) => handleInputChange('availability', {
                  ...formData.availability,
                  startDate: e.target.value
                })}
                required
              />
              <input
                type="date"
                value={formData.availability.endDate}
                onChange={(e) => handleInputChange('availability', {
                  ...formData.availability,
                  endDate: e.target.value
                })}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Menu Items</label>
            {formData.items.map((item, index) => (
              <div key={index} className="menu-item-form">
                <input
                  type="text"
                  placeholder="Item name"
                  value={item.name}
                  onChange={(e) => handleItemChange(index, 'name', e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Description"
                  value={item.description}
                  onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                />
                <input
                  type="number"
                  placeholder="Price"
                  value={item.price}
                  onChange={(e) => handleItemChange(index, 'price', e.target.value)}
                  required
                />
                <select
                  value={item.category}
                  onChange={(e) => handleItemChange(index, 'category', e.target.value)}
                >
                  <option value="breakfast">Breakfast</option>
                  <option value="lunch">Lunch</option>
                  <option value="dinner">Dinner</option>
                  <option value="snacks">Snacks</option>
                  <option value="beverages">Beverages</option>
                </select>
                <button
                  type="button"
                  className="remove-item-btn"
                  onClick={() => removeMenuItem(index)}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
            <button
              type="button"
              className="add-item-btn"
              onClick={addMenuItem}
            >
              <Plus size={16} />
              Add Item
            </button>
          </div>

          <div className="modal-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="save-btn">
              {menu ? 'Update Menu' : 'Create Menu'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MenuManager;
