import { Router, Request, Response } from 'express'
import { sendSuccess, sendError } from '../utils/response.ts'

const router = Router()

// GET /api/categories - Get all categories
router.get('/', async (req: Request, res: Response) => {
  try {
    sendSuccess(res, 200, 'Categories route created successfully')
  } catch (error: any) {
    sendError(res, 500, 'Error fetching categories', error)
  }
})

// GET /api/categories/:id/products - Get products by category
router.get('/:id/products', async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    sendSuccess(res, 200, `Products for category ${id} route created successfully`)
  } catch (error: any) {
    sendError(res, 500, 'Error fetching category products', error)
  }
})

// POST /api/categories - Create category (Admin)
router.post('/', async (req: Request, res: Response) => {
  try {
    sendSuccess(res, 201, 'Create category route created successfully')
  } catch (error: any) {
    sendError(res, 500, 'Error creating category', error)
  }
})

// PUT /api/categories/:id - Update category (Admin)
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    sendSuccess(res, 200, `Update category ${id} route created successfully`)
  } catch (error: any) {
    sendError(res, 500, 'Error updating category', error)
  }
})

// DELETE /api/categories/:id - Delete category (Admin)
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    sendSuccess(res, 200, `Delete category ${id} route created successfully`)
  } catch (error: any) {
    sendError(res, 500, 'Error deleting category', error)
  }
})

export default router
