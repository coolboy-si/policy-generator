# Production-Ready Admin Route Protection Middleware

## Overview
Clean, modular middleware for Next.js App Router with role-based access control.

## Architecture

### Route Categories

1. **Public Routes** - No authentication required
   - `/`, `/contact`, `/blog`, `/faq`, etc.

2. **Auth Routes** - Login/Signup pages
   - `/auth/login`, `/auth/signup`

3. **Admin Routes** - Admin-only access
   - `/admin/*`

4. **User Routes** - Authenticated users
   - `/dashboard`, `/generate/*`

## Middleware Logic Flow

```
Request → Check Route Type → Apply Protection Rules → Redirect or Allow
```

### 1. Auth Routes (`/auth/login`, `/auth/signup`)

```
No Token → Allow access (show login page)
Valid Token + Admin → Redirect to /admin/dashboard
Valid Token + User → Redirect to /dashboard
Invalid Token → Clear cookie, allow access
```

### 2. Admin Routes (`/admin/*`)

```
No Token → Redirect to /auth/login
Invalid Token → Clear cookie, redirect to /auth/login
Valid Token + role != 'admin' → Redirect to /dashboard
Valid Token + role = 'admin' → Allow access ✅
```

### 3. User Routes (`/dashboard`, `/generate/*`)

```
No Token → Redirect to /auth/login
Invalid Token → Clear cookie, redirect to /auth/login
Valid Token + role = 'admin' → Redirect to /admin/dashboard
Valid Token + role = 'user' → Allow access ✅
```

## Security Features

### ✅ JWT Verification
- Server-side token verification
- Signature validation
- Expiry check

### ✅ Cookie Security
- HttpOnly cookies (XSS protection)
- Secure flag in production
- SameSite policy
- Automatic cleanup of invalid tokens

### ✅ Role-Based Access
- Role stored in JWT payload
- Verified on every request
- Cannot be tampered with

### ✅ Automatic Redirects
- Prevents unauthorized access
- Seamless user experience
- No manual route checking needed

## Code Structure

```typescript
middleware.ts
├── Route Configuration (constants)
├── Main middleware function
├── handleAuthRoutes()
├── handleAdminRoutes()
└── handleUserRoutes()
```

### Benefits of This Approach

1. **Separation of Concerns**
   - Each route type has its own handler
   - Easy to maintain and extend

2. **Clear Logic**
   - Readable function names
   - Self-documenting code

3. **Error Handling**
   - Invalid tokens are cleared
   - Graceful fallbacks

4. **Performance**
   - Early returns
   - Minimal processing

## Testing Scenarios

### Scenario 1: User tries to access admin panel
```
User logged in (role: user)
Visits: /admin/dashboard
Result: Redirected to /dashboard
```

### Scenario 2: Admin tries to access user dashboard
```
Admin logged in (role: admin)
Visits: /dashboard
Result: Redirected to /admin/dashboard
```

### Scenario 3: Not logged in user
```
No token
Visits: /admin/dashboard
Result: Redirected to /auth/login
```

### Scenario 4: Logged in user visits login page
```
User logged in (role: user)
Visits: /auth/login
Result: Redirected to /dashboard
```

### Scenario 5: Invalid token
```
Expired/invalid token
Visits: /admin/dashboard
Result: Token cleared, redirected to /auth/login
```

## JWT Token Structure

```javascript
{
  userId: "507f1f77bcf86cd799439011",
  email: "user@example.com",
  role: "admin" | "user",
  iat: 1234567890,
  exp: 1234567890
}
```

## Configuration

### Matcher Pattern
```typescript
matcher: [
  '/dashboard/:path*',  // All dashboard routes
  '/generate/:path*',   // All generator routes
  '/auth/:path*',       // Auth pages
  '/admin/:path*',      // Admin panel
]
```

### Environment Variables
```env
JWT_SECRET=your-secret-key-min-32-chars
NODE_ENV=production
```

## Production Checklist

- [x] JWT secret is strong (32+ characters)
- [x] Cookies are httpOnly
- [x] Secure flag enabled in production
- [x] Token expiry set (7 days)
- [x] Invalid tokens are cleared
- [x] Role verification on every request
- [x] Proper error handling
- [x] Clean redirects

## Extending the Middleware

### Add New Protected Route
```typescript
const PROTECTED_ROUTES = ['/new-route'];

// Add handler function
function handleProtectedRoutes(request, token) {
  // Your logic here
}
```

### Add New Role
```typescript
// In JWT generation
const token = generateToken(userId, email, 'moderator');

// In middleware
if (decoded.role === 'moderator') {
  // Handle moderator access
}
```

## Common Issues & Solutions

### Issue: Infinite redirect loop
**Solution:** Check that middleware doesn't redirect to a route it also protects

### Issue: Token not found
**Solution:** Ensure cookie name matches ('token')

### Issue: Role not working
**Solution:** Verify role is included in JWT payload

## Performance Optimization

1. **Early Returns**
   - Public routes bypass all checks
   - Reduces unnecessary processing

2. **Token Caching**
   - JWT verification is fast
   - No database calls in middleware

3. **Minimal Redirects**
   - Direct path to destination
   - No intermediate redirects

## Security Best Practices

1. **Never trust client-side data**
   - Always verify JWT server-side
   - Role must be in signed token

2. **Clear invalid tokens**
   - Prevents confusion
   - Forces re-authentication

3. **Use HTTPS in production**
   - Protects token in transit
   - Enables secure cookies

4. **Regular security audits**
   - Review middleware logic
   - Update dependencies

## Conclusion

This middleware provides:
- ✅ Clean, maintainable code
- ✅ Production-ready security
- ✅ Role-based access control
- ✅ Automatic token validation
- ✅ Seamless user experience