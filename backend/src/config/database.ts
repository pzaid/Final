import mongoose from 'mongoose'
import { config } from './environment.ts'

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(config.mongoUri, {
      serverSelectionTimeoutMS: 5000,
    })
    console.log(`MongoDB Connected: ${conn.connection.host}`)
    return conn
  } catch (error) {
    console.warn('⚠️ MongoDB not available - running in demo mode')
    console.warn('To use database: Start MongoDB with "mongod" command')
    return null
  }
}

export const disconnectDB = async () => {
  try {
    await mongoose.disconnect()
    console.log('MongoDB Disconnected')
  } catch (error) {
    console.error('Error disconnecting from MongoDB:', error)
    process.exit(1)
  }
}
