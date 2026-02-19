import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8000';

// Configure axios defaults
axios.defaults.baseURL = API_BASE_URL;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(null);

  // Initialize auth state
  useEffect(() => {
    const initAuth = async () => {
      try {
        const savedToken = Cookies.get('auth_token');
        if (savedToken) {
          setToken(savedToken);
          axios.defaults.headers.common['Authorization'] = `Bearer ${savedToken}`;
          
          // Verify token and get user data
          const response = await axios.get('/api/auth/me');
          if (response.data.success) {
            setUser(response.data.user);
          } else {
            // Invalid token, clear it
            logout();
          }
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        logout();
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (email, password) => {
    try {
      const response = await axios.post('/api/auth/login', {
        email,
        password
      });

      if (response.data.success) {
        const { token: newToken, user: userData } = response.data;
        
        // Set token in cookies (7 days expiry)
        Cookies.set('auth_token', newToken, { expires: 7, sameSite: 'strict' });
        
        // Set axios default header
        axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
        
        setToken(newToken);
        setUser(userData);
        
        return { success: true, user: userData };
      }
      
      return { success: false, message: response.data.message };
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed. Please try again.';
      return { success: false, message };
    }
  };

  const signup = async (userData) => {
    try {
      const response = await axios.post('/api/auth/signup', userData);
      return { 
        success: response.data.success, 
        message: response.data.message,
        errors: response.data.errors 
      };
    } catch (error) {
      const message = error.response?.data?.message || 'Signup failed. Please try again.';
      const errors = error.response?.data?.errors || [];
      return { success: false, message, errors };
    }
  };

  const googleLogin = async (googleData) => {
    try {
      const response = await axios.post('/api/auth/google', googleData);

      if (response.data.success) {
        const { token: newToken, user: userData, needsProfile } = response.data;
        
        // Set token in cookies
        Cookies.set('auth_token', newToken, { expires: 7, sameSite: 'strict' });
        
        // Set axios default header
        axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
        
        setToken(newToken);
        setUser(userData);
        
        return { 
          success: true, 
          user: userData, 
          needsProfile: needsProfile || false 
        };
      }
      
      return { 
        success: false, 
        message: response.data.message,
        linkAccount: response.data.linkAccount,
        configurationRequired: response.data.configurationRequired
      };
    } catch (error) {
      const message = error.response?.data?.message || 'Google login failed. Please try again.';
      const configurationRequired = error.response?.data?.configurationRequired || false;
      return { success: false, message, configurationRequired };
    }
  };

  const updateProfile = async (profileData) => {
    try {
      const response = await axios.put('/api/auth/profile', profileData);
      
      if (response.data.success) {
        setUser(response.data.user);
        return { success: true, message: response.data.message };
      }
      
      return { success: false, message: response.data.message };
    } catch (error) {
      const message = error.response?.data?.message || 'Profile update failed.';
      return { success: false, message };
    }
  };

  const logout = () => {
    // Clear token from cookies
    Cookies.remove('auth_token');
    
    // Clear axios default header
    delete axios.defaults.headers.common['Authorization'];
    
    setToken(null);
    setUser(null);
  };

  const isAuthenticated = () => {
    return !!user && !!token;
  };

  const value = {
    user,
    token,
    loading,
    login,
    signup,
    googleLogin,
    updateProfile,
    logout,
    isAuthenticated
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};