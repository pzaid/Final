# API Reference & Testing Guide

## 🧪 Testing the API with cURL or Postman

### Base URL
```
http://localhost:5000/api
```

---

## 📌 Products API

### GET All Products
```bash
curl -X GET "http://localhost:5000/api/products?page=1&limit=10&category=Engine%20Parts"
```

**Query Parameters:**
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 10)
- `category` (string): Filter by category
- `minPrice` (number): Minimum price
- `maxPrice` (number): Maximum price
- `availability` (string): "In Stock", "Low Stock", or "Out of Stock"
- `brand` (string): Filter by brand
- `search` (string): Search keyword

**Expected Response:**
```json
{
  "success": true,
  "message": "Products fetched successfully",
  "data": [
    {
      "_id": "...",
      "partNumber": "TP-ENG-1234",
      "name": "Piston Ring Set",
      "price": 2499,
      "quantity": 15,
      "availabilityStatus": "In Stock"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 45,
    "pages": 5
  }
}
```

### GET Single Product
```bash
curl -X GET "http://localhost:5000/api/products/PRODUCT_ID"
```

### Search Products
```bash
curl -X GET "http://localhost:5000/api/products/search?q=piston"
```

### Create Product (Admin Only)
```bash
curl -X POST "http://localhost:5000/api/products" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "partNumber": "TP-ENG-5678",
    "name": "Valve Set",
    "description": "High-quality valve set",
    "category": "Engine Parts",
    "price": 1899,
    "quantity": 20,
    "manufacturer": "Premium Parts Co.",
    "brand": "TractoParts",
    "images": ["url1", "url2"],
    "specifications": {
      "material": "Steel",
      "weight": "2.5kg",
      "warranty": "1 year"
    }
  }'
```

### Update Product (Admin Only)
```bash
curl -X PUT "http://localhost:5000/api/products/PRODUCT_ID" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "price": 1799,
    "quantity": 25
  }'
```

### Delete Product (Admin Only)
```bash
curl -X DELETE "http://localhost:5000/api/products/PRODUCT_ID" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## 📚 Categories API

### GET All Categories
```bash
curl -X GET "http://localhost:5000/api/categories"
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "name": "Engine Parts",
      "slug": "engine-parts",
      "description": "All engine related parts",
      "isActive": true
    }
  ]
}
```

### GET Products by Category
```bash
curl -X GET "http://localhost:5000/api/categories/CATEGORY_ID/products"
```

### Create Category (Admin Only)
```bash
curl -X POST "http://localhost:5000/api/categories" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Transmission Parts",
    "slug": "transmission-parts",
    "description": "Transmission related components"
  }'
```

---

## 📞 Contact/Inquiries API

### Submit Inquiry (Public)
```bash
curl -X POST "http://localhost:5000/api/inquiries" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "message": "I am looking for engine parts for John Deere 5050"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Inquiry submitted successfully",
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "status": "New",
    "createdAt": "2026-01-19T..."
  }
}
```

### GET All Inquiries (Admin Only)
```bash
curl -X GET "http://localhost:5000/api/inquiries" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Update Inquiry Status (Admin Only)
```bash
curl -X PUT "http://localhost:5000/api/inquiries/INQUIRY_ID" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "Responded",
    "response": "Thank you for your inquiry. We have the parts you need..."
  }'
```

---

## 🔐 Authentication API

### Admin Login
```bash
curl -X POST "http://localhost:5000/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "yourpassword"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "admin": {
      "id": "...",
      "username": "admin",
      "email": "admin@tractorparts.com",
      "role": "Admin"
    }
  }
}
```

### Verify Token
```bash
curl -X GET "http://localhost:5000/api/auth/verify" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Logout
```bash
curl -X POST "http://localhost:5000/api/auth/logout" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## ✅ Health Check

### System Health
```bash
curl -X GET "http://localhost:5000/health"
```

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2026-01-19T18:30:00.000Z"
}
```

---

## 📋 Using Postman for API Testing

### 1. Create New Request
1. Click "+" tab
2. Choose method (GET, POST, etc.)
3. Enter URL

### 2. Add Headers
For authenticated endpoints, add:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
Content-Type: application/json
```

### 3. Add Body (for POST/PUT)
Select "raw" and "JSON":
```json
{
  "name": "Sample",
  "email": "test@example.com"
}
```

### 4. Send Request
Click Send and check response

### 5. Save Collections
File → New Collection → Save for later use

---

## 🧪 Sample Data for Testing

### Sample Product
```json
{
  "partNumber": "TP-HYDR-001",
  "name": "Hydraulic Pump Assembly",
  "description": "Heavy-duty hydraulic pump for tractor hydraulic systems",
  "category": "Hydraulic Parts",
  "subCategory": "Pumps",
  "price": 3499.99,
  "originalPrice": 3999.99,
  "quantity": 8,
  "manufacturer": "TractorTech Industries",
  "brand": "TractoParts",
  "images": [
    "https://via.placeholder.com/600?text=Hydraulic+Pump+1",
    "https://via.placeholder.com/600?text=Hydraulic+Pump+2"
  ],
  "specifications": {
    "material": "High-grade steel",
    "weight": "45kg",
    "dimensions": "300mm x 250mm x 200mm",
    "warranty": "1 year"
  },
  "compatibleModels": [
    "John Deere 5050D",
    "Massey Ferguson 1035",
    "Kubota L4500"
  ],
  "sku": "TP-HYDR-001-SKU",
  "isFeatured": true,
  "isActive": true
}
```

### Sample Category
```json
{
  "name": "Electrical Parts",
  "slug": "electrical-parts",
  "description": "Alternators, starters, batteries, and electrical components",
  "icon": "Zap"
}
```

### Sample Inquiry
```json
{
  "name": "Sarah Johnson",
  "email": "sarah.j@farmmail.com",
  "phone": "+1-555-987-6543",
  "message": "Need replacement engine gaskets for Massey Ferguson 1035. Can you provide a quote for bulk order of 50 units?"
}
```

---

## 🔍 Common Response Codes

| Code | Meaning | Example |
|------|---------|---------|
| 200 | OK | GET request successful |
| 201 | Created | Resource created (POST) |
| 400 | Bad Request | Invalid data sent |
| 401 | Unauthorized | Missing/invalid token |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource doesn't exist |
| 500 | Server Error | Internal server error |

---

## 🛠️ Error Response Format

All errors follow this format:
```json
{
  "success": false,
  "message": "Error description",
  "error": {
    "message": "Detailed error message"
  }
}
```

### Example Error Response
```json
{
  "success": false,
  "message": "Product not found",
  "error": {
    "message": "No product with ID '507f1f77bcf86cd799439011' found"
  }
}
```

---

## 📝 Request/Response Examples

### Create Order (when implemented)
```bash
POST /api/orders
Content-Type: application/json

{
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "customerPhone": "+1234567890",
  "items": [
    {
      "productId": "507f1f77bcf86cd799439011",
      "quantity": 2
    },
    {
      "productId": "507f1f77bcf86cd799439012",
      "quantity": 1
    }
  ],
  "shippingAddress": "123 Farm Road, Texas 75001",
  "paymentMethod": "credit-card"
}
```

---

## 🔄 API Rate Limiting (When Implemented)

Expected headers:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1645000000
```

---

## 📚 Frontend Integration Examples

### Fetch Products in React
```typescript
import api from './services/api'

const [products, setProducts] = useState([])

useEffect(() => {
  api.get('/products?page=1&limit=10')
    .then(res => setProducts(res.data.data))
    .catch(err => console.error(err))
}, [])
```

### Submit Contact Form
```typescript
const handleSubmit = async (formData) => {
  try {
    const response = await api.post('/inquiries', {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      message: formData.message
    })
    console.log('Success:', response.data)
  } catch (error) {
    console.error('Error:', error.response.data)
  }
}
```

### Admin Login
```typescript
const handleLogin = async (credentials) => {
  try {
    const response = await api.post('/auth/login', {
      username: credentials.username,
      password: credentials.password
    })
    localStorage.setItem('adminToken', response.data.data.token)
    // Redirect to dashboard
  } catch (error) {
    console.error('Login failed:', error)
  }
}
```

---

## 🚀 Testing Checklist

Before deploying, test these:

- [ ] Health check endpoint works
- [ ] Get all products endpoint works
- [ ] Get single product works
- [ ] Filter products by category works
- [ ] Search products works
- [ ] Get all categories works
- [ ] Submit inquiry works
- [ ] Admin login works with valid credentials
- [ ] Admin login fails with invalid credentials
- [ ] Protected routes reject requests without token
- [ ] Create product endpoint works (admin)
- [ ] Update product endpoint works (admin)
- [ ] Delete product endpoint works (admin)
- [ ] Error responses are properly formatted
- [ ] Pagination works correctly

---

**This guide should help you test and develop the API efficiently! 🎉**
