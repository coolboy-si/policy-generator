# Complete Admin Panel System

## Folder Structure

```
src/
├── app/
│   ├── admin/
│   │   ├── dashboard/page.tsx      # Main admin dashboard
│   │   ├── users/page.tsx          # User management
│   │   ├── documents/page.tsx      # Generated documents
│   │   ├── templates/page.tsx      # Legal templates
│   │   ├── blogs/page.tsx          # Blog management
│   │   ├── contacts/page.tsx       # Contact messages
│   │   ├── seo/page.tsx            # SEO settings
│   │   └── layout.tsx              # Admin layout with sidebar
│   └── api/
│       └── admin/
│           ├── stats/route.ts      # Dashboard stats
│           ├── users/route.ts      # User list API
│           ├── users/[id]/route.ts # User update/delete
│           ├── documents/route.ts  # Documents API
│           └── blogs/route.ts      # Blogs API
├── components/
│   └── AdminSidebar.tsx            # Admin navigation
└── models/
    ├── User.ts                     # User schema
    ├── Contact.ts                  # Contact schema
    ├── Document.ts                 # Document schema
    └── Blog.ts                     # Blog schema
```

## Database Schemas

### User Model
- name, email, password (hashed)
- role: 'user' | 'admin'
- createdAt

### Document Model
- userId (ref to User)
- type: privacy-policy | terms-conditions | disclaimer | refund-policy
- content, metadata
- createdAt

### Blog Model
- title, slug, content, excerpt
- category, author (ref to User)
- published (boolean)
- seo: metaTitle, metaDescription, keywords
- createdAt, updatedAt

### Contact Model
- fullName, email, subject, message
- createdAt

## Admin Features

### 1. Dashboard (/admin/dashboard)
- Stats cards (users, messages, documents)
- Quick action buttons
- System overview

### 2. User Management (/admin/users)
- View all users
- Toggle user role (admin/user)
- Delete users
- View join dates

### 3. Document Management (/admin/documents)
- View all generated documents
- See user who generated
- Delete documents
- Filter by type

### 4. Template Management (/admin/templates)
- View legal templates
- Edit template variables
- Manage placeholders

### 5. Blog Management (/admin/blogs)
- Create/edit/delete posts
- Toggle publish status
- SEO metadata

### 6. Contact Messages (/admin/contacts)
- View all messages
- See user details
- Timestamps

### 7. SEO Settings (/admin/seo)
- Site title & description
- Keywords
- OG image settings

## Security Features

1. **Role-Based Access**
   - Only users with role='admin' can access /admin routes
   - Middleware checks JWT token and role
   - API routes verify admin role

2. **Protected Routes**
   - Middleware redirects non-admin users
   - Token verification on every request
   - HttpOnly cookies for JWT

3. **API Security**
   - All admin APIs check authentication
   - Role verification before data access
   - Error handling for unauthorized access

## How to Make User Admin

```javascript
// In MongoDB
mongosh
use legal-generator
db.users.updateOne(
  { email: "user@example.com" },
  { $set: { role: "admin" } }
)
```

## Admin Panel Access

1. Create user account
2. Make user admin in database
3. Login with admin account
4. Visit: http://localhost:3000/admin/dashboard

## API Endpoints

- GET /api/admin/stats - Dashboard statistics
- GET /api/admin/users - List all users
- PATCH /api/admin/users/[id] - Update user role
- DELETE /api/admin/users/[id] - Delete user
- GET /api/admin/documents - List documents
- GET /api/admin/blogs - List blog posts

## Best Practices

1. Always verify admin role in API routes
2. Use middleware for route protection
3. Log admin actions for audit trail
4. Implement rate limiting on admin APIs
5. Regular security audits
6. Keep JWT secret secure
7. Use HTTPS in production