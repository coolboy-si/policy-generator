# Admin SEO Management System

## Overview
Complete SEO management system with page-wise control, OpenGraph settings, and automatic sitemap generation using Next.js Metadata API.

## Architecture

### 1. Database Layer
**Model**: `SEO.ts`
- Stores SEO settings per page
- Unique page identifier
- Meta tags, OpenGraph, Twitter cards
- Robots and canonical URLs

### 2. Admin Interface
**Route**: `/admin/seo`
- Page selector sidebar
- Form with all SEO fields
- Visual indicator for configured pages
- CRUD operations

### 3. Utility Layer
**File**: `lib/seo.ts`
- `getSEOMetadata(page)` function
- Fetches SEO from database
- Returns Next.js Metadata object
- Fallback to defaults

### 4. Automatic Generation
**Files**: `sitemap.ts`, `robots.ts`
- Dynamic sitemap with all pages
- Robots.txt with crawl rules
- Auto-includes published blogs

## Database Schema

```typescript
{
  page: string;              // Unique page path (e.g., "/")
  metaTitle: string;         // <title> tag
  metaDescription: string;   // <meta name="description">
  keywords: string[];        // <meta name="keywords">
  ogTitle?: string;          // og:title
  ogDescription?: string;    // og:description
  ogImage?: string;          // og:image
  ogType?: string;           // og:type (website/article/product)
  twitterCard?: string;      // twitter:card
  canonical?: string;        // <link rel="canonical">
  robots?: string;           // <meta name="robots">
  updatedAt: Date;
}
```

## File Structure

```
src/
├── app/
│   ├── admin/
│   │   └── seo/
│   │       └── page.tsx              # SEO management UI
│   ├── api/
│   │   └── admin/
│   │       └── seo/
│   │           ├── route.ts          # GET all, POST create
│   │           └── [id]/
│   │               └── route.ts      # PUT update, DELETE
│   ├── sitemap.ts                    # Dynamic sitemap
│   └── robots.ts                     # Robots.txt
├── lib/
│   └── seo.ts                        # getSEOMetadata utility
└── models/
    └── SEO.ts                        # SEO schema
```

## API Routes

### GET /api/admin/seo
**Purpose**: Fetch all SEO configurations
**Auth**: Admin only
**Response**:
```json
{
  "seo": [
    {
      "_id": "...",
      "page": "/",
      "metaTitle": "Legal Document Generator",
      "metaDescription": "Generate legal documents...",
      "keywords": ["legal", "privacy"],
      "ogTitle": "Legal Generator",
      "ogDescription": "Create legal docs...",
      "ogImage": "https://example.com/og.jpg",
      "ogType": "website",
      "twitterCard": "summary_large_image",
      "canonical": "https://example.com",
      "robots": "index, follow"
    }
  ]
}
```

### POST /api/admin/seo
**Purpose**: Create new SEO configuration
**Auth**: Admin only
**Body**: Same as schema

### PUT /api/admin/seo/[id]
**Purpose**: Update SEO configuration
**Auth**: Admin only
**Body**: Same as schema

### DELETE /api/admin/seo/[id]
**Purpose**: Delete SEO configuration
**Auth**: Admin only

## Admin UI Features

### Page Selector
- **Sidebar**: List of all pages
- **Visual Indicator**: Green dot for configured pages
- **Active State**: Blue highlight for selected page
- **Predefined Pages**: Home, generators, contact, blog

### SEO Form Sections

#### 1. Basic Meta Tags
- **Meta Title**: Page title (60 chars recommended)
- **Meta Description**: Page description (160 chars recommended)
- **Keywords**: Comma-separated keywords

#### 2. OpenGraph Settings
- **OG Title**: Social media title (fallback to meta title)
- **OG Description**: Social media description (fallback to meta description)
- **OG Image**: Image URL for social sharing
- **OG Type**: website/article/product
- **Twitter Card**: summary/summary_large_image

#### 3. Advanced Settings
- **Canonical URL**: Preferred URL for duplicate content
- **Robots**: index,follow / noindex,follow / etc.

### Form Behavior
- **New Page**: Empty form, "Save" button
- **Existing Page**: Populated form, "Update" button
- **Delete**: Trash icon, confirmation dialog
- **Cancel**: Resets selection

## Implementation Guide

### Step 1: Admin Sets SEO
1. Admin navigates to `/admin/seo`
2. Selects page from sidebar
3. Fills SEO fields
4. Clicks "Save SEO Settings"
5. Data stored in MongoDB

### Step 2: Apply to Page
Add to any page file:

```typescript
// src/app/page.tsx
import { Metadata } from 'next';
import { getSEOMetadata } from '@/src/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return await getSEOMetadata('/');
}

export default function HomePage() {
  // Your page component
}
```

### Step 3: Next.js Generates HTML
```html
<head>
  <title>Legal Document Generator</title>
  <meta name="description" content="Generate legal documents...">
  <meta name="keywords" content="legal, privacy">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://example.com">
  
  <!-- OpenGraph -->
  <meta property="og:title" content="Legal Generator">
  <meta property="og:description" content="Create legal docs...">
  <meta property="og:image" content="https://example.com/og.jpg">
  <meta property="og:type" content="website">
  
  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Legal Generator">
  <meta name="twitter:description" content="Create legal docs...">
  <meta name="twitter:image" content="https://example.com/og.jpg">
</head>
```

## getSEOMetadata Function

### Purpose
Fetch SEO data from database and format for Next.js Metadata API

### Usage
```typescript
import { getSEOMetadata } from '@/src/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return await getSEOMetadata('/page-path');
}
```

### Logic Flow
1. Connect to MongoDB
2. Query SEO collection by page path
3. If found: Format and return metadata
4. If not found: Return default metadata
5. Handle errors gracefully

### Return Format
```typescript
{
  title: string,
  description: string,
  keywords: string,
  robots: string,
  openGraph: {
    title: string,
    description: string,
    images: string[],
    type: 'website' | 'article' | 'product'
  },
  twitter: {
    card: 'summary' | 'summary_large_image',
    title: string,
    description: string,
    images: string[]
  },
  alternates: {
    canonical: string
  }
}
```

## Sitemap Generation

### File: `app/sitemap.ts`
**Purpose**: Generate XML sitemap for search engines

### Features
- **Static Pages**: All main pages with priorities
- **Dynamic Pages**: Published blog posts
- **Change Frequency**: daily/weekly/monthly
- **Last Modified**: From database timestamps

### Output: `/sitemap.xml`
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>http://localhost:3000/</loc>
    <lastmod>2024-01-01</lastmod>
    <changefreq>daily</changefreq>
    <priority>1</priority>
  </url>
  <url>
    <loc>http://localhost:3000/blog/privacy-guide</loc>
    <lastmod>2024-01-01</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
</urlset>
```

### Configuration
Set `NEXT_PUBLIC_BASE_URL` in `.env.local`:
```
NEXT_PUBLIC_BASE_URL=https://yourdomain.com
```

## Robots.txt Generation

### File: `app/robots.ts`
**Purpose**: Control search engine crawling

### Output: `/robots.txt`
```
User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/
Disallow: /dashboard/

Sitemap: http://localhost:3000/sitemap.xml
```

### Rules
- **Allow**: All public pages
- **Disallow**: Admin panel, API routes, user dashboard
- **Sitemap**: Link to sitemap.xml

## SEO Best Practices

### Meta Title
- **Length**: 50-60 characters
- **Format**: Primary Keyword | Brand Name
- **Unique**: Different for each page

### Meta Description
- **Length**: 150-160 characters
- **Action**: Include call-to-action
- **Keywords**: Natural keyword inclusion

### Keywords
- **Count**: 5-10 relevant keywords
- **Relevance**: Match page content
- **Format**: Comma-separated

### OpenGraph Image
- **Size**: 1200x630px recommended
- **Format**: JPG or PNG
- **Content**: Branded, clear text

### Canonical URL
- **Use**: When multiple URLs show same content
- **Format**: Full absolute URL
- **Consistency**: Always use same domain

### Robots Meta
- **index, follow**: Normal pages (default)
- **noindex, follow**: Duplicate content
- **index, nofollow**: Untrusted links
- **noindex, nofollow**: Private pages

## Pages to Configure

### High Priority (1.0)
- Homepage: `/`

### Medium-High Priority (0.8)
- Privacy Policy Generator: `/generate/privacy-policy`
- Terms Generator: `/generate/terms-and-conditions`
- Disclaimer Generator: `/generate/disclaimer`

### Medium Priority (0.6-0.7)
- Blog Listing: `/blog`
- Blog Posts: `/blog/[slug]`
- Contact: `/contact`

### Low Priority (0.5)
- Refund Policy: `/refund-policy`
- Cookies Policy: `/cookies-policy`

## Testing SEO

### 1. View Source
Right-click page → View Page Source → Check `<head>` tags

### 2. Browser DevTools
F12 → Elements → Inspect `<head>` section

### 3. SEO Tools
- Google Search Console
- Bing Webmaster Tools
- Screaming Frog SEO Spider

### 4. Social Preview
- Facebook Sharing Debugger
- Twitter Card Validator
- LinkedIn Post Inspector

## Environment Variables

```env
# .env.local
NEXT_PUBLIC_BASE_URL=https://yourdomain.com
MONGODB_URI=mongodb://localhost:27017/legal-generator
```

## Benefits

### For Admins
- ✅ No code changes needed
- ✅ Centralized SEO management
- ✅ Visual page selector
- ✅ Instant updates

### For Developers
- ✅ Clean separation of concerns
- ✅ Reusable utility function
- ✅ Type-safe with TypeScript
- ✅ Next.js best practices

### For SEO
- ✅ Proper meta tags
- ✅ Social media optimization
- ✅ Search engine friendly
- ✅ Automatic sitemap

## Future Enhancements
- Schema.org structured data
- Breadcrumb markup
- FAQ schema
- Article schema for blogs
- Image alt text management
- Hreflang for multi-language
- SEO audit dashboard
- Google Analytics integration
