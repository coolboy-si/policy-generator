# Make User Admin

To make a user admin, run this in MongoDB:

```javascript
// Connect to MongoDB
mongosh

// Switch to database
use legal-generator

// Update user role to admin (replace email with actual user email)
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)

// Verify the change
db.users.findOne({ email: "your-email@example.com" })
```

Or create admin user directly:
```javascript
db.users.insertOne({
  name: "Admin User",
  email: "admin@example.com",
  password: "$2a$10$hashedpassword", // Use bcrypt to hash password
  role: "admin",
  createdAt: new Date()
})
```

Then login with admin credentials and visit:
http://localhost:3000/admin/dashboard