# Role-Based Login Redirect System

## Authentication Flow

### 1. Login Process
```
User enters credentials → API validates → JWT created with role → Cookie set → Redirect based on role
```

### 2. Role-Based Redirect Logic

**After Login:**
- `role = 'admin'` → `/admin/dashboard`
- `role = 'user'` → `/dashboard`

**After Signup:**
- New users get `role = 'user'` by default
- Redirect to `/dashboard`
- Admin role must be manually assigned in database

### 3. Route Protection

**Middleware Rules:**

1. **Admin Routes (`/admin/*`)**
   - Requires authentication (JWT token)
   - Requires `role = 'admin'`
   - Users with `role = 'user'` → redirect to `/dashboard`

2. **User Routes (`/dashboard`, `/generate/*`)**
   - Requires authentication (JWT token)
   - Any authenticated user can access
   - Admins accessing `/dashboard` → redirect to `/admin/dashboard`

3. **Auth Pages (`/auth/login`, `/auth/signup`)**
   - If already logged in:
     - Admin → redirect to `/admin/dashboard`
     - User → redirect to `/dashboard`

### 4. JWT Token Structure

```javascript
{
  userId: "user_id",
  email: "user@example.com",
  role: "admin" | "user",
  exp: timestamp
}
```

### 5. Code Flow

**Login (AuthContext.tsx):**
```typescript
login() → API call → Get user data with role → 
  if (role === 'admin') → /admin/dashboard
  else → /dashboard
```

**Middleware (middleware.ts):**
```typescript
Check token → Decode JWT → Extract role →
  /admin/* → role must be 'admin'
  /dashboard → redirect admin to /admin/dashboard
  /auth/* → redirect based on role
```

### 6. Security Features

✅ JWT stored in httpOnly cookie
✅ Role verified on every request
✅ Middleware prevents unauthorized access
✅ API routes check admin role
✅ Token expiry (7 days)

### 7. Testing

**Test as User:**
1. Login with user account
2. Should redirect to `/dashboard`
3. Cannot access `/admin/*` routes
4. Redirected to `/dashboard` if trying

**Test as Admin:**
1. Login with admin account
2. Should redirect to `/admin/dashboard`
3. Can access all `/admin/*` routes
4. Redirected to `/admin/dashboard` from `/dashboard`

### 8. Make User Admin

```javascript
// MongoDB
db.users.updateOne(
  { email: "user@example.com" },
  { $set: { role: "admin" } }
)
```

### 9. Route Access Matrix

| Route | User | Admin | Not Logged In |
|-------|------|-------|---------------|
| `/` | ✅ | ✅ | ✅ |
| `/auth/login` | → /dashboard | → /admin/dashboard | ✅ |
| `/dashboard` | ✅ | → /admin/dashboard | → /auth/login |
| `/admin/*` | → /dashboard | ✅ | → /auth/login |
| `/generate/*` | ✅ | ✅ | → /auth/login |

### 10. Key Files

- `src/context/AuthContext.tsx` - Login/signup with redirect
- `src/middleware.ts` - Route protection
- `src/lib/auth.ts` - JWT generation/verification
- `src/app/api/auth/login/route.ts` - Login API
- `src/models/User.ts` - User schema with role

## Implementation Complete ✅

Same login page works for both admin and user.
Role determines redirect destination automatically.