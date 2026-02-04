export interface Product {
  _id: string
  partNumber: string
  name: string
  description: string
  category: string
  subCategory?: string
  price: number
  originalPrice?: number
  quantity: number
  availabilityStatus: 'In Stock' | 'Low Stock' | 'Out of Stock'
  manufacturer: string
  brand: string
  images: string[]
  specifications: {
    material?: string
    weight?: string
    dimensions?: string
    warranty?: string
  }
  compatibleModels: string[]
  sku: string
  isFeatured: boolean
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface Category {
  _id: string
  name: string
  slug: string
  description: string
  icon?: string
  parentCategory?: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface Inquiry {
  _id: string
  name: string
  email: string
  phone: string
  message: string
  status: 'New' | 'Responded' | 'Closed'
  response?: string
  createdAt: string
  updatedAt: string
}

export interface CartItem {
  productId: string
  name: string
  price: number
  quantity: number
  image: string
}

export interface AdminUser {
  _id: string
  username: string
  email: string
  role: 'Admin' | 'Staff'
}

export interface ApiResponse<T = any> {
  success: boolean
  message: string
  data?: T
  error?: any
  pagination?: {
    page: number
    limit: number
    total: number
    pages: number
  }
}
