# Tractor Spare Parts E-Commerce Website

A full-stack e-commerce platform for buying and selling tractor spare parts online with a complete admin panel for inventory management.

## 🚀 Features

### Customer Features
- **Home Page** - Hero section with featured products and categories
- **Product Listing** - Grid/list view with advanced filtering and sorting
- **Product Details** - Comprehensive product information with image gallery
- **Shopping Cart** - Add/remove items with quantity adjustment
- **Search** - Full-text search with autocomplete suggestions
- **Contact Form** - Direct communication with support team
- **Responsive Design** - Mobile-first design for all devices

### Admin Features
- **Admin Dashboard** - Overview of inventory and recent inquiries
- **Product Management** - Create, edit, delete products with bulk operations
- **Category Management** - Organize products by categories
- **Inventory Management** - Track stock levels with low-stock alerts
- **Inquiry Management** - Respond to customer inquiries

## 📁 Project Structure

```
tractor-spare-parts/
├── frontend/                    # React.js frontend application
│   ├── public/
│   ├── src/
│   │   ├── components/         # Reusable React components
│   │   ├── pages/              # Page components
│   │   ├── context/            # React Context for state management
│   │   ├── hooks/              # Custom React hooks
│   │   ├── services/           # API service functions
│   │   ├── types/              # TypeScript type definitions
│   │   ├── styles/             # Global styles
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   └── vite.config.ts
├── backend/                     # Express.js backend API
│   ├── src/
│   │   ├── models/             # Database schemas
│   │   ├── routes/             # API routes
│   │   ├── controllers/        # Route handlers
│   │   ├── middleware/         # Express middleware
│   │   ├── config/             # Configuration files
│   │   ├── utils/              # Utility functions
│   │   └── server.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
├── .github/
│   └── copilot-instructions.md
├── .vscode/
│   └── settings.json
└── README.md
```

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Routing**: React Router v6

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Zod or Joi
- **File Upload**: Multer
- **Password Hashing**: bcryptjs

### Database
- **Primary**: MongoDB Atlas (Cloud)
- **Alternative**: Local MongoDB

## 📋 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- MongoDB (local or MongoDB Atlas account)

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will start at `http://localhost:5173`

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run dev
```

The backend will start at `http://localhost:5000`

## 🔑 Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/tractor-spare-parts
JWT_SECRET=your_jwt_secret_key
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env.local)
```
VITE_API_BASE_URL=http://localhost:5000/api
```

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Main Endpoints

#### Products
- `GET /products` - Get all products (with pagination, filtering)
- `GET /products/:id` - Get product details
- `GET /products/search?q=query` - Search products
- `POST /products` - Create product (Admin)
- `PUT /products/:id` - Update product (Admin)
- `DELETE /products/:id` - Delete product (Admin)

#### Categories
- `GET /categories` - Get all categories
- `GET /categories/:id/products` - Get products by category
- `POST /categories` - Create category (Admin)
- `PUT /categories/:id` - Update category (Admin)
- `DELETE /categories/:id` - Delete category (Admin)

#### Contact/Inquiries
- `POST /inquiries` - Submit inquiry
- `GET /inquiries` - Get all inquiries (Admin)
- `PUT /inquiries/:id` - Update inquiry status (Admin)

#### Authentication
- `POST /auth/login` - Admin login
- `POST /auth/logout` - Admin logout
- `GET /auth/verify` - Verify JWT token

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)
```bash
npm run build
# Deploy the dist folder
```

### Backend Deployment (Heroku/Railway/DigitalOcean)
```bash
npm run build
# Set environment variables on hosting platform
```

## 🔒 Security

- ✅ Password hashing with bcryptjs
- ✅ JWT authentication for admin
- ✅ Input validation and sanitization
- ✅ CORS protection
- ✅ Rate limiting
- ✅ SQL injection prevention
- ✅ XSS protection
- ✅ HTTPS in production

## 📊 Development Phases

### Phase 1: MVP (Current)
- [x] Project structure setup
- [ ] Frontend pages (Home, Products, Details, Cart)
- [ ] Backend API endpoints
- [ ] Database schema
- [ ] Search and filter functionality

### Phase 2: Admin Panel
- [ ] Admin authentication
- [ ] Product management
- [ ] Category management
- [ ] Inquiry management

### Phase 3: Enhancements
- [ ] Shopping cart persistence
- [ ] Advanced search
- [ ] Image optimization
- [ ] Email notifications

### Phase 4: Polish & Deploy
- [ ] Performance optimization
- [ ] SEO optimization
- [ ] Testing
- [ ] Production deployment

## 📝 License

MIT License - see LICENSE file for details

## 👥 Support

For support, contact: support@tractorspareparts.com

---

**Last Updated**: January 2026
**Version**: 1.0.0-alpha
