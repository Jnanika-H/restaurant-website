const express = require('express');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const { generateToken, authenticateToken } = require('../middleware/auth');
const googleAuthService = require('../services/googleAuth');
const crypto = require('crypto');
const router = express.Router();

// Validation middleware
const validateSignup = [
  body('fullName')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Full name must be between 2 and 50 characters'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain at least one uppercase letter, one lowercase letter, and one number'),
  body('phoneNumber')
    .optional()
    .matches(/^\+?[\d\s\-\(\)]+$/)
    .withMessage('Please provide a valid phone number')
];

const validateLogin = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

// Sign up with email
router.post('/signup', validateSignup, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { fullName, email, password, phoneNumber } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists'
      });
    }

    // Create new user
    const user = new User({
      fullName,
      email,
      password,
      phoneNumber,
      provider: 'email',
      isVerified: true // Auto-verify for demo purposes
    });

    await user.save();

    res.status(201).json({
      success: true,
      message: 'Account created successfully! You can now log in.',
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phoneNumber: user.phoneNumber
      }
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create account. Please try again.'
    });
  }
});

// Login with email
router.post('/login', validateLogin, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email, isActive: true });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Update last login
    await user.updateLoginStats();

    // Generate token
    const token = generateToken(user._id);

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phoneNumber: user.phoneNumber,
        profileImage: user.profileImage,
        provider: user.provider,
        loginCount: user.loginCount,
        isDemo: user.isDemo || false
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Login failed. Please try again.'
    });
  }
});

// Google OAuth login/signup
router.post('/google', async (req, res) => {
  try {
    const { idToken } = req.body;

    if (!idToken) {
      return res.status(400).json({
        success: false,
        message: 'Google ID token is required'
      });
    }

    // Check if Google OAuth is configured
    if (!googleAuthService.isConfigured()) {
      return res.status(503).json({
        success: false,
        message: 'Google OAuth is not configured. Please contact the restaurant owner.',
        configurationRequired: true
      });
    }

    // Verify Google token
    const googleUser = await googleAuthService.verifyIdToken(idToken);

    // Check if user exists
    let user = await User.findOne({ email: googleUser.email });

    if (user) {
      // Case 1: Existing Google user
      if (user.provider === 'google' || user.linkedAccounts.some(acc => acc.provider === 'google')) {
        await user.updateLoginStats();
        if (googleUser.profileImage) user.profileImage = googleUser.profileImage;
        await user.save();

        const token = generateToken(user._id);
        return res.json({
          success: true,
          message: 'Login successful',
          token,
          user: {
            id: user._id,
            fullName: user.fullName,
            email: user.email,
            phoneNumber: user.phoneNumber,
            profileImage: user.profileImage,
            provider: user.provider,
            loginCount: user.loginCount
          }
        });
      }
      
      // Case 2: Email exists with password login - offer account linking
      else {
        return res.status(409).json({
          success: false,
          message: 'This email already exists with a password account. Would you like to link your Google account?',
          linkAccount: true,
          existingProvider: 'email',
          googleData: {
            email: googleUser.email,
            fullName: googleUser.fullName,
            profileImage: googleUser.profileImage
          }
        });
      }
    }

    // Case 3: New Google user - auto-create account
    user = new User({
      fullName: googleUser.fullName,
      email: googleUser.email,
      profileImage: googleUser.profileImage,
      googleId: googleUser.googleId,
      provider: 'google',
      isVerified: true,
      linkedAccounts: [{
        provider: 'google',
        providerId: googleUser.googleId
      }]
    });

    await user.save();
    await user.updateLoginStats();

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: 'Account created successfully with Google',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phoneNumber: user.phoneNumber,
        profileImage: user.profileImage,
        provider: user.provider,
        loginCount: user.loginCount
      },
      needsProfile: !user.phoneNumber // Redirect to complete profile if no phone
    });
  } catch (error) {
    console.error('Google auth error:', error);
    res.status(500).json({
      success: false,
      message: 'Google authentication failed. Please try again.'
    });
  }
});

// Link Google account to existing email account
router.post('/link-google', authenticateToken, async (req, res) => {
  try {
    const { idToken } = req.body;
    const user = req.user;

    if (!idToken) {
      return res.status(400).json({
        success: false,
        message: 'Google ID token is required'
      });
    }

    if (!googleAuthService.isConfigured()) {
      return res.status(503).json({
        success: false,
        message: 'Google OAuth is not configured'
      });
    }

    // Verify Google token
    const googleUser = await googleAuthService.verifyIdToken(idToken);

    // Check if emails match
    if (googleUser.email !== user.email) {
      return res.status(400).json({
        success: false,
        message: 'Google account email does not match your current account email'
      });
    }

    // Link the Google account
    await user.linkGoogleAccount(googleUser.googleId);
    if (googleUser.profileImage && !user.profileImage) {
      user.profileImage = googleUser.profileImage;
      await user.save();
    }

    res.json({
      success: true,
      message: 'Google account linked successfully',
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phoneNumber: user.phoneNumber,
        profileImage: user.profileImage,
        provider: user.provider,
        linkedAccounts: user.linkedAccounts
      }
    });
  } catch (error) {
    console.error('Link Google account error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to link Google account'
    });
  }
});

// Get Google OAuth configuration status
router.get('/google/status', (req, res) => {
  res.json({
    success: true,
    configured: googleAuthService.isConfigured(),
    clientId: googleAuthService.isConfigured() ? googleAuthService.clientId : null
  });
});

// Get current user profile
router.get('/me', authenticateToken, async (req, res) => {
  try {
    res.json({
      success: true,
      user: req.user
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get user profile'
    });
  }
});

// Update user profile
router.put('/profile', authenticateToken, [
  body('fullName')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Full name must be between 2 and 50 characters'),
  body('phoneNumber')
    .optional()
    .matches(/^\+?[\d\s\-\(\)]+$/)
    .withMessage('Please provide a valid phone number')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { fullName, phoneNumber } = req.body;
    const user = req.user;

    if (fullName) user.fullName = fullName;
    if (phoneNumber) user.phoneNumber = phoneNumber;

    await user.save();

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phoneNumber: user.phoneNumber,
        profileImage: user.profileImage,
        provider: user.provider
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update profile'
    });
  }
});

// Logout (client-side token removal, but we can track it)
router.post('/logout', authenticateToken, async (req, res) => {
  try {
    // In a more advanced setup, you might want to blacklist the token
    // For now, we just confirm the logout
    res.json({
      success: true,
      message: 'Logged out successfully'
    });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({
      success: false,
      message: 'Logout failed'
    });
  }
});

module.exports = router;