# Secure Signup & Role Escalation Prevention

## Current Implementation ✅

### Signup API Route
**File**: `src/app/api/auth/signup/route.ts`

```typescript
export async function POST(req: NextRequest) {
  const body = await req.json();
  
  // ✅ SECURITY: Only extract allowed fields
  const { name, email, password } = body;
  // Any 'role' field in request is IGNORED
  
  const hashedPassword = await hashPassword(password);
  
  // ✅ SECURITY: Hardcode role = 'user'
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: 'user'  // ALWAYS 'user', cannot be overridden
  });
  
  return NextResponse.json({ user });
}
```

## Security Mechanisms

### 1. **Destructuring Only Allowed Fields**
```typescript
// ❌ INSECURE: Accepts all fields from request
const userData = await req.json();
const user = await User.create(userData);  // Dangerous!

// ✅ SECURE: Only extract specific fields
const { name, email, password } = await req.json();
const user = await User.create({ name, email, password, role: 'user' });
```

**Why Secure?**
- Even if attacker sends `{ role: "admin" }`, it's ignored
- Only `name`, `email`, `password` are extracted
- `role` is hardcoded, not from request

### 2. **Hardcoded Role Assignment**
```typescript
// ✅ ALWAYS hardcode role
const user = await User.create({
  name,
  email,
  password: hashedPassword,
  role: 'user'  // Hardcoded, not from request
});

// ❌ NEVER do this
const user = await User.create({
  name,
  email,
  password: hashedPassword,
  role: body.role || 'user'  // Vulnerable!
});
```

### 3. **Password Hashing**
```typescript
// ✅ Hash password with bcrypt
const hashedPassword = await hashPassword(password);

// hashPassword function (in lib/auth.ts)
export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}
```

**Security Features**:
- bcrypt with salt (10 rounds)
- One-way hashing (cannot be reversed)
- Unique hash for same password (due to salt)

### 4. **Database Schema Defaults**
```typescript
// User Model (src/models/User.ts)
const UserSchema = new Schema({
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'  // ✅ Default to 'user'
  }
});
```

**Defense in Depth**:
- Even if code fails, schema defaults to 'user'
- Enum restricts to only 'user' or 'admin'

## Role Escalation Attack Scenarios

### Attack 1: Sending role in Request Body
```bash
# Attacker tries to signup as admin
POST /api/auth/signup
{
  "name": "Hacker",
  "email": "hacker@evil.com",
  "password": "pass123",
  "role": "admin"  # ❌ Attempting escalation
}
```

**Defense**:
```typescript
// Only extract allowed fields
const { name, email, password } = await req.json();
// 'role' field is IGNORED

// Hardcode role
const user = await User.create({
  name, email, password,
  role: 'user'  // ✅ Always 'user'
});
```

**Result**: User created with `role: 'user'`, attack blocked ✅

### Attack 2: Modifying Request in Browser DevTools
```javascript
// Attacker modifies fetch request
fetch('/api/auth/signup', {
  method: 'POST',
  body: JSON.stringify({
    name: 'Hacker',
    email: 'hacker@evil.com',
    password: 'pass123',
    role: 'admin'  // ❌ Attempting escalation
  })
});
```

**Defense**: Same as Attack 1 - role field ignored ✅

### Attack 3: Direct Database Manipulation (Prevented by Access Control)
```javascript
// Attacker tries to update their own role
PUT /api/users/me
{ "role": "admin" }
```

**Defense**:
```typescript
// No public API to update role
// Only admin can change roles via /api/admin/users/[id]/role
export async function PUT(req: NextRequest) {
  const token = req.cookies.get('token')?.value;
  const decoded = verifyToken(token);
  
  // ✅ Only admins can change roles
  if (!decoded || decoded.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }
  
  // Admin can toggle roles
}
```

**Result**: Non-admins cannot change roles ✅

### Attack 4: JWT Token Manipulation
```javascript
// Attacker tries to modify JWT payload
// Original: { userId: "123", role: "user" }
// Modified: { userId: "123", role: "admin" }
```

**Defense**:
```typescript
// JWT is signed with secret key
export function generateToken(userId: string, email: string, role: string) {
  return jwt.sign(
    { userId, email, role },
    process.env.JWT_SECRET!,  // ✅ Secret key
    { expiresIn: '7d' }
  );
}

// Verification fails if token is modified
export function verifyToken(token: string) {
  try {
    return jwt.verify(token, process.env.JWT_SECRET!);
  } catch {
    return null;  // ✅ Invalid token rejected
  }
}
```

**Result**: Modified tokens are rejected ✅

## Complete Security Checklist

### ✅ Signup Security
- [x] Only extract allowed fields (name, email, password)
- [x] Ignore any 'role' field from request
- [x] Hardcode `role: 'user'` in User.create()
- [x] Hash password with bcrypt + salt
- [x] Validate input (email format, password length)
- [x] Check for existing user
- [x] Set httpOnly cookie for JWT

### ✅ Role Management Security
- [x] No public API to change roles
- [x] Admin-only endpoint for role changes
- [x] Verify admin role before allowing changes
- [x] Database schema defaults to 'user'
- [x] Enum restricts to 'user' or 'admin'

### ✅ JWT Security
- [x] Signed with secret key
- [x] Includes role in payload
- [x] Verified on every request
- [x] HttpOnly cookie (XSS protection)
- [x] Secure flag in production (HTTPS)
- [x] SameSite: strict (CSRF protection)
- [x] 7-day expiry

### ✅ Middleware Security
- [x] Verify token on protected routes
- [x] Check role for admin routes
- [x] Redirect unauthorized users
- [x] Clear invalid tokens

## Testing Role Escalation Prevention

### Test 1: Signup with Role Field
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "pass123",
    "role": "admin"
  }'
```

**Expected**: User created with `role: "user"` ✅

**Verify**:
```javascript
db.users.findOne({ email: "test@example.com" })
// Result: { role: "user" }
```

### Test 2: Modify JWT Token
```bash
# Get JWT token from cookie
# Decode at jwt.io
# Change role to "admin"
# Try to access /admin/dashboard
```

**Expected**: 401 Unauthorized (invalid signature) ✅

### Test 3: Direct Role Update
```bash
curl -X PUT http://localhost:3000/api/users/me \
  -H "Cookie: token=USER_TOKEN" \
  -d '{ "role": "admin" }'
```

**Expected**: 404 Not Found (endpoint doesn't exist) ✅

### Test 4: Admin Role Change (Authorized)
```bash
# As admin
curl -X PUT http://localhost:3000/api/admin/users/USER_ID/role \
  -H "Cookie: token=ADMIN_TOKEN"
```

**Expected**: 200 OK, role toggled ✅

## Best Practices Summary

### ✅ DO
1. **Whitelist fields**: Only extract allowed fields from request
2. **Hardcode sensitive fields**: Never accept role from frontend
3. **Hash passwords**: Use bcrypt with salt
4. **Verify tokens**: Check JWT signature on every request
5. **Role-based access**: Verify role for protected routes
6. **HttpOnly cookies**: Prevent XSS attacks
7. **Validate input**: Check email format, password strength
8. **Use enums**: Restrict role values in schema

### ❌ DON'T
1. **Accept all fields**: `User.create(req.body)` is dangerous
2. **Trust frontend**: Never trust role from client
3. **Store plain passwords**: Always hash
4. **Skip token verification**: Always verify JWT
5. **Allow self-promotion**: Users cannot make themselves admin
6. **Use localStorage for tokens**: Use httpOnly cookies
7. **Hardcode secrets**: Use environment variables
8. **Skip input validation**: Always validate

## Environment Variables

```env
# .env.local
JWT_SECRET=your-super-secret-key-min-32-chars
MONGODB_URI=mongodb://localhost:27017/legal-generator
NODE_ENV=production
```

**Security Notes**:
- JWT_SECRET must be strong (32+ characters)
- Never commit .env.local to git
- Use different secrets for dev/prod

## Summary

Your signup implementation is **secure against role escalation attacks** because:

1. ✅ Only extracts `name`, `email`, `password` from request
2. ✅ Hardcodes `role: 'user'` (cannot be overridden)
3. ✅ Hashes passwords with bcrypt
4. ✅ No public API to change roles
5. ✅ JWT tokens are signed and verified
6. ✅ Middleware blocks unauthorized access
7. ✅ Database schema defaults to 'user'

**The system is production-ready and follows security best practices!** 🔒
