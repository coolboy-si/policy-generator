# Authentication Setup Guide

## 1. Install Required Dependencies

```bash
npm install mongoose bcryptjs jsonwebtoken
npm install --save-dev @types/bcryptjs @types/jsonwebtoken
```

## 2. Environment Variables

Create `.env.local` file in root:

```env
MONGODB_URI=mongodb://localhost:27017/legal-generator
JWT_SECRET=your-super-secret-jwt-key-change-in-production-min-32-chars
NODE_ENV=development
```

## 3. Start MongoDB

### Local MongoDB:
```bash
mongod
```

### MongoDB Atlas (Cloud):
Replace MONGODB_URI with your Atlas connection string:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/legal-generator
```

## 4. Test Authentication

1. Start dev server: `npm run dev`
2. Go to: `http://localhost:3000/auth/signup`
3. Create account
4. Login at: `http://localhost:3000/auth/login`
5. Access dashboard: `http://localhost:3000/dashboard`

## 5. Protected Routes

These routes require authentication:
- `/dashboard`
- `/generate/*` (all generator pages)

## 6. API Endpoints

- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

## 7. Features Included

✅ Password hashing (bcrypt)
✅ JWT authentication
✅ HttpOnly cookies
✅ Protected routes (middleware)
✅ Session persistence
✅ Role-based access (user/admin)
✅ Login/Logout functionality
✅ Auth state management (Context API)

## 8. Security Notes

- Change JWT_SECRET in production
- Use HTTPS in production
- MongoDB connection should use authentication
- Keep dependencies updated