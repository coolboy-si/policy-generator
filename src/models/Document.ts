import mongoose, { Schema, Document } from 'mongoose';

export interface IDocument extends Document {
  userId: mongoose.Types.ObjectId;
  type: 'privacy-policy' | 'terms-conditions' | 'disclaimer' | 'refund-policy';
  content: string;
  metadata: {
    companyName?: string;
    websiteURL?: string;
    email?: string;
  };
  createdAt: Date;
}

const DocumentSchema: Schema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  type: {
    type: String,
    enum: ['privacy-policy', 'terms-conditions', 'disclaimer', 'refund-policy'],
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  metadata: {
    companyName: String,
    websiteURL: String,
    email: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Document || mongoose.model<IDocument>('Document', DocumentSchema);