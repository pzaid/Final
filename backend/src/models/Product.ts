import { Schema, model, Document } from 'mongoose'

export interface IProduct extends Document {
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
  createdAt: Date
  updatedAt: Date
}

const productSchema = new Schema<IProduct>(
  {
    partNumber: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    subCategory: {
      type: String,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    originalPrice: {
      type: Number,
      min: 0,
    },
    quantity: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    availabilityStatus: {
      type: String,
      enum: ['In Stock', 'Low Stock', 'Out of Stock'],
      default: 'Out of Stock',
    },
    manufacturer: {
      type: String,
      required: true,
      trim: true,
    },
    brand: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    images: [
      {
        type: String,
        trim: true,
      },
    ],
    specifications: {
      material: String,
      weight: String,
      dimensions: String,
      warranty: String,
    },
    compatibleModels: [
      {
        type: String,
        trim: true,
      },
    ],
    sku: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
      index: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
)

// Index for search
productSchema.index({ name: 'text', description: 'text', partNumber: 'text' })

// Pre-save hook to update availability status
productSchema.pre('save', function (next) {
  if (this.quantity > 10) {
    this.availabilityStatus = 'In Stock'
  } else if (this.quantity > 0) {
    this.availabilityStatus = 'Low Stock'
  } else {
    this.availabilityStatus = 'Out of Stock'
  }
  next()
})

export const Product = model<IProduct>('Product', productSchema)
