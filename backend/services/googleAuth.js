const { OAuth2Client } = require('google-auth-library');

class GoogleAuthService {
  constructor() {
    this.clientId = process.env.GOOGLE_CLIENT_ID;
    this.clientSecret = process.env.GOOGLE_CLIENT_SECRET;
    this.redirectUri = process.env.GOOGLE_REDIRECT_URI;
    
    // Only initialize if credentials are provided
    if (this.clientId && this.clientId !== 'YOUR_GOOGLE_CLIENT_ID') {
      this.client = new OAuth2Client(
        this.clientId,
        this.clientSecret,
        this.redirectUri
      );
    }
  }

  isConfigured() {
    return this.client && 
           this.clientId && 
           this.clientId !== 'YOUR_GOOGLE_CLIENT_ID' &&
           this.clientSecret && 
           this.clientSecret !== 'YOUR_GOOGLE_CLIENT_SECRET';
  }

  getAuthUrl() {
    if (!this.isConfigured()) {
      throw new Error('Google OAuth not configured. Please set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET');
    }

    const scopes = [
      'https://www.googleapis.com/auth/userinfo.email',
      'https://www.googleapis.com/auth/userinfo.profile'
    ];

    return this.client.generateAuthUrl({
      access_type: 'offline',
      scope: scopes,
      prompt: 'consent'
    });
  }

  async verifyIdToken(idToken) {
    if (!this.isConfigured()) {
      throw new Error('Google OAuth not configured');
    }

    try {
      const ticket = await this.client.verifyIdToken({
        idToken: idToken,
        audience: this.clientId
      });

      const payload = ticket.getPayload();
      
      return {
        googleId: payload.sub,
        email: payload.email,
        fullName: payload.name,
        profileImage: payload.picture,
        emailVerified: payload.email_verified
      };
    } catch (error) {
      console.error('Google token verification failed:', error);
      throw new Error('Invalid Google token');
    }
  }

  async getTokens(code) {
    if (!this.isConfigured()) {
      throw new Error('Google OAuth not configured');
    }

    try {
      const { tokens } = await this.client.getToken(code);
      return tokens;
    } catch (error) {
      console.error('Google token exchange failed:', error);
      throw new Error('Failed to exchange Google authorization code');
    }
  }

  async getUserInfo(accessToken) {
    if (!this.isConfigured()) {
      throw new Error('Google OAuth not configured');
    }

    try {
      this.client.setCredentials({ access_token: accessToken });
      
      const response = await fetch(
        `https://www.googleapis.com/oauth2/v2/userinfo?access_token=${accessToken}`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch user info from Google');
      }
      
      const userInfo = await response.json();
      
      return {
        googleId: userInfo.id,
        email: userInfo.email,
        fullName: userInfo.name,
        profileImage: userInfo.picture,
        emailVerified: userInfo.verified_email
      };
    } catch (error) {
      console.error('Failed to get Google user info:', error);
      throw new Error('Failed to get user information from Google');
    }
  }
}

module.exports = new GoogleAuthService();