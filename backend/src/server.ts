import express, { Request, Response, NextFunction } from 'express'
import cors from 'cors'
import { config } from './config/environment.ts'
import { connectDB } from './config/database.ts'
import { ApiError, sendError } from './utils/response.ts'

// Route imports
import productRoutes from './routes/products.ts'
import categoryRoutes from './routes/categories.ts'
import inquiryRoutes from './routes/inquiries.ts'
import authRoutes from './routes/auth.ts'

const app = express()

// Middleware
app.use(cors({
  origin: config.corsOrigin,
  credentials: true,
}))

app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ limit: '10mb', extended: true }))

// Request logging middleware (development only)
if (config.isDevelopment) {
  app.use((req: Request, res: Response, next: NextFunction) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`)
    next()
  })
}

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
  })
})

// API Routes
app.use(`${config.apiPrefix}/products`, productRoutes)
app.use(`${config.apiPrefix}/categories`, categoryRoutes)
app.use(`${config.apiPrefix}/inquiries`, inquiryRoutes)
app.use(`${config.apiPrefix}/auth`, authRoutes)

// 404 handler
app.use((req: Request, res: Response) => {
  sendError(res, 404, `Route ${req.path} not found`)
})

// Global error handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  const statusCode = err.statusCode || 500
  const message = err.message || 'Internal Server Error'

  console.error(`Error: ${message}`, err)

  if (err instanceof ApiError) {
    return sendError(res, err.statusCode, err.message, err.data)
  }

  sendError(res, statusCode, message, err)
})

// Start server
const startServer = async () => {
  try {
    await connectDB()
    
    app.listen(config.port, () => {
      console.log(`
╔═══════════════════════════════════════════════════╗
║   Tractor Spare Parts API Server                  ║
╠═══════════════════════════════════════════════════╣
║   Port: ${config.port}                              ║
║   Environment: ${config.nodeEnv}                     ║
║   API Base: http://localhost:${config.port}${config.apiPrefix}       ║
╚═══════════════════════════════════════════════════╝
      `)
    })
  } catch (error) {
    console.error('Failed to start server:', error)
    process.exit(1)
  }
}

startServer()

export default app
