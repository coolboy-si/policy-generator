# Admin Email Whitelist Setup

## Implementation Added ✅

The signup route now checks if the email matches admin whitelist from environment variable.

### How It Works

**File**: `src/app/api/auth/signup/route.ts`

```typescript
// Get admin emails from environment variable
const adminEmails = process.env.ADMIN_EMAILS?.split(',').map(e => e.trim().toLowerCase()) || [];

// Check if signup email matches
const isAdmin = adminEmails.includes(email.toLowerCase());

// Assign role based on match
const user = await User.create({
  name,
  email,
  password: hashedPassword,
  role: isAdmin ? 'admin' : 'user'
});
```

## Setup Instructions

### Step 1: Add to Environment File

**File**: `.env.local`

```env
# Single admin email
ADMIN_EMAILS=your-email@example.com

# Multiple admin emails (comma-separated)
ADMIN_EMAILS=admin1@example.com,admin2@example.com,admin3@example.com
```

### Step 2: Restart Server

```bash
# Stop server (Ctrl+C)
# Start again
npm run dev
```

### Step 3: Signup with Admin Email

```bash
# Visit http://localhost:3000/auth/signup
# Enter:
#   Name: Your Name
#   Email: your-email@example.com (must match ADMIN_EMAILS)
#   Password: your-password
# Account created with role = 'admin'
```

### Step 4: Login

```bash
# Visit http://localhost:3000/auth/login
# Enter credentials
# Auto-redirects to /admin/dashboard
```

## Security Considerations

### ✅ Pros
- Automatic admin assignment on signup
- No manual database update needed
- Can have multiple admins
- Easy to add/remove admins

### ⚠️ Cons
- Admin email visible in .env file
- .env file can be accidentally committed
- Environment variable can leak
- Requires server restart to update

## Best Practices

### 1. **Never Commit .env.local**

Add to `.gitignore`:
```
.env.local
.env*.local
```

### 2. **Use Strong Email**

```env
# ❌ Weak - easy to guess
ADMIN_EMAILS=admin@example.com

# ✅ Strong - hard to guess
ADMIN_EMAILS=john.doe.2024.secure@example.com
```

### 3. **Limit Admin Count**

```env
# ✅ Only yourself
ADMIN_EMAILS=your-email@example.com

# ⚠️ Multiple admins (only if necessary)
ADMIN_EMAILS=admin1@example.com,admin2@example.com
```

### 4. **Use Production Secrets**

```env
# Development
ADMIN_EMAILS=dev@localhost.com

# Production (different email)
ADMIN_EMAILS=secure.admin@yourdomain.com
```

## Comparison: Whitelist vs Manual Update

| Feature | Email Whitelist | Manual DB Update |
|---------|----------------|------------------|
| **Setup** | Add to .env | One-time DB command |
| **Security** | ⚠️ Email in code | ✅ No code exposure |
| **Flexibility** | ⚠️ Requires restart | ✅ Instant update |
| **Attack Surface** | ⚠️ Logic to exploit | ✅ No logic |
| **Git Safety** | ⚠️ Can leak in .env | ✅ Not in code |
| **Ease of Use** | ✅ Automatic | ⚠️ Manual step |

## Recommendation

### For Solo Developer (You Only):
**Use Manual Database Update** ✅

```bash
# After signup, run once:
mongosh legal-generator
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```

**Why?**
- More secure (no email in code)
- One-time setup
- No environment variable to manage
- No restart needed

### For Team (Multiple Admins):
**Use Email Whitelist** ✅

```env
ADMIN_EMAILS=admin1@company.com,admin2@company.com
```

**Why?**
- Automatic admin assignment
- Easy to manage multiple admins
- No manual DB access needed

## Testing

### Test 1: Admin Email Signup
```bash
# .env.local
ADMIN_EMAILS=admin@test.com

# Signup with admin@test.com
# Check database:
db.users.findOne({ email: "admin@test.com" })
# Result: { role: "admin" } ✅
```

### Test 2: Non-Admin Email Signup
```bash
# .env.local
ADMIN_EMAILS=admin@test.com

# Signup with user@test.com
# Check database:
db.users.findOne({ email: "user@test.com" })
# Result: { role: "user" } ✅
```

### Test 3: Case Insensitive
```bash
# .env.local
ADMIN_EMAILS=Admin@Test.com

# Signup with admin@test.com (lowercase)
# Check database:
db.users.findOne({ email: "admin@test.com" })
# Result: { role: "admin" } ✅ (case insensitive match)
```

## Switching Back to Manual Update

If you prefer manual database update, revert the code:

```typescript
// Remove whitelist check
const user = await User.create({
  name,
  email,
  password: hashedPassword,
  role: 'user'  // Always user
});
```

Then manually promote:
```bash
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```

## Summary

**Current Implementation**: Email whitelist via `ADMIN_EMAILS` environment variable

**To Use**:
1. Add `ADMIN_EMAILS=your-email@example.com` to `.env.local`
2. Restart server
3. Signup with that email
4. Automatically assigned admin role

**Safest for Solo Dev**: Manual database update (no code changes needed)
**Best for Teams**: Email whitelist (current implementation)
