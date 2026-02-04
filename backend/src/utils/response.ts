import { Response } from 'express'
import { ApiResponse } from '../types/index.ts'

export const sendSuccess = <T>(
  res: Response,
  statusCode: number,
  message: string,
  data?: T,
  pagination?: any
) => {
  const response: ApiResponse<T> = {
    success: true,
    message,
    ...(data && { data }),
    ...(pagination && { pagination }),
  }
  res.status(statusCode).json(response)
}

export const sendError = (
  res: Response,
  statusCode: number,
  message: string,
  error?: any
) => {
  const response: ApiResponse = {
    success: false,
    message,
    ...(error && { error: error.message || error }),
  }
  res.status(statusCode).json(response)
}

export class ApiError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public data?: any
  ) {
    super(message)
  }
}
