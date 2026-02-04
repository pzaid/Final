# Copilot Instructions for Tractor Spare Parts Project

## Project Overview
Full-stack e-commerce application for tractor spare parts with React frontend and Express.js backend.

## Technology Stack
- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, React Router
- **Backend**: Node.js, Express.js, TypeScript, MongoDB, JWT
- **Database**: MongoDB (local or Atlas)

## Project Structure
```
tractor-spare-parts/
├── frontend/          # React.js TypeScript frontend
├── backend/           # Express.js TypeScript backend
└── docs/             # Documentation
```

## Development Setup

### 1. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Runs on: http://localhost:5173

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```
Runs on: http://localhost:5000

## Key Features to Implement

### Frontend
- ✅ Home page with featured products
- ✅ Product listing with filters and sorting
- ✅ Product detail page with image gallery
- ✅ Shopping cart
- ✅ Search functionality
- ✅ Responsive navigation
- ✅ Contact form
- Admin panel (dashboard, product management, etc.)

### Backend
- ✅ Product CRUD operations
- ✅ Category management
- ✅ Search API with fuzzy matching
- ✅ Filter and pagination
- ✅ Contact inquiry submission
- Admin authentication with JWT
- Inventory management

## Important Notes

### TypeScript Configuration
- Use strict mode: `"strict": true` in tsconfig.json
- Type all function parameters and returns
- Use interfaces for data structures

### Styling
- Use Tailwind CSS for all styling
- Follow mobile-first approach
- Responsive breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)

### API Integration
- Base URL: `http://localhost:5000/api`
- Use Axios for HTTP requests
- Implement proper error handling
- Use loading states during API calls

### Database
- MongoDB collections: products, categories, orders, inquiries, admin_users
- Include proper indexing for performance
- Use validation schemas

### Authentication
- JWT tokens for admin authentication
- Store token in localStorage
- Validate tokens on protected routes

## File Naming Conventions
- Components: PascalCase (e.g., ProductCard.tsx)
- Utilities: camelCase (e.g., formatPrice.ts)
- Pages: PascalCase (e.g., HomePage.tsx)
- Styles: Same as component name (e.g., ProductCard.module.css)

## Common Tasks

### Creating a new component
Provide component name and location. Example:
"Create a ProductCard component in src/components showing product name, price, and stock status"

### Creating API endpoint
Provide HTTP method, route, and functionality. Example:
"Create GET /api/products endpoint with pagination and filtering"

### Database operations
Specify the model and operation. Example:
"Create MongoDB schema for products with fields: name, price, category, stock"

## Testing Guidelines
- Test responsive design on mobile, tablet, and desktop
- Test form validations
- Test error states and loading states
- Test API endpoints with different query parameters

## Security Checklist
- [ ] Hash passwords with bcryptjs
- [ ] Validate inputs on both frontend and backend
- [ ] Implement CORS properly
- [ ] Use environment variables for secrets
- [ ] Implement rate limiting
- [ ] Protect admin routes with JWT

## Performance Guidelines
- Lazy load images
- Use pagination for product listings
- Cache frequently accessed data
- Optimize database queries with indexing
- Code splitting for React routes

## Deployment Notes
- Frontend: Build with `npm run build`, deploy dist folder to Vercel/Netlify
- Backend: Deploy to Heroku/Railway, set environment variables
- Database: Use MongoDB Atlas for production
- Set CORS_ORIGIN to production domain

## Contact & Support
For questions about the project structure or implementation details, refer to the main README.md file.
