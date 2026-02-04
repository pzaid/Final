import { Request, Response, NextFunction } from 'express'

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

export interface AuthRequest extends Request {
  admin?: {
    id: string
    username: string
    email: string
  }
}

export interface PaginationQuery {
  page?: number | string
  limit?: number | string
  sort?: string
  search?: string
}

export interface ProductFilters {
  category?: string
  minPrice?: number
  maxPrice?: number
  availability?: string
  brand?: string
  tractorModel?: string
  search?: string
}
