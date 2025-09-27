import React, { useState, useEffect } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ShoppingCart, 
  Users, 
  Calendar,
  Filter,
  Download
} from 'lucide-react';
import { dashboardAPI } from '../services/api';
import './BusinessMetrics.css';

const BusinessMetrics = () => {
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('week');
  const [metrics, setMetrics] = useState({
    revenue: { current: 0, previous: 0, change: 0 },
    orders: { current: 0, previous: 0, change: 0 },
    customers: { current: 0, previous: 0, change: 0 },
    averageOrderValue: { current: 0, previous: 0, change: 0 }
  });
  const [revenueData, setRevenueData] = useState([]);
  const [ordersData, setOrdersData] = useState([]);
  const [topDishes, setTopDishes] = useState([]);
  const [customerData, setCustomerData] = useState([]);

  useEffect(() => {
    fetchMetrics();
  }, [timeRange]);

  const fetchMetrics = async () => {
    try {
      setLoading(true);
      
      // Fetch all metrics data
      const [overviewRes, revenueRes, ordersRes, dishesRes] = await Promise.all([
        dashboardAPI.getOverview(),
        dashboardAPI.getRevenueChart(timeRange),
        dashboardAPI.getRecentOrders(),
        dashboardAPI.getTopDishes()
      ]);

      // Set overview metrics
      setMetrics({
        revenue: {
          current: overviewRes.data.revenue || 0,
          previous: overviewRes.data.previousRevenue || 0,
          change: calculateChange(overviewRes.data.revenue, overviewRes.data.previousRevenue)
        },
        orders: {
          current: overviewRes.data.orders || 0,
          previous: overviewRes.data.previousOrders || 0,
          change: calculateChange(overviewRes.data.orders, overviewRes.data.previousOrders)
        },
        customers: {
          current: overviewRes.data.customers || 0,
          previous: overviewRes.data.previousCustomers || 0,
          change: calculateChange(overviewRes.data.customers, overviewRes.data.previousCustomers)
        },
        averageOrderValue: {
          current: overviewRes.data.averageOrderValue || 0,
          previous: overviewRes.data.previousAverageOrderValue || 0,
          change: calculateChange(overviewRes.data.averageOrderValue, overviewRes.data.previousAverageOrderValue)
        }
      });

      // Set chart data
      setRevenueData(revenueRes.data || generateMockRevenueData());
      setOrdersData(ordersRes.data || generateMockOrdersData());
      setTopDishes(dishesRes.data || generateMockTopDishes());
      setCustomerData(generateMockCustomerData());

    } catch (error) {
      console.error('Error fetching metrics:', error);
      // Set mock data for demo
      setMetrics({
        revenue: { current: 45600, previous: 42000, change: 8.6 },
        orders: { current: 156, previous: 142, change: 9.9 },
        customers: { current: 45, previous: 38, change: 18.4 },
        averageOrderValue: { current: 292, previous: 296, change: -1.4 }
      });
      setRevenueData(generateMockRevenueData());
      setOrdersData(generateMockOrdersData());
      setTopDishes(generateMockTopDishes());
      setCustomerData(generateMockCustomerData());
    } finally {
      setLoading(false);
    }
  };

  const calculateChange = (current, previous) => {
    if (!previous || previous === 0) return 0;
    return ((current - previous) / previous) * 100;
  };

  const generateMockRevenueData = () => {
    const data = [];
    const days = timeRange === 'week' ? 7 : timeRange === 'month' ? 30 : 365;
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      data.push({
        date: date.toISOString().split('T')[0],
        revenue: Math.floor(Math.random() * 5000) + 2000,
        orders: Math.floor(Math.random() * 20) + 5
      });
    }
    return data;
  };

  const generateMockOrdersData = () => {
    return [
      { status: 'Delivered', count: 108, percentage: 69.2 },
      { status: 'Pending', count: 12, percentage: 7.7 },
      { status: 'In Progress', count: 23, percentage: 14.7 },
      { status: 'Cancelled', count: 13, percentage: 8.3 }
    ];
  };

  const generateMockTopDishes = () => {
    return [
      { name: 'Dal Rice', orders: 45, revenue: 2250, color: '#8884d8' },
      { name: 'Chicken Curry', orders: 38, revenue: 3040, color: '#82ca9d' },
      { name: 'Vegetable Biryani', orders: 32, revenue: 2560, color: '#ffc658' },
      { name: 'Paneer Butter Masala', orders: 28, revenue: 2240, color: '#ff7300' },
      { name: 'Fish Curry', orders: 25, revenue: 2000, color: '#00ff00' }
    ];
  };

  const generateMockCustomerData = () => {
    return [
      { name: 'New Customers', value: 12, color: '#8884d8' },
      { name: 'Returning Customers', value: 33, color: '#82ca9d' }
    ];
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat('en-IN').format(num);
  };

  if (loading) {
    return (
      <div className="metrics-loading">
        <div className="loading-spinner"></div>
        <p>Loading business metrics...</p>
      </div>
    );
  }

  return (
    <div className="business-metrics">
      {/* Header */}
      <div className="metrics-header">
        <div className="header-left">
          <h2>Business Analytics</h2>
          <p>Comprehensive insights into your business performance</p>
        </div>
        <div className="header-actions">
          <div className="time-range-selector">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="time-select"
            >
              <option value="week">Last 7 Days</option>
              <option value="month">Last 30 Days</option>
              <option value="year">Last Year</option>
            </select>
          </div>
          <button className="export-btn">
            <Download size={16} />
            Export Report
          </button>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="metrics-cards">
        <div className="metric-card">
          <div className="metric-icon revenue">
            <DollarSign size={24} />
          </div>
          <div className="metric-content">
            <h3>{formatCurrency(metrics.revenue.current)}</h3>
            <p>Total Revenue</p>
            <div className={`metric-change ${metrics.revenue.change >= 0 ? 'positive' : 'negative'}`}>
              {metrics.revenue.change >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              {Math.abs(metrics.revenue.change).toFixed(1)}%
            </div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon orders">
            <ShoppingCart size={24} />
          </div>
          <div className="metric-content">
            <h3>{formatNumber(metrics.orders.current)}</h3>
            <p>Total Orders</p>
            <div className={`metric-change ${metrics.orders.change >= 0 ? 'positive' : 'negative'}`}>
              {metrics.orders.change >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              {Math.abs(metrics.orders.change).toFixed(1)}%
            </div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon customers">
            <Users size={24} />
          </div>
          <div className="metric-content">
            <h3>{formatNumber(metrics.customers.current)}</h3>
            <p>Active Customers</p>
            <div className={`metric-change ${metrics.customers.change >= 0 ? 'positive' : 'negative'}`}>
              {metrics.customers.change >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              {Math.abs(metrics.customers.change).toFixed(1)}%
            </div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon aov">
            <TrendingUp size={24} />
          </div>
          <div className="metric-content">
            <h3>{formatCurrency(metrics.averageOrderValue.current)}</h3>
            <p>Avg Order Value</p>
            <div className={`metric-change ${metrics.averageOrderValue.change >= 0 ? 'positive' : 'negative'}`}>
              {metrics.averageOrderValue.change >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              {Math.abs(metrics.averageOrderValue.change).toFixed(1)}%
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        {/* Revenue Trend Chart */}
        <div className="chart-container">
          <div className="chart-header">
            <h3>Revenue Trend</h3>
            <p>Daily revenue over time</p>
          </div>
          <div className="chart-content">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={(value) => new Date(value).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                />
                <YAxis tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`} />
                <Tooltip 
                  formatter={(value) => [formatCurrency(value), 'Revenue']}
                  labelFormatter={(value) => new Date(value).toLocaleDateString('en-IN')}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#3b82f6" 
                  fill="#3b82f6" 
                  fillOpacity={0.1}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Orders Status Chart */}
        <div className="chart-container">
          <div className="chart-header">
            <h3>Orders Status Distribution</h3>
            <p>Breakdown of orders by status</p>
          </div>
          <div className="chart-content">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={ordersData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${name}: ${percentage}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {ordersData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color || `#${Math.floor(Math.random()*16777215).toString(16)}`} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Dishes Chart */}
        <div className="chart-container">
          <div className="chart-header">
            <h3>Top Selling Dishes</h3>
            <p>Most popular menu items</p>
          </div>
          <div className="chart-content">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topDishes} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={100} />
                <Tooltip formatter={(value) => [value, 'Orders']} />
                <Bar dataKey="orders" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Customer Growth Chart */}
        <div className="chart-container">
          <div className="chart-header">
            <h3>Customer Growth</h3>
            <p>New vs returning customers</p>
          </div>
          <div className="chart-content">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={customerData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {customerData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detailed Tables */}
      <div className="tables-section">
        <div className="table-container">
          <div className="table-header">
            <h3>Top Performing Dishes</h3>
            <p>Revenue and order count by dish</p>
          </div>
          <div className="table-content">
            <table className="metrics-table">
              <thead>
                <tr>
                  <th>Dish Name</th>
                  <th>Orders</th>
                  <th>Revenue</th>
                  <th>Avg Price</th>
                  <th>Performance</th>
                </tr>
              </thead>
              <tbody>
                {topDishes.map((dish, index) => (
                  <tr key={index}>
                    <td className="dish-name">{dish.name}</td>
                    <td>{dish.orders}</td>
                    <td>{formatCurrency(dish.revenue)}</td>
                    <td>{formatCurrency(dish.revenue / dish.orders)}</td>
                    <td>
                      <div className="performance-bar">
                        <div 
                          className="performance-fill" 
                          style={{ width: `${(dish.orders / topDishes[0].orders) * 100}%` }}
                        ></div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessMetrics;
