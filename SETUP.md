# Installation & Setup Guide

## Prerequisites

Before starting, ensure you have the following installed:
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB** (local installation or MongoDB Atlas account)
- **Git** (optional, for version control)

## Quick Start

### 1. Clone or Navigate to Project Directory

```bash
# If you've just created the project
cd "d:\Tractor Web"
```

### 2. Backend Setup

```bash
cd backend

# Copy environment variables
copy .env.example .env
# Edit .env file with your configuration (optional for development)

# Install dependencies (if not already installed)
npm install

# Start the development server
npm run dev
```

The backend API will be available at: **http://localhost:5000**
- Health check: http://localhost:5000/health
- API routes: http://localhost:5000/api

### 3. Frontend Setup (in a new terminal)

```bash
cd frontend

# Install dependencies (if not already installed)
npm install

# Start the development server
npm run dev
```

The frontend will be available at: **http://localhost:5173**

## Environment Variables

### Backend (.env)

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/tractor-spare-parts
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:5173
API_PREFIX=/api
```

### Frontend (.env.local)

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_APP_NAME=Tractor Spare Parts
```

## MongoDB Setup

### Option 1: Local MongoDB

```bash
# On Windows
# Download MongoDB Community Edition and run mongod

# Or use MongoDB Atlas for cloud database
# 1. Go to https://www.mongodb.com/cloud/atlas
# 2. Create a free account
# 3. Create a cluster
# 4. Get connection string and add to .env
```

### Option 2: MongoDB Atlas (Cloud)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new project and cluster
4. Get the connection string
5. Add to your `.env` file:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/tractor-spare-parts?retryWrites=true&w=majority
   ```

## Available Scripts

### Backend

```bash
npm run dev      # Start development server with hot reload
npm run build    # Compile TypeScript to JavaScript
npm start        # Run compiled server
npm run lint     # Check code quality
npm run seed     # Seed database with sample data (when implemented)
```

### Frontend

```bash
npm run dev      # Start development server
npm run build    # Build for production (creates dist folder)
npm run lint     # Check code quality
npm run preview  # Preview production build locally
```

## Project Structure Overview

```
tractor-spare-parts/
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable React components
│   │   ├── pages/            # Page components
│   │   ├── context/          # Context API for state
│   │   ├── services/         # API integration
│   │   ├── types/            # TypeScript types
│   │   ├── styles/           # Global styles
│   │   ├── hooks/            # Custom hooks
│   │   ├── App.tsx           # Main app component
│   │   └── main.tsx          # Entry point
│   ├── index.html
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── models/           # MongoDB schemas
│   │   ├── routes/           # API routes
│   │   ├── controllers/      # Route handlers
│   │   ├── middleware/       # Express middleware
│   │   ├── config/           # Configuration
│   │   ├── utils/            # Utility functions
│   │   ├── types/            # TypeScript types
│   │   └── server.ts         # Express app
│   ├── tsconfig.json
│   ├── package.json
│   └── .env.example
│
├── .github/
│   └── copilot-instructions.md
├── .vscode/
│   └── settings.json
└── README.md
```

## Troubleshooting

### Port Already in Use

If port 5000 or 5173 is already in use:

**Backend (5000):**
```bash
# Change PORT in .env to 5001 or another available port
PORT=5001
```

**Frontend (5173):**
```bash
# Change in vite.config.ts
server: {
  port: 5174,  // or another port
}
```

### MongoDB Connection Error

```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solutions:**
1. Make sure MongoDB is running locally (`mongod` command)
2. Or use MongoDB Atlas connection string instead
3. Check your MONGODB_URI in .env

### Module Not Found Errors

```bash
# Clear node_modules and reinstall
rm -r node_modules package-lock.json
npm install

# For Windows PowerShell:
Remove-Item -Recurse node_modules
Remove-Item package-lock.json
npm install
```

### Build Errors

```bash
# Clear cache and rebuild
npm run build
# or
npm run dev  # for development
```

## Testing the Setup

### 1. Test Backend API

```bash
# Health check
curl http://localhost:5000/health

# Should return:
# {"status":"OK","timestamp":"2026-01-19T..."}
```

### 2. Test Frontend

Open http://localhost:5173 in your browser

## Next Steps

1. **Explore the codebase** - Review component and route structure
2. **Implement features** - Start with the home page, then products page
3. **Connect API** - Link frontend components to backend endpoints
4. **Add more pages** - Build out contact, about, and admin pages
5. **Database models** - Create seeds and sample data
6. **Testing** - Add tests for components and APIs
7. **Deployment** - Deploy to Vercel (frontend) and Railway/Heroku (backend)

## Learning Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite Documentation](https://vitejs.dev)

## Getting Help

If you encounter issues:

1. Check the error message carefully
2. Look in the `.github/copilot-instructions.md` for project guidelines
3. Review the README.md for project overview
4. Check logs in the terminal/console
5. Verify environment variables are set correctly

---

**Happy Coding! 🚀**
