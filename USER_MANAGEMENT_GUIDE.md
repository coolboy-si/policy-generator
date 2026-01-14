# Admin User Management System

## Overview
Complete user management module for admins to view, search, manage roles, block/unblock, and delete users.

## Features

### 1. User List View
- **Table Layout**: Displays all users with key information
- **Columns**: Name, Email, Role, Status, Join Date, Actions
- **Real-time Search**: Filter by name or email
- **Visual Indicators**: Color-coded badges for roles and status

### 2. User Actions

#### Toggle Role (Admin ↔ User)
- **Icon**: Shield (FiShield)
- **Color**: Purple
- **API**: `PUT /api/admin/users/[id]/role`
- **Logic**: Toggles between 'admin' and 'user' roles

#### Block/Unblock User
- **Icons**: Lock (FiLock) / Unlock (FiUnlock)
- **Colors**: Yellow (block) / Green (unblock)
- **API**: `PUT /api/admin/users/[id]/block`
- **Payload**: `{ isBlocked: true/false }`

#### Delete User
- **Icon**: Trash (FiTrash2)
- **Color**: Red
- **API**: `DELETE /api/admin/users/[id]`
- **Confirmation**: Required before deletion

### 3. Confirmation Dialog
- **Trigger**: All destructive actions
- **Display**: Modal overlay with action details
- **Buttons**: Cancel (gray) / Confirm (red)
- **User Context**: Shows username in confirmation message

## File Structure

```
src/
├── app/
│   ├── admin/
│   │   └── users/
│   │       └── page.tsx              # User management UI
│   └── api/
│       └── admin/
│           └── users/
│               ├── route.ts          # GET all users
│               └── [id]/
│                   ├── route.ts      # DELETE user
│                   ├── role/
│                   │   └── route.ts  # PUT toggle role
│                   └── block/
│                       └── route.ts  # PUT block/unblock
└── models/
    └── User.ts                       # Updated with isBlocked field
```

## API Routes

### GET /api/admin/users
**Purpose**: Fetch all users
**Auth**: Admin only
**Response**:
```json
{
  "users": [
    {
      "_id": "...",
      "fullName": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "isBlocked": false,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### PUT /api/admin/users/[id]/role
**Purpose**: Toggle user role
**Auth**: Admin only
**Logic**: `role = role === 'admin' ? 'user' : 'admin'`
**Response**:
```json
{
  "message": "Role updated",
  "user": { ... }
}
```

### PUT /api/admin/users/[id]/block
**Purpose**: Block or unblock user
**Auth**: Admin only
**Body**:
```json
{
  "isBlocked": true
}
```
**Response**:
```json
{
  "message": "User status updated",
  "user": { ... }
}
```

### DELETE /api/admin/users/[id]
**Purpose**: Delete user permanently
**Auth**: Admin only
**Response**:
```json
{
  "message": "User deleted successfully"
}
```

## User Model Updates

### Added Field
```typescript
isBlocked: {
  type: Boolean,
  default: false
}
```

### Interface Update
```typescript
export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: 'user' | 'admin';
  isBlocked: boolean;  // NEW
  createdAt: Date;
}
```

## UI Components

### Search Bar
- **Icon**: FiSearch
- **Placeholder**: "Search by name or email..."
- **Behavior**: Real-time filtering on keystroke
- **Styling**: Dark theme with focus border

### User Table
- **Header**: Fixed with uppercase labels
- **Rows**: Hover effect (bg-gray-750)
- **Badges**: 
  - Role: Purple (admin) / Blue (user)
  - Status: Red (blocked) / Green (active)

### Action Buttons
- **Layout**: Flex row with gap-2
- **Size**: 18px icons in 2rem padding
- **Hover**: Background change + color shift
- **Tooltips**: Title attribute on each button

### Confirmation Modal
- **Overlay**: Black 50% opacity
- **Card**: Gray-800 with border
- **Layout**: Title → Message → Button row
- **Animation**: None (instant display)

## Security

### Authentication
- **Token**: JWT from httpOnly cookie
- **Verification**: On every API call
- **Role Check**: Must be 'admin'

### Authorization
- **Route Protection**: Middleware checks admin role
- **API Guards**: Each endpoint verifies admin status
- **Error Responses**: 401 (Unauthorized) / 403 (Forbidden)

## State Management

### Local State
```typescript
const [users, setUsers] = useState<User[]>([]);
const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
const [search, setSearch] = useState('');
const [loading, setLoading] = useState(true);
const [confirmDialog, setConfirmDialog] = useState({
  show: boolean,
  action: string,
  userId: string,
  userName: string
});
```

### Effects
1. **Initial Load**: `useEffect(() => fetchUsers(), [])`
2. **Search Filter**: `useEffect(() => filterUsers(), [search, users])`

## Usage Flow

1. **Admin navigates to /admin/users**
2. **Page loads all users from API**
3. **Admin searches/filters users**
4. **Admin clicks action button**
5. **Confirmation dialog appears**
6. **Admin confirms action**
7. **API call executes**
8. **User list refreshes**
9. **Dialog closes**

## Styling

### Color Scheme
- **Background**: Gray-800 (cards), Gray-900 (header)
- **Text**: White (primary), Gray-300 (secondary), Gray-400 (labels)
- **Borders**: Gray-700
- **Actions**: Purple (role), Yellow (block), Green (unblock), Red (delete)

### Responsive Design
- **Table**: Horizontal scroll on small screens
- **Modal**: Max-width 28rem with margin
- **Buttons**: Touch-friendly 44px minimum

## Future Enhancements
- Pagination for large user lists
- Bulk actions (select multiple users)
- Export user data to CSV
- User activity logs
- Email notifications on role changes
- Advanced filters (role, status, date range)
