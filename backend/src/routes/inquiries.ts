import { Router, Request, Response } from 'express'
import { sendSuccess, sendError } from '../utils/response.ts'

const router = Router()

// POST /api/inquiries - Submit contact form
router.post('/', async (req: Request, res: Response) => {
  try {
    const { name, email, phone, message } = req.body
    sendSuccess(res, 201, 'Inquiry submitted successfully')
  } catch (error: any) {
    sendError(res, 500, 'Error submitting inquiry', error)
  }
})

// GET /api/inquiries - Get all inquiries (Admin)
router.get('/', async (req: Request, res: Response) => {
  try {
    sendSuccess(res, 200, 'Inquiries route created successfully')
  } catch (error: any) {
    sendError(res, 500, 'Error fetching inquiries', error)
  }
})

// PUT /api/inquiries/:id - Update inquiry status (Admin)
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    sendSuccess(res, 200, `Update inquiry ${id} route created successfully`)
  } catch (error: any) {
    sendError(res, 500, 'Error updating inquiry', error)
  }
})

export default router
