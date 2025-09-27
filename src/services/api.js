import axios from 'axios';
import { useAuth } from '@clerk/clerk-react';
import { config } from '../config';

// Create axios instance
const api = axios.create({
  baseURL: config.API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add Clerk token
api.interceptors.request.use(
  async (config) => {
    try {
      // Get the token from Clerk
      const token = await window.Clerk?.session?.getToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('Error getting Clerk token:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API endpoints
export const authAPI = {
  getProfile: () => api.post('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
  deleteProfile: () => api.delete('/auth/profile'),
};

export const menusAPI = {
  getMenus: (params) => api.get('/menus', { params }),
  createMenu: (data) => api.post('/menus', data),
  updateMenu: (id, data) => api.put(`/menus/${id}`, data),
  deleteMenu: (id) => api.delete(`/menus/${id}`),
  publishMenu: (id) => api.patch(`/menus/${id}/publish`),
};

export const ordersAPI = {
  getOrders: (params) => api.get('/orders', { params }),
  getOrder: (id) => api.get(`/orders/${id}`),
  updateOrderStatus: (id, status) => api.patch(`/orders/${id}/status`, { status }),
  assignDelivery: (id, staffId) => api.patch(`/orders/${id}/assign-delivery`, { staffId }),
};

export const subscriptionsAPI = {
  getSubscriptions: (params) => api.get('/subscriptions', { params }),
  createSubscription: (data) => api.post('/subscriptions', data),
  updateSubscription: (id, data) => api.put(`/subscriptions/${id}`, data),
  updateSubscriptionStatus: (id, status) => api.patch(`/subscriptions/${id}/status`, { status }),
};

export const staffAPI = {
  getStaff: (params) => api.get('/staff', { params }),
  createStaff: (data) => api.post('/staff', data),
  updateStaff: (id, data) => api.put(`/staff/${id}`, data),
  updateStaffStatus: (id, status) => api.patch(`/staff/${id}/status`, { status }),
  deleteStaff: (id) => api.delete(`/staff/${id}`),
};

export const dashboardAPI = {
  getOverview: () => api.get('/dashboard/overview'),
  getRecentOrders: () => api.get('/dashboard/recent-orders'),
  getRevenueChart: (period) => api.get('/dashboard/revenue-chart', { params: { period } }),
  getTopDishes: () => api.get('/dashboard/top-dishes'),
};

export default api;