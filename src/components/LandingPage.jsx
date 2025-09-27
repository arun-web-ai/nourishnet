import React from 'react';
import { SignInButton, SignUpButton } from '@clerk/clerk-react';
import { 
  ChefHat, 
  TrendingUp, 
  Users, 
  ShoppingCart, 
  Clock, 
  Shield, 
  CheckCircle,
  Star,
  ArrowRight,
  Play
} from 'lucide-react';
import './LandingPage.css';

const LandingPage = () => {
  const features = [
    {
      icon: <TrendingUp className="feature-icon" />,
      title: "Business Analytics",
      description: "Track your revenue, orders, and performance with detailed analytics and insights."
    },
    {
      icon: <ChefHat className="feature-icon" />,
      title: "Menu Management",
      description: "Create, edit, and manage your daily menus with ease. Control availability and pricing."
    },
    {
      icon: <ShoppingCart className="feature-icon" />,
      title: "Order Tracking",
      description: "Monitor orders in real-time from preparation to delivery with status updates."
    },
    {
      icon: <Users className="feature-icon" />,
      title: "Customer Management",
      description: "Manage subscriptions, customer preferences, and build lasting relationships."
    },
    {
      icon: <Clock className="feature-icon" />,
      title: "Delivery Management",
      description: "Coordinate deliveries, assign staff, and optimize routes for efficiency."
    },
    {
      icon: <Shield className="feature-icon" />,
      title: "Secure & Reliable",
      description: "Enterprise-grade security with reliable uptime for your business operations."
    }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      business: "Sharma's Kitchen",
      rating: 5,
      text: "NurishNet transformed how I manage my tiffin business. Orders increased by 40% in just 2 months!"
    },
    {
      name: "Rajesh Kumar",
      business: "Delhi Delights",
      rating: 5,
      text: "The analytics dashboard helps me understand my customers better. Highly recommended!"
    },
    {
      name: "Meera Patel",
      business: "Home Flavors",
      rating: 5,
      text: "Managing subscriptions and deliveries has never been easier. Great platform!"
    }
  ];

  const stats = [
    { value: "500+", label: "Active Vendors" },
    { value: "10K+", label: "Daily Orders" },
    { value: "50K+", label: "Happy Customers" },
    { value: "99.9%", label: "Uptime" }
  ];

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-shapes">
            <div className="hero-shape hero-shape-1"></div>
            <div className="hero-shape hero-shape-2"></div>
            <div className="hero-shape hero-shape-3"></div>
          </div>
        </div>
        
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <span className="badge-text">🚀 #1 Tiffin Management Platform</span>
            </div>
            
            <h1 className="hero-title">
              Grow Your <span className="gradient-text">Tiffin Business</span> with Smart Technology
            </h1>
            
            <p className="hero-description">
              Streamline operations, track orders, manage subscriptions, and grow your food delivery business with our comprehensive vendor dashboard. Join hundreds of successful tiffin providers.
            </p>
            
            <div className="hero-actions">
              <SignUpButton mode="modal" afterSignUpUrl="/dashboard">
                <button className="cta-primary">
                  Start Free Trial
                  <ArrowRight size={20} />
                </button>
              </SignUpButton>
              
              <SignInButton mode="modal" afterSignInUrl="/dashboard">
                <button className="cta-secondary">
                  <Play size={18} />
                  Sign In
                </button>
              </SignInButton>
            </div>
            
            <div className="hero-trust">
              <p className="trust-text">Trusted by 500+ food vendors across India</p>
              <div className="trust-logos">
                <div className="trust-logo">🍛</div>
                <div className="trust-logo">🥘</div>
                <div className="trust-logo">🥗</div>
                <div className="trust-logo">🍜</div>
              </div>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="dashboard-preview">
              <div className="preview-header">
                <div className="preview-dots">
                  <span className="dot dot-red"></span>
                  <span className="dot dot-yellow"></span>
                  <span className="dot dot-green"></span>
                </div>
                <div className="preview-title">NurishNet Dashboard</div>
              </div>
              <div className="preview-content">
                <div className="preview-stats">
                  <div className="stat-card">
                    <div className="stat-icon">📊</div>
                    <div className="stat-info">
                      <div className="stat-value">₹45,600</div>
                      <div className="stat-label">Revenue</div>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">🛒</div>
                    <div className="stat-info">
                      <div className="stat-value">156</div>
                      <div className="stat-label">Orders</div>
                    </div>
                  </div>
                </div>
                <div className="preview-chart">
                  <div className="chart-bars">
                    <div className="chart-bar" style={{height: '60%'}}></div>
                    <div className="chart-bar" style={{height: '80%'}}></div>
                    <div className="chart-bar" style={{height: '45%'}}></div>
                    <div className="chart-bar" style={{height: '90%'}}></div>
                    <div className="chart-bar" style={{height: '70%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className="stat-number">{stat.value}</div>
              <div className="stat-description">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Everything You Need to Manage Your Tiffin Business</h2>
            <p className="section-description">
              Comprehensive tools designed specifically for tiffin service providers to streamline operations and boost growth.
            </p>
          </div>
          
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon-wrapper">
                  {feature.icon}
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">What Our Vendors Say</h2>
            <p className="section-description">
              Join hundreds of successful tiffin providers who trust NurishNet
            </p>
          </div>
          
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-header">
                  <div className="testimonial-avatar">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className="testimonial-info">
                    <div className="testimonial-name">{testimonial.name}</div>
                    <div className="testimonial-business">{testimonial.business}</div>
                  </div>
                  <div className="testimonial-rating">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Transform Your Tiffin Business?</h2>
            <p className="cta-description">
              Join thousands of vendors who have already streamlined their operations with NurishNet
            </p>
            
            <div className="cta-actions">
              <SignUpButton mode="modal" afterSignUpUrl="/dashboard">
                <button className="cta-primary large">
                  Get Started Free
                  <ArrowRight size={20} />
                </button>
              </SignUpButton>
            </div>
            
            <div className="cta-benefits">
              <div className="benefit">
                <CheckCircle size={16} />
                <span>14-day free trial</span>
              </div>
              <div className="benefit">
                <CheckCircle size={16} />
                <span>No credit card required</span>
              </div>
              <div className="benefit">
                <CheckCircle size={16} />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="footer-logo">
                <div className="logo-icon">
                  <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="14" fill="url(#gradient1)" stroke="url(#gradient2)" strokeWidth="2"/>
                    <path d="M8 12h16c1.1 0 2 .9 2 2v8c0 1.1-.9 2-2 2H8c-1.1 0-2-.9-2-2v-8c0-1.1.9-2 2-2z" fill="white"/>
                    <path d="M10 14h12v6H10z" fill="url(#gradient3)"/>
                    <circle cx="16" cy="17" r="1.5" fill="white"/>
                    <path d="M14 20h4" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                    <defs>
                      <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#667eea"/>
                        <stop offset="100%" stopColor="#764ba2"/>
                      </linearGradient>
                      <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8b5cf6"/>
                        <stop offset="100%" stopColor="#7c3aed"/>
                      </linearGradient>
                      <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b"/>
                        <stop offset="100%" stopColor="#d97706"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <span className="logo-text">NurishNet</span>
              </div>
              <p className="footer-description">
                Empowering tiffin providers with smart technology to grow their business and serve customers better.
              </p>
            </div>
            
            <div className="footer-links">
              <div className="footer-section">
                <h4>Product</h4>
                <ul>
                  <li>Features</li>
                  <li>Pricing</li>
                  <li>Dashboard</li>
                  <li>Analytics</li>
                </ul>
              </div>
              
              <div className="footer-section">
                <h4>Support</h4>
                <ul>
                  <li>Help Center</li>
                  <li>Documentation</li>
                  <li>Contact Us</li>
                  <li>Status</li>
                </ul>
              </div>
              
              <div className="footer-section">
                <h4>Company</h4>
                <ul>
                  <li>About</li>
                  <li>Blog</li>
                  <li>Careers</li>
                  <li>Privacy</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2024 NurishNet. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
