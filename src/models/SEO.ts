import mongoose, { Schema, Document } from 'mongoose';

export interface ISEO extends Document {
  page: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: string;
  twitterCard?: string;
  canonical?: string;
  robots?: string;
  updatedAt: Date;
}

const SEOSchema = new Schema<ISEO>({
  page: {
    type: String,
    required: true,
    unique: true
  },
  metaTitle: { type: String, required: true },
  metaDescription: { type: String, required: true },
  keywords: [{ type: String }],
  ogTitle: { type: String },
  ogDescription: { type: String },
  ogImage: { type: String },
  ogType: { type: String, default: 'website' },
  twitterCard: { type: String, default: 'summary_large_image' },
  canonical: { type: String },
  robots: { type: String, default: 'index, follow' },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.models.SEO || mongoose.model<ISEO>('SEO', SEOSchema);
