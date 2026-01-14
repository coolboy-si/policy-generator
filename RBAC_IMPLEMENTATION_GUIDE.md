# Role-Based Access Control (RBAC) Implementation

## Overview
Clean conditional rendering and secure API access based on user roles (admin vs user).

## User Roles

### Admin Role
- **Value**: `role: 'admin'`
- **Access**: All routes (admin panel + user features)
- **UI**: Shows "Admin Panel" button in dashboard
- **Badge**: Purple background

### User Role
- **Value**: `role: 'user'`
- **Access**: User routes only (generators, dashboard)
- **UI**: No admin links visible
- **Badge**: Blue background

## Frontend Implementation

### 1. Dashboard Conditional Rendering

**File**: `src/app/dashboard/page.tsx`

```typescript
const isAdmin = user.role === 'admin';

// Conditional Admin Panel Button
{isAdmin && (
  <Link href="/admin/dashboard">
    <button className="bg-purple-600 hover:bg-purple-700 px-6 py-2 rounded">
      Admin Panel
    </button>
  </Link>
)}

// Conditional Role Badge
<span className={`px-3 py-1 rounded-full text-sm ${
  isAdmin 
    ? 'bg-purple-900 text-purple-200' 
    : 'bg-blue-900 text-blue-200'
}`}>
  {user.role}
</span>
```

**Logic**:
- Detect role: `const isAdmin = user.role === 'admin'`
- Show admin button only if `isAdmin === true`
- Style badge based on role

### 2. Navigation Conditional Links

**File**: `src/app/navigation/page.tsx` (if applicable)

```typescript
const { user } = useAuth();
const isAdmin = user?.role === 'admin';

{isAdmin && (
  <Link href="/admin/dashboard">Admin Panel</Link>
)}
```

## Backend Security

### 1. Middleware Protection

**File**: `src/middleware.ts`

**Route Categories**:
```typescript
PUBLIC_ROUTES = ['/', '/contact', '/blog']      // No auth required
AUTH_ROUTES = ['/auth/login', '/auth/signup']   // Logged-out only
ADMIN_ROUTES = ['/admin']                        // Admin only
USER_ROUTES = ['/dashboard', '/generate']        // Authenticated users
```

**Admin Route Handler**:
```typescript
function handleAdminRoutes(request, token) {
  if (!token) return redirect('/auth/login');
  
  const decoded = verifyToken(token);
  if (!decoded) return redirect('/auth/login');
  
  // Block non-admins
  if (decoded.role !== 'admin') {
    return redirect('/dashboard');
  }
  
  return next();
}
```

**User Route Handler**:
```typescript
function handleUserRoutes(request, token) {
  if (!token) return redirect('/auth/login');
  
  const decoded = verifyToken(token);
  if (!decoded) return redirect('/auth/login');
  
  // Allow both admin and user
  return next();
}
```

### 2. API Route Protection

**Pattern**: All admin API routes verify role

```typescript
// Example: /api/admin/users/route.ts
export async function GET(req: NextRequest) {
  const token = req.cookies.get('token')?.value;
  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const decoded = verifyToken(token);
  if (!decoded || decoded.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  // Admin-only logic here
}
```

**Security Checks**:
1. Token exists → 401 if missing
2. Token valid → 401 if invalid
3. Role is admin → 403 if not admin

## Access Matrix

| Route | Public | User | Admin |
|-------|--------|------|-------|
| `/` | ✅ | ✅ | ✅ |
| `/blog` | ✅ | ✅ | ✅ |
| `/contact` | ✅ | ✅ | ✅ |
| `/auth/login` | ✅ | ❌ | ❌ |
| `/dashboard` | ❌ | ✅ | ✅ |
| `/generate/*` | ❌ | ✅ | ✅ |
| `/admin/*` | ❌ | ❌ | ✅ |
| `/api/admin/*` | ❌ | ❌ | ✅ |

## Conditional Rendering Patterns

### Pattern 1: Simple Boolean
```typescript
const isAdmin = user.role === 'admin';

{isAdmin && <AdminButton />}
```

### Pattern 2: Ternary Operator
```typescript
{user.role === 'admin' ? <AdminView /> : <UserView />}
```

### Pattern 3: Multiple Conditions
```typescript
{user && user.role === 'admin' && !loading && (
  <AdminPanel />
)}
```

### Pattern 4: Early Return
```typescript
if (user.role !== 'admin') {
  return <AccessDenied />;
}

return <AdminContent />;
```

## JWT Token Structure

```json
{
  "userId": "507f1f77bcf86cd799439011",
  "email": "admin@example.com",
  "role": "admin",
  "iat": 1704067200,
  "exp": 1704672000
}
```

**Role Field**: Used for all authorization checks

## Setting Admin Role

### Method 1: MongoDB Direct
```javascript
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

### Method 2: Admin API (if implemented)
```typescript
// PUT /api/admin/users/[id]/role
await fetch(`/api/admin/users/${userId}/role`, {
  method: 'PUT'
});
```

## Error Handling

### Frontend
```typescript
try {
  const res = await fetch('/api/admin/users');
  if (res.status === 403) {
    alert('Access denied. Admin only.');
    router.push('/dashboard');
  }
} catch (error) {
  console.error('Request failed');
}
```

### Backend
```typescript
// 401 Unauthorized - No token or invalid token
return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

// 403 Forbidden - Valid token but insufficient permissions
return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
```

## Testing RBAC

### Test as User
1. Signup new account (default role: 'user')
2. Login → redirects to `/dashboard`
3. No "Admin Panel" button visible
4. Cannot access `/admin/*` routes
5. Can access generators

### Test as Admin
1. Set role to 'admin' in database
2. Login → redirects to `/admin/dashboard`
3. "Admin Panel" button visible in `/dashboard`
4. Can access all `/admin/*` routes
5. Can access generators

### Test API Security
```bash
# Without token
curl http://localhost:3000/api/admin/users
# Response: 401 Unauthorized

# With user token
curl -H "Cookie: token=USER_TOKEN" http://localhost:3000/api/admin/users
# Response: 403 Forbidden

# With admin token
curl -H "Cookie: token=ADMIN_TOKEN" http://localhost:3000/api/admin/users
# Response: 200 OK with user list
```

## Best Practices

### ✅ Do
- Always verify role on backend
- Use conditional rendering for UI
- Clear error messages (401 vs 403)
- Consistent role checking pattern
- Store role in JWT payload

### ❌ Don't
- Rely only on frontend checks
- Hardcode role strings everywhere
- Skip token verification
- Allow role changes via frontend
- Expose admin APIs without checks

## Summary

**Frontend**: Conditional rendering based on `user.role === 'admin'`
**Backend**: Token verification + role check on every admin route
**Middleware**: Route-level protection before reaching handlers
**Security**: Multi-layer defense (middleware + API + database)
