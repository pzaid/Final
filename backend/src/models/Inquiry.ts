import { Schema, model, Document } from 'mongoose'

export interface IInquiry extends Document {
  name: string
  email: string
  phone: string
  message: string
  status: 'New' | 'Responded' | 'Closed'
  response?: string
  respondedBy?: string
  createdAt: Date
  updatedAt: Date
}

const inquirySchema = new Schema<IInquiry>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ['New', 'Responded', 'Closed'],
      default: 'New',
      index: true,
    },
    response: {
      type: String,
      trim: true,
    },
    respondedBy: {
      type: Schema.Types.ObjectId,
      ref: 'AdminUser',
    },
  },
  {
    timestamps: true,
  }
)

export const Inquiry = model<IInquiry>('Inquiry', inquirySchema)
