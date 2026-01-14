// src/models/Template.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface ITemplate extends Document {
  type: 'privacy-policy' | 'terms-and-conditions' | 'disclaimer' | 'refund-policy';
  name: string;
  content: string;
  placeholders: string[];
  isActive: boolean;
  version: number;
  updatedBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

const TemplateSchema = new Schema<ITemplate>({
  type: {
    type: String,
    required: true,
    enum: ['privacy-policy', 'terms-and-conditions', 'disclaimer', 'refund-policy'],
    unique: true
  },
  name: { type: String, required: true },
  content: { type: String, required: true },
  placeholders: [{ type: String }],
  isActive: { type: Boolean, default: true },
  version: { type: Number, default: 1 },
  updatedBy: { type: String }
}, { timestamps: true });

export default mongoose.models.Template || mongoose.model<ITemplate>('Template', TemplateSchema);
