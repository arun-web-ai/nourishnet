# NurishNet - Vendor Operations Dashboard

A comprehensive full-stack B2B web application for tiffin providers built with React (frontend) and Node.js/Express (backend) with MongoDB as the database.

## Features

### 🔐 Authentication
- Secure vendor login/signup system
- JWT-based session handling
- Protected routes and middleware

### 📊 Dashboard Overview
- Business metrics and analytics
- Revenue tracking and order statistics
- Recent orders and top-selling dishes
- Real-time data visualization

### 🍽️ Menu Management
- Create, edit, and delete daily/weekly menus
- Dynamic menu items with pricing and categories
- Publish/unpublish functionality
- Availability scheduling

### 📦 Orders Management
- Live order tracking and status updates
- Order filtering and search
- Delivery staff assignment
- Order analytics and reporting

### 👥 Subscriptions
- Manage customer subscriptions
- Plan management and billing
- Subscription status tracking
- Customer information management

### 🚚 Delivery Staff
- Staff management and assignment
- Performance tracking
- Route optimization
- Real-time location tracking

### 📈 Analytics & Reporting
- Sales analytics and trends
- Revenue charts and graphs
- Performance metrics
- Business insights

## Tech Stack

### Frontend
- **React 18** - UI framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Lucide React** - Icons
- **Recharts** - Data visualization
- **CSS3** - Styling with modern features

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

## Project Structure

```
NurishNet/
├── src/
│   ├── components/          # React components
│   │   ├── DashboardLayout.jsx
│   │   ├── DashboardOverview.jsx
│   │   └── MenuManager.jsx
│   ├── contexts/            # React contexts
│   │   └── AuthContext.jsx
│   ├── services/            # API services
│   │   └── api.js
│   ├── login.jsx           # Login component
│   ├── App.jsx             # Main app component
│   └── main.jsx            # Entry point
└── public/                 # Static assets

vendor-dashboard-backend/
├── models/                 # Database models
│   ├── Vendor.js
│   ├── Menu.js
│   ├── Order.js
│   ├── Subscription.js
│   └── DeliveryStaff.js
├── routes/                 # API routes
│   ├── auth.js
│   ├── menus.js
│   ├── orders.js
│   ├── subscriptions.js
│   ├── staff.js
│   └── dashboard.js
├── middleware/             # Custom middleware
│   └── auth.js
└── server.js              # Server entry point
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Bit-N-Build-2025
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd NurishNet
   npm install
   ```

3. **Install Backend Dependencies**
   ```bash
   cd ../vendor-dashboard-backend
   npm install
   ```

4. **Environment Setup**
   
   **Frontend Environment:**
   - Copy `env.example` to `.env` in the NurishNet directory
   - Add your Clerk publishable key:
   ```env
   VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_actual_key_here
   VITE_API_URL=http://localhost:5000/api
   ```
   
   **Backend Environment:**
   - Update `vendor-dashboard-backend/config.env`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://ManglamX:Manglam@529@nourishnet.bjjeltx.mongodb.net/
   JWT_SECRET=your-super-secret-jwt-key
   NODE_ENV=development
   CLERK_SECRET_KEY=sk_test_your_actual_secret_key_here
   CLERK_PUBLISHABLE_KEY=pk_test_your_actual_publishable_key_here
   ```

5. **Get Clerk Keys**
   - Sign up at [https://clerk.com](https://clerk.com)
   - Create a new React application
   - Copy your publishable and secret keys
   - Add them to your environment files

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd vendor-dashboard-backend
   npm run dev
   ```
   Server will run on http://localhost:5000

2. **Start the Frontend Development Server**
   ```bash
   cd NurishNet
   npm run dev
   ```
   Application will run on http://localhost:5173

3. **Access the Application**
   - Open your browser and navigate to http://localhost:5173
   - Register a new vendor account or login with existing credentials

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new vendor
- `POST /api/auth/login` - Vendor login
- `GET /api/auth/me` - Get current vendor profile
- `PUT /api/auth/profile` - Update vendor profile

### Menus
- `GET /api/menus` - Get all menus
- `POST /api/menus` - Create new menu
- `PUT /api/menus/:id` - Update menu
- `DELETE /api/menus/:id` - Delete menu
- `PATCH /api/menus/:id/publish` - Publish/unpublish menu

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get single order
- `PATCH /api/orders/:id/status` - Update order status
- `PATCH /api/orders/:id/assign-delivery` - Assign delivery staff

### Subscriptions
- `GET /api/subscriptions` - Get all subscriptions
- `POST /api/subscriptions` - Create subscription
- `PUT /api/subscriptions/:id` - Update subscription
- `PATCH /api/subscriptions/:id/status` - Update subscription status

### Delivery Staff
- `GET /api/staff` - Get all staff
- `POST /api/staff` - Add new staff
- `PUT /api/staff/:id` - Update staff
- `PATCH /api/staff/:id/status` - Update staff status

### Dashboard
- `GET /api/dashboard/overview` - Get dashboard overview
- `GET /api/dashboard/recent-orders` - Get recent orders
- `GET /api/dashboard/revenue-chart` - Get revenue data
- `GET /api/dashboard/top-dishes` - Get top selling dishes

## Features in Detail

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimized
- Touch-friendly interface
- Adaptive layouts

### Real-time Updates
- Live order tracking
- Status updates
- Performance metrics
- Business analytics

### Security
- JWT-based authentication
- Password hashing with bcrypt
- Input validation and sanitization
- Protected API endpoints

### Performance
- Optimized database queries
- Efficient state management
- Lazy loading components
- Caching strategies

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team or create an issue in the repository.

---

**Built with ❤️ for tiffin providers and food delivery businesses**