import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { config } from '../config/environment.ts'
import { ApiError } from '../utils/response.ts'
import { AuthRequest } from '../types/index.ts'

export const authMiddleware = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '')

    if (!token) {
      throw new ApiError(401, 'No authentication token provided')
    }

    const decoded = jwt.verify(token, config.jwtSecret) as any
    req.admin = {
      id: decoded.id,
      username: decoded.username,
      email: decoded.email,
    }

    next()
  } catch (error: any) {
    if (error instanceof ApiError) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message,
      })
    }
    res.status(401).json({
      success: false,
      message: 'Invalid or expired token',
    })
  }
}

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const statusCode = err.statusCode || 500
  const message = err.message || 'Internal Server Error'

  console.error(`Error: ${message}`, err)

  res.status(statusCode).json({
    success: false,
    message,
    ...(config.isDevelopment && { error: err }),
  })
}
