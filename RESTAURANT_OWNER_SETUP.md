# Restaurant Owner Setup Guide

## 🍽️ Welcome to Your Premium Restaurant Website!

This is a complete, production-ready restaurant website with advanced authentication system. Follow this guide to configure it for your restaurant.

## 📋 Prerequisites

Before you begin, ensure you have:
- A computer with Node.js installed (version 16 or higher)
- A MongoDB database (local or cloud-based like MongoDB Atlas)
- A Google account (for Google OAuth setup)
- Basic familiarity with editing text files

## 🚀 Quick Start (5 Minutes)

### Step 1: Configure Database Connection

1. Open the `backend/.env` file
2. Replace the database settings:

```env
# Replace with your MongoDB connection string
MONGO_URL="mongodb://localhost:27017"
# Replace with your restaurant's database name
DB_NAME="your_restaurant_name_db"
```

**For MongoDB Atlas (Cloud Database):**
```env
MONGO_URL="mongodb+srv://username:password@cluster.mongodb.net/"
DB_NAME="your_restaurant_name_db"
```

### Step 2: Configure Security Keys

In the same `backend/.env` file:

```env
# Generate a strong, unique secret key (at least 32 characters)
JWT_SECRET="your-unique-super-secret-jwt-key-for-production-2024"
SESSION_SECRET="your-unique-session-secret-key-for-production-2024"
```

### Step 3: Set Your Domain

```env
# Replace with your actual domain in production
CORS_ORIGINS="https://yourrestaurant.com"
```

### Step 4: Disable Demo Mode (Production)

```env
# Set to false for production
DEMO_MODE="false"
```

### Step 5: Start Your Website

```bash
# Start the backend server
cd backend
npm install
npm start

# In a new terminal, start the frontend
cd frontend
npm install
npm start
```

Your restaurant website is now running! Visit `http://localhost:3000`

## 🔐 Google OAuth Setup (Optional but Recommended)

Allow customers to sign in with their Google accounts for a seamless experience.

### Step 1: Create Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the Google+ API
4. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client IDs"
5. Set Application type to "Web application"
6. Add authorized redirect URIs:
   - `http://localhost:8000/api/auth/google/callback` (development)
   - `https://yourrestaurant.com/api/auth/google/callback` (production)
7. Add authorized JavaScript origins:
   - `http://localhost:3000` (development)
   - `https://yourrestaurant.com` (production)

### Step 2: Configure Google OAuth

In `backend/.env`:
```env
GOOGLE_CLIENT_ID="your-google-client-id-here"
GOOGLE_CLIENT_SECRET="your-google-client-secret-here"
GOOGLE_REDIRECT_URI="https://yourrestaurant.com/api/auth/google/callback"
```

In `frontend/.env`:
```env
REACT_APP_GOOGLE_CLIENT_ID="your-google-client-id-here"
```

### Step 3: Test Google Login

Restart your servers and test the "Continue with Google" button on the login page.

## 📧 Email Configuration (For Password Reset)

To enable password reset emails, configure your email service:

```env
# Add to backend/.env
EMAIL_SERVICE="gmail"  # or "sendgrid", "mailgun", etc.
EMAIL_USER="your-restaurant@gmail.com"
EMAIL_PASSWORD="your-app-password"
EMAIL_FROM="Your Restaurant Name <noreply@yourrestaurant.com>"
```

## 🌐 Production Deployment

### Environment Variables for Production

Update these in your production environment:

```env
NODE_ENV="production"
CORS_ORIGINS="https://yourrestaurant.com"
DEMO_MODE="false"
```

### Security Checklist

- [ ] Change all default passwords and secrets
- [ ] Use HTTPS in production
- [ ] Set up proper CORS origins
- [ ] Configure rate limiting
- [ ] Set up monitoring and logging
- [ ] Regular security updates
- [ ] Backup your database regularly

## 🎨 Customization

### Restaurant Branding

1. **Logo**: Replace the chef hat icon in the login page
2. **Colors**: Update the color scheme in `frontend/tailwind.config.js`
3. **Restaurant Name**: Change "Urban Plate" throughout the application
4. **Contact Information**: Update restaurant details in the pages

### Menu and Content

1. **Menu Items**: Update the menu page with your actual dishes
2. **About Page**: Add your restaurant's story and information
3. **Contact Details**: Update address, phone, and hours
4. **Images**: Replace placeholder images with your restaurant photos

## 👥 User Management

### Customer Accounts

Customers can:
- Sign up with email and password
- Sign in with Google (if configured)
- Reset forgotten passwords
- Update their profile information
- View their order history

### Admin Features

The system includes:
- User authentication and authorization
- Secure password storage
- Session management
- Account linking (Google + Email)
- Demo mode for testing

## 📊 Analytics and Monitoring

### User Statistics

The system tracks:
- User registration and login counts
- Authentication method preferences
- Session duration and activity
- Failed login attempts

### Database Monitoring

Monitor your MongoDB for:
- User growth
- Authentication patterns
- System performance
- Error rates

## 🛠️ Troubleshooting

### Common Issues

**"Google OAuth not configured" message:**
- Ensure `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are set
- Verify the credentials are correct
- Check that the Google project is properly configured

**Database connection errors:**
- Verify MongoDB is running
- Check the `MONGO_URL` connection string
- Ensure database permissions are correct

**CORS errors:**
- Update `CORS_ORIGINS` to match your domain
- Ensure frontend and backend URLs are correct

### Getting Help

1. Check the console logs for error messages
2. Verify all environment variables are set correctly
3. Ensure all dependencies are installed (`npm install`)
4. Test with demo mode first before configuring OAuth

## 🔄 Updates and Maintenance

### Regular Tasks

- Update dependencies monthly: `npm update`
- Monitor user feedback and authentication issues
- Review security logs and failed login attempts
- Backup user data and authentication settings

### Feature Requests

The authentication system is designed to be extensible. Future enhancements can include:
- Two-factor authentication
- Social login with Facebook/Apple
- Advanced user roles and permissions
- Integration with loyalty programs

## 📞 Support

Your restaurant website includes:
- ✅ Complete user authentication system
- ✅ Google OAuth integration
- ✅ Secure password management
- ✅ Demo mode for testing
- ✅ Production-ready security
- ✅ Mobile-responsive design
- ✅ Restaurant-themed UI

For technical support or customization requests, refer to the documentation or contact your web developer.

---

**Congratulations!** Your restaurant now has a professional, secure authentication system that your customers will love. The system is designed to grow with your business and provide a seamless dining experience from login to checkout.