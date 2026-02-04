import { Router, Request, Response } from 'express'
import { sendSuccess, sendError } from '../utils/response.ts'

const router = Router()

// POST /api/auth/login - Admin login
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body
    sendSuccess(res, 200, 'Login route created successfully')
  } catch (error: any) {
    sendError(res, 500, 'Error logging in', error)
  }
})

// POST /api/auth/logout - Admin logout
router.post('/logout', async (req: Request, res: Response) => {
  try {
    sendSuccess(res, 200, 'Logout route created successfully')
  } catch (error: any) {
    sendError(res, 500, 'Error logging out', error)
  }
})

// GET /api/auth/verify - Verify JWT token
router.get('/verify', async (req: Request, res: Response) => {
  try {
    sendSuccess(res, 200, 'Verify route created successfully')
  } catch (error: any) {
    sendError(res, 500, 'Error verifying token', error)
  }
})

export default router
