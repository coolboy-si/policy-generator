# Admin Blog Management System

## Overview
Complete blog management system with CRUD operations, SEO optimization, and slug-based routing.

## Features

### 1. Blog CRUD Operations
- **Create**: Add new blog posts with full content and SEO fields
- **Read**: View all blogs in table format
- **Update**: Edit existing blog posts
- **Delete**: Remove blog posts with confirmation

### 2. SEO Optimization
- **Meta Title**: Custom title for search engines (defaults to blog title)
- **Meta Description**: Custom description (defaults to excerpt)
- **Keywords**: Comma-separated keywords for SEO
- **OpenGraph**: Social media sharing metadata

### 3. Slug-Based Routing
- **Auto-generation**: Slugs auto-generated from title
- **Manual Override**: Can be manually edited
- **URL Format**: `/blog/[slug]`
- **SEO Friendly**: Clean, readable URLs

### 4. Publishing Control
- **Draft Mode**: Save unpublished blogs
- **Publish Toggle**: Instant publish/unpublish
- **Status Badge**: Visual indicator (Published/Draft)

## File Structure

```
src/
├── app/
│   ├── admin/
│   │   └── blogs/
│   │       └── page.tsx              # Blog management UI
│   ├── blog/
│   │   ├── page.tsx                  # Blog listing (public)
│   │   └── [slug]/
│   │       └── page.tsx              # Individual blog post
│   └── api/
│       └── admin/
│           └── blogs/
│               ├── route.ts          # GET all, POST create
│               └── [id]/
│                   └── route.ts      # PUT update, DELETE
└── models/
    └── Blog.ts                       # Blog schema with SEO
```

## Database Schema

### Blog Model
```typescript
{
  title: string;              // Blog title
  slug: string;               // URL slug (unique)
  content: string;            // Full blog content
  excerpt: string;            // Short summary
  category: string;           // Blog category
  author: ObjectId;           // Reference to User
  published: boolean;         // Publish status
  seo: {
    metaTitle?: string;       // SEO title
    metaDescription?: string; // SEO description
    keywords?: string[];      // SEO keywords
  };
  createdAt: Date;
  updatedAt: Date;
}
```

## API Routes

### GET /api/admin/blogs
**Purpose**: Fetch all blogs (admin only)
**Auth**: Admin JWT required
**Response**:
```json
{
  "blogs": [
    {
      "_id": "...",
      "title": "Blog Title",
      "slug": "blog-title",
      "content": "Full content...",
      "excerpt": "Short summary",
      "category": "Legal Guides",
      "published": true,
      "seo": {
        "metaTitle": "SEO Title",
        "metaDescription": "SEO Description",
        "keywords": ["legal", "privacy"]
      },
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### POST /api/admin/blogs
**Purpose**: Create new blog post
**Auth**: Admin JWT required
**Body**:
```json
{
  "title": "Blog Title",
  "slug": "blog-title",
  "content": "Full content...",
  "excerpt": "Short summary",
  "category": "Legal Guides",
  "published": false,
  "seo": {
    "metaTitle": "SEO Title",
    "metaDescription": "SEO Description",
    "keywords": ["legal", "privacy"]
  }
}
```

### PUT /api/admin/blogs/[id]
**Purpose**: Update existing blog
**Auth**: Admin JWT required
**Body**: Same as POST
**Response**: Updated blog object

### DELETE /api/admin/blogs/[id]
**Purpose**: Delete blog post
**Auth**: Admin JWT required
**Response**: `{ "message": "Blog deleted" }`

## Admin UI Components

### Blog Form
**Fields**:
- Title (auto-generates slug)
- Slug (editable)
- Excerpt (2 rows textarea)
- Content (8 rows textarea)
- Category (text input)
- Published (checkbox)
- Meta Title (optional)
- Meta Description (optional, 2 rows)
- Keywords (comma-separated)

**Layout**:
- 2-column grid for Title/Slug
- Full-width for Excerpt/Content
- 2-column for Category/Published
- SEO section separated by border

### Blog Table
**Columns**:
- Title
- Slug
- Category
- Status (Published/Draft badge)
- Date
- Actions (Edit/Delete)

**Features**:
- Hover effects on rows
- Color-coded status badges
- Icon buttons for actions

### Confirmation Dialog
- Modal overlay
- Blog deletion confirmation
- Cancel/Delete buttons

## Public Blog Pages

### Blog Listing (/blog)
**Features**:
- Grid layout (3 columns on desktop)
- Category badges
- Excerpt preview
- Date display
- "Read More" links to individual posts
- Newsletter subscription section

**Data**: Fetches only published blogs

### Individual Blog Post (/blog/[slug])
**Features**:
- Full blog content display
- Category badge
- Formatted date
- SEO metadata in head
- Keyword tags in footer
- Responsive typography

**SEO**: Server-side metadata generation

## Slug Generation Logic

```typescript
const generateSlug = (title: string) => {
  return title
    .toLowerCase()                    // Convert to lowercase
    .replace(/[^a-z0-9]+/g, '-')     // Replace non-alphanumeric with hyphens
    .replace(/(^-|-$)/g, '');        // Remove leading/trailing hyphens
};
```

**Examples**:
- "Understanding Privacy Policies" → "understanding-privacy-policies"
- "GDPR Compliance 101!" → "gdpr-compliance-101"
- "Terms & Conditions Guide" → "terms-conditions-guide"

## SEO Implementation

### Metadata Generation
```typescript
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const blog = await Blog.findOne({ slug: params.slug, published: true });
  
  return {
    title: blog.seo.metaTitle || blog.title,
    description: blog.seo.metaDescription || blog.excerpt,
    keywords: blog.seo.keywords?.join(', '),
    openGraph: {
      title: blog.seo.metaTitle || blog.title,
      description: blog.seo.metaDescription || blog.excerpt,
      type: 'article',
    }
  };
}
```

### Benefits
- **Search Engine Optimization**: Custom meta tags
- **Social Sharing**: OpenGraph metadata
- **Fallback Values**: Uses title/excerpt if SEO fields empty
- **Server-Side**: Generated at build/request time

## Form State Management

```typescript
const [formData, setFormData] = useState({
  title: '',
  slug: '',
  content: '',
  excerpt: '',
  category: '',
  published: false,
  metaTitle: '',
  metaDescription: '',
  keywords: ''
});
```

### Edit Mode
- Loads existing blog data into form
- Updates button text to "Update Blog"
- Preserves all fields including SEO

### Create Mode
- Empty form fields
- Auto-generates slug from title
- Button text "Create Blog"

## Security

### Admin Routes
- JWT token verification
- Role check (admin only)
- 401/403 error responses

### Public Routes
- No authentication required
- Only shows published blogs
- Slug-based access

## Styling

### Color Scheme
- **Background**: Gray-900 (page), Gray-800 (cards)
- **Text**: White (headings), Gray-300 (body), Gray-400 (labels)
- **Borders**: Gray-700
- **Status**: Green (published), Yellow (draft)
- **Actions**: Blue (edit), Red (delete)

### Responsive Design
- **Desktop**: 3-column blog grid
- **Tablet**: 2-column grid
- **Mobile**: Single column
- **Form**: Stacked on mobile, 2-column on desktop

## Usage Flow

### Creating a Blog
1. Admin clicks "Add Blog"
2. Form appears with empty fields
3. Admin enters title (slug auto-generates)
4. Admin fills content, excerpt, category
5. Admin optionally adds SEO fields
6. Admin checks "Publish immediately" or leaves as draft
7. Admin clicks "Create Blog"
8. Blog saved to database
9. Form resets, table refreshes

### Editing a Blog
1. Admin clicks edit icon on blog row
2. Form populates with existing data
3. Admin modifies fields
4. Admin clicks "Update Blog"
5. Blog updated in database
6. Form resets, table refreshes

### Deleting a Blog
1. Admin clicks delete icon
2. Confirmation dialog appears
3. Admin confirms deletion
4. Blog removed from database
5. Table refreshes

### Viewing Public Blog
1. User visits `/blog`
2. Sees grid of published blogs
3. Clicks "Read More" on a blog
4. Redirected to `/blog/[slug]`
5. Full blog content displayed with SEO

## Future Enhancements
- Rich text editor (WYSIWYG)
- Image upload for blog covers
- Author attribution display
- Comment system
- Blog search and filtering
- Related posts suggestions
- Reading time estimation
- Social share buttons
- Draft auto-save
- Version history
