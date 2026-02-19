# Restaurant Website Authentication System

## Overview
A complete, production-ready authentication system for the Urban Plate restaurant website with modern security features and elegant UI design that matches the restaurant theme.

## Features

### 🔐 Authentication Methods
- **Email + Password Login** - Traditional login with secure password hashing
- **Google OAuth Integration** - One-click login with Google accounts
- **Account Creation** - Full signup flow with validation
- **Password Recovery** - Forgot password functionality

### 🛡️ Security Features
- JWT token-based authentication
- Secure password hashing with bcrypt (12 salt rounds)
- Input validation and sanitization
- CORS protection
- Secure cookie storage
- Session management

### 🎨 Design Features
- **Restaurant-themed UI** - Elegant design matching the main website
- **Responsive Design** - Works perfectly on all devices
- **Smooth Animations** - Framer Motion powered transitions
- **Premium Aesthetics** - Dark brown/charcoal backgrounds with gold accents
- **Subtle Restaurant Icons** - Chef hat, utensils, wine glass decorative elements

## Authentication Flow

### Initial Access
1. **Login Required** - All pages require authentication
2. **Redirect to Login** - Unauthenticated users automatically redirected
3. **Post-Login Redirect** - Users redirected to Home page after successful login

### Login Options

#### Email + Password
- Email validation
- Password strength requirements
- Show/hide password toggle
- "Remember me" functionality
- Proper error handling

#### Google OAuth
- **New Users**: Auto-create account with Google profile data
- **Existing Google Users**: Automatic login
- **Email Conflicts**: Handle existing email accounts gracefully
- **Profile Completion**: Redirect to complete profile if phone number missing

### Account Creation
- Full name, email, phone number collection
- Password strength validation
- Duplicate account prevention
- Email verification (ready for implementation)

## Technical Implementation

### Backend (Node.js + Express)
```
backend/
├── models/User.js          # MongoDB user schema
├── routes/auth.js          # Authentication endpoints
├── middleware/auth.js      # JWT middleware
└── server.js              # Updated with auth routes
```

### Frontend (React)
```
frontend/src/
├── contexts/AuthContext.js    # Authentication state management
├── components/
│   └── ProtectedRoute.jsx     # Route protection
├── pages/
│   ├── Login.jsx             # Login page
│   ├── Signup.jsx            # Registration page
│   ├── CompleteProfile.jsx   # Profile completion
│   └── ForgotPassword.jsx    # Password recovery
└── App.js                    # Updated routing
```

## API Endpoints

### Authentication Routes
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Email/password login
- `POST /api/auth/google` - Google OAuth login
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update user profile
- `POST /api/auth/logout` - Logout user

## Environment Variables

### Backend (.env)
```env
MONGO_URL="mongodb://localhost:27017"
DB_NAME="restaurant_db"
JWT_SECRET="your-super-secret-jwt-key"
CORS_ORIGINS="http://localhost:3000"
```

### Frontend (.env)
```env
REACT_APP_BACKEND_URL=http://localhost:8000
```

## Database Schema

### User Model
```javascript
{
  fullName: String (required),
  email: String (required, unique),
  password: String (hashed),
  phoneNumber: String,
  profileImage: String,
  provider: 'email' | 'google',
  googleId: String,
  isVerified: Boolean,
  isActive: Boolean,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

## Getting Started

### 1. Install Dependencies
```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

### 2. Setup Environment
- Copy `.env.example` to `.env` in both directories
- Update MongoDB connection string
- Set JWT secret key
- Configure CORS origins

### 3. Start Services
```bash
# Backend (Terminal 1)
cd backend
npm start

# Frontend (Terminal 2)
cd frontend
npm start
```

### 4. Access Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- First visit will redirect to login page

## User Experience

### Login Flow
1. User visits any page → Redirected to `/login`
2. Choose login method (Email/Password or Google)
3. Successful login → Redirected to `/` (Home)
4. Session maintained across browser refreshes

### Navigation
- **Authenticated Users**: See user avatar/menu in navbar with logout option
- **Unauthenticated Users**: See "Sign In" button
- **Mobile**: Responsive user menu in mobile navigation

### Error Handling
- Clear, user-friendly error messages
- Form validation with real-time feedback
- Network error handling
- Loading states for all async operations

## Security Considerations

### Password Requirements
- Minimum 6 characters
- Must contain uppercase, lowercase, and number
- Hashed with bcrypt (12 salt rounds)

### JWT Tokens
- 7-day expiration
- Stored in secure HTTP-only cookies
- Automatic refresh on valid requests

### Input Validation
- Server-side validation with express-validator
- Client-side validation for UX
- SQL injection prevention
- XSS protection

## Future Enhancements

### Ready for Implementation
- Email verification system
- Password reset via email
- Two-factor authentication
- Social login (Facebook, Apple)
- Account linking (Google + Email)
- Admin user roles
- User profile management
- Login history tracking

### Integration Points
- Booking system user association
- Order history tracking
- Loyalty program integration
- Personalized recommendations

## Troubleshooting

### Common Issues
1. **MongoDB Connection**: Ensure MongoDB is running locally
2. **CORS Errors**: Check CORS_ORIGINS environment variable
3. **JWT Errors**: Verify JWT_SECRET is set
4. **Google OAuth**: Requires proper Google OAuth setup

### Development Tips
- Use MongoDB Compass for database inspection
- Check browser Network tab for API errors
- Use React DevTools for state debugging
- Monitor backend logs for authentication issues

## Production Deployment

### Security Checklist
- [ ] Change default JWT secret
- [ ] Use HTTPS in production
- [ ] Set secure cookie flags
- [ ] Configure proper CORS origins
- [ ] Enable rate limiting
- [ ] Set up monitoring and logging
- [ ] Regular security updates

This authentication system provides a solid foundation for a commercial restaurant website with room for future enhancements and integrations.