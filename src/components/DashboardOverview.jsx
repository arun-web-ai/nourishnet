import React, { useState, useEffect } from 'react';
import { 
  ShoppingCart, 
  Users, 
  Menu as MenuIcon, 
  Truck, 
  TrendingUp,
  DollarSign,
  Clock,
  CheckCircle,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Calendar,
  Star,
  Activity,
  RefreshCw,
  Bell,
  Plus
} from 'lucide-react';
import { useUser } from '@clerk/clerk-react';
import { dashboardAPI } from '../services/api';
import './DashboardOverview.css';

const DashboardOverview = () => {
  const { user } = useUser();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [data, setData] = useState({
    orders: { total: 0, revenue: 0, averageValue: 0, growth: 0 },
    subscriptions: { total: 0, active: 0, revenue: 0, growth: 0 },
    menus: { total: 0, published: 0, totalItems: 0, growth: 0 },
    staff: { total: 0, active: 0, available: 0, growth: 0 }
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [topDishes, setTopDishes] = useState([]);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchDashboardData();
    // Set up auto-refresh every 30 seconds
    const interval = setInterval(fetchDashboardData, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardData = async () => {
    try {
      if (!loading) setRefreshing(true);
      
      // Simulate API calls with mock data for demo
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setData({
        orders: { 
          total: 156, 
          revenue: 45600, 
          averageValue: 292,
          growth: 12.5,
          previousTotal: 139,
          previousRevenue: 40500
        },
        subscriptions: { 
          total: 45, 
          active: 38, 
          revenue: 22800,
          growth: 8.3,
          previousActive: 35
        },
        menus: { 
          total: 12, 
          published: 8, 
          totalItems: 48,
          growth: 5.2,
          previousPublished: 7
        },
        staff: { 
          total: 6, 
          active: 5, 
          available: 3,
          growth: 2.1,
          previousActive: 4
        }
      });

      setRecentOrders([
        { id: 'ORD-001', customer: 'Rajesh Kumar', items: 3, amount: 450, status: 'preparing', time: '10:30 AM' },
        { id: 'ORD-002', customer: 'Priya Sharma', items: 2, amount: 320, status: 'confirmed', time: '10:45 AM' },
        { id: 'ORD-003', customer: 'Amit Singh', items: 4, amount: 580, status: 'out_for_delivery', time: '11:00 AM' },
        { id: 'ORD-004', customer: 'Neha Patel', items: 1, amount: 150, status: 'delivered', time: '11:15 AM' },
        { id: 'ORD-005', customer: 'Vikram Gupta', items: 2, amount: 290, status: 'pending', time: '11:30 AM' }
      ]);

      setTopDishes([
        { name: 'Dal Rice', orders: 45, revenue: 2250, rating: 4.8 },
        { name: 'Chicken Curry', orders: 38, revenue: 3040, rating: 4.7 },
        { name: 'Vegetable Biryani', orders: 32, revenue: 2560, rating: 4.9 },
        { name: 'Paneer Butter Masala', orders: 28, revenue: 2240, rating: 4.6 }
      ]);

      setNotifications([
        { id: 1, type: 'order', message: 'New order from Rajesh Kumar', time: '2 min ago', unread: true },
        { id: 2, type: 'subscription', message: 'Subscription renewed by Priya Sharma', time: '15 min ago', unread: true },
        { id: 3, type: 'delivery', message: 'Order ORD-001 delivered successfully', time: '30 min ago', unread: false }
      ]);

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const getCurrentGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: '#f59e0b',
      confirmed: '#3b82f6',
      preparing: '#8b5cf6',
      ready: '#06b6d4',
      out_for_delivery: '#f59e0b',
      delivered: '#10b981',
      cancelled: '#ef4444'
    };
    return colors[status] || '#6b7280';
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: Clock,
      confirmed: CheckCircle,
      preparing: Clock,
      ready: CheckCircle,
      out_for_delivery: Truck,
      delivered: CheckCircle,
      cancelled: Clock
    };
    return icons[status] || Clock;
  };

  if (loading) {
    return (
      <div className="dashboard-overview">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-overview enhanced">
      {/* Enhanced Header */}
      <div className="dashboard-header">
        <div className="header-main">
          <div className="welcome-section">
            <h1 className="dashboard-title">
              {getCurrentGreeting()}, {user?.firstName || 'Vendor'}! 👋
            </h1>
            <p className="dashboard-subtitle">
              Here's your business performance overview
            </p>
          </div>
          
          <div className="header-info">
            <div className="date-badge">
              <Calendar size={16} />
              <span>{new Date().toLocaleDateString('en-IN', { 
                weekday: 'long',
                month: 'short',
                day: 'numeric'
              })}</span>
            </div>
            <div className="live-indicator">
              <Activity size={16} />
              <span>Live</span>
            </div>
          </div>
        </div>
        
        <div className="header-actions">
          <button 
            className={`action-btn refresh ${refreshing ? 'loading' : ''}`} 
            onClick={fetchDashboardData}
            disabled={refreshing}
          >
            <RefreshCw size={16} className={refreshing ? 'spin' : ''} />
            {refreshing ? 'Refreshing...' : 'Refresh'}
          </button>
          
          <button className="action-btn notifications">
            <Bell size={16} />
            <span className="notification-badge">3</span>
          </button>
          
          <button className="action-btn primary">
            <Plus size={16} />
            Quick Add
          </button>
        </div>
      </div>

      {/* Enhanced Stats Grid */}
      <div className="enhanced-stats-grid">
        <div className="stat-card enhanced revenue">
          <div className="stat-header">
            <div className="stat-icon">
              <DollarSign size={24} />
            </div>
            <div className="stat-trend positive">
              <ArrowUpRight size={16} />
              <span>+{data.orders.growth}%</span>
            </div>
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{formatCurrency(data.orders.revenue)}</h3>
            <p className="stat-label">Total Revenue</p>
            <div className="stat-comparison">
              <span className="comparison-text">
                +{formatCurrency(data.orders.revenue - data.orders.previousRevenue)} from last month
              </span>
            </div>
          </div>
          <div className="stat-chart">
            <div className="mini-chart">
              {[...Array(7)].map((_, i) => (
                <div 
                  key={i} 
                  className="chart-bar" 
                  style={{height: `${Math.random() * 100}%`}}
                ></div>
              ))}
            </div>
          </div>
        </div>

        <div className="stat-card enhanced orders">
          <div className="stat-header">
            <div className="stat-icon">
              <ShoppingCart size={24} />
            </div>
            <div className="stat-trend positive">
              <ArrowUpRight size={16} />
              <span>+{data.orders.growth}%</span>
            </div>
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{data.orders.total}</h3>
            <p className="stat-label">Total Orders</p>
            <div className="stat-comparison">
              <span className="comparison-text">
                +{data.orders.total - data.orders.previousTotal} from last month
              </span>
            </div>
          </div>
          <div className="stat-progress">
            <div className="progress-bar">
              <div className="progress-fill" style={{width: '75%'}}></div>
            </div>
            <span className="progress-text">75% of monthly goal</span>
          </div>
        </div>

        <div className="stat-card enhanced subscriptions">
          <div className="stat-header">
            <div className="stat-icon">
              <Users size={24} />
            </div>
            <div className="stat-trend positive">
              <ArrowUpRight size={16} />
              <span>+{data.subscriptions.growth}%</span>
            </div>
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{data.subscriptions.active}</h3>
            <p className="stat-label">Active Subscriptions</p>
            <div className="stat-comparison">
              <span className="comparison-text">
                +{data.subscriptions.active - data.subscriptions.previousActive} new subscribers
              </span>
            </div>
          </div>
          <div className="subscription-breakdown">
            <div className="breakdown-item">
              <span className="breakdown-label">Weekly</span>
              <span className="breakdown-value">24</span>
            </div>
            <div className="breakdown-item">
              <span className="breakdown-label">Monthly</span>
              <span className="breakdown-value">14</span>
            </div>
          </div>
        </div>

        <div className="stat-card enhanced staff">
          <div className="stat-header">
            <div className="stat-icon">
              <Truck size={24} />
            </div>
            <div className="stat-trend positive">
              <ArrowUpRight size={16} />
              <span>+{data.staff.growth}%</span>
            </div>
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{data.staff.active}</h3>
            <p className="stat-label">Active Staff</p>
            <div className="stat-comparison">
              <span className="comparison-text">
                {data.staff.available} available now
              </span>
            </div>
          </div>
          <div className="staff-status">
            <div className="status-indicator online"></div>
            <span className="status-text">{data.staff.available} online</span>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="dashboard-content-grid">
        {/* Recent Orders */}
        <div className="content-card recent-orders">
          <div className="card-header">
            <h3 className="card-title">Recent Orders</h3>
            <button className="view-all-btn">
              <Eye size={16} />
              View All
            </button>
          </div>
          <div className="orders-list">
            {recentOrders.map((order, index) => {
              const StatusIcon = getStatusIcon(order.status);
              return (
                <div key={order.id} className="order-item">
                  <div className="order-info">
                    <div className="order-id">{order.id}</div>
                    <div className="order-customer">{order.customer}</div>
                    <div className="order-meta">
                      {order.items} items • {order.time}
                    </div>
                  </div>
                  <div className="order-status">
                    <div 
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(order.status) }}
                    >
                      <StatusIcon size={12} />
                      <span>{order.status.replace('_', ' ')}</span>
                    </div>
                  </div>
                  <div className="order-amount">
                    {formatCurrency(order.amount)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Dishes */}
        <div className="content-card top-dishes">
          <div className="card-header">
            <h3 className="card-title">Top Performing Dishes</h3>
            <button className="view-all-btn">
              <Eye size={16} />
              View All
            </button>
          </div>
          <div className="dishes-list">
            {topDishes.map((dish, index) => (
              <div key={dish.name} className="dish-item">
                <div className="dish-rank">#{index + 1}</div>
                <div className="dish-info">
                  <div className="dish-name">{dish.name}</div>
                  <div className="dish-stats">
                    <span className="dish-orders">{dish.orders} orders</span>
                    <div className="dish-rating">
                      <Star size={12} fill="currentColor" />
                      <span>{dish.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="dish-revenue">
                  {formatCurrency(dish.revenue)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="content-card quick-actions">
          <div className="card-header">
            <h3 className="card-title">Quick Actions</h3>
          </div>
          <div className="actions-grid">
            <button className="action-card">
              <MenuIcon size={24} />
              <span>Add Menu</span>
            </button>
            <button className="action-card">
              <Users size={24} />
              <span>New Subscription</span>
            </button>
            <button className="action-card">
              <Truck size={24} />
              <span>Assign Delivery</span>
            </button>
            <button className="action-card">
              <TrendingUp size={24} />
              <span>View Analytics</span>
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div className="content-card notifications">
          <div className="card-header">
            <h3 className="card-title">Recent Notifications</h3>
            <button className="mark-read-btn">Mark all read</button>
          </div>
          <div className="notifications-list">
            {notifications.map((notification) => (
              <div 
                key={notification.id} 
                className={`notification-item ${notification.unread ? 'unread' : ''}`}
              >
                <div className="notification-content">
                  <div className="notification-message">{notification.message}</div>
                  <div className="notification-time">{notification.time}</div>
                </div>
                {notification.unread && <div className="unread-indicator"></div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
