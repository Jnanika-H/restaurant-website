import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, ChefHat, Utensils, Wine } from 'lucide-react';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { toast } from 'sonner';

export default function Login() {
  const navigate = useNavigate();
  const { login, googleLogin, isAuthenticated } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [googleConfigured, setGoogleConfigured] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const googleClientId = process.env.REACT_APP_GOOGLE_CLIENT_ID;

  // Check configuration status
  useEffect(() => {
    const checkConfiguration = async () => {
      try {
        // Check Google OAuth status
        const googleResponse = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/auth/google/status`);
        const googleData = await googleResponse.json();
        setGoogleConfigured(googleData.configured);
      } catch (error) {
        console.error('Failed to check configuration:', error);
      }
    };

    checkConfiguration();
  }, []);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated()) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await login(formData.email, formData.password);
      
      if (result.success) {
        toast.success('Welcome back! Login successful.');
        navigate('/', { replace: true });
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    setGoogleLoading(true);
    
    try {
      const result = await googleLogin({
        idToken: credentialResponse.credential
      });
      
      if (result.success) {
        toast.success('Google login successful!');
        if (result.needsProfile) {
          navigate('/complete-profile');
        } else {
          navigate('/');
        }
      } else if (result.linkAccount) {
        toast.error(result.message);
        // Could implement account linking flow here
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error('Google login failed. Please try again.');
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleGoogleError = () => {
    toast.error('Google login was cancelled or failed');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2D2424] via-[#3D2F2A] to-[#2D2424] flex items-center justify-center p-4">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 opacity-5">
          <ChefHat className="w-32 h-32 text-[#C05621]" />
        </div>
        <div className="absolute bottom-20 right-20 opacity-5">
          <Utensils className="w-28 h-28 text-[#D97706]" />
        </div>
        <div className="absolute top-1/2 left-10 opacity-5">
          <Wine className="w-24 h-24 text-[#C05621]" />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Login Card */}
        <div className="bg-[#FDFBF7] rounded-3xl shadow-2xl p-8 border border-[#E2D9D0]">
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex justify-center mb-4"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#C05621] to-[#D97706] rounded-full flex items-center justify-center">
                <ChefHat className="w-8 h-8 text-white" />
              </div>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="font-serif text-3xl font-bold text-[#2D2424] mb-2"
            >
              Welcome Back
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-[#5C5454] font-medium"
            >
              Sign in to your Urban Plate account
            </motion.p>
          </div>

          {/* Login Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-[#2D2424] font-medium">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#5C5454]" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter your email"
                  className="pl-10 h-12 border-[#E2D9D0] focus:border-[#C05621] focus:ring-[#C05621] bg-white"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-[#2D2424] font-medium">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#5C5454]" />
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Enter your password"
                  className="pl-10 pr-10 h-12 border-[#E2D9D0] focus:border-[#C05621] focus:ring-[#C05621] bg-white"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#5C5454] hover:text-[#C05621] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <Link
                to="/forgot-password"
                className="text-[#C05621] hover:text-[#D97706] font-medium text-sm transition-colors"
              >
                Forgot your password?
              </Link>
            </div>

            {/* Login Button */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-gradient-to-r from-[#C05621] to-[#D97706] hover:from-[#A04A1C] hover:to-[#B8660A] text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Signing In...
                </div>
              ) : (
                'Sign In'
              )}
            </Button>
          </motion.form>

          {/* Divider */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="my-6 flex items-center"
          >
            <div className="flex-1 border-t border-[#E2D9D0]" />
            <span className="px-4 text-[#5C5454] text-sm font-medium">or continue with</span>
            <div className="flex-1 border-t border-[#E2D9D0]" />
          </motion.div>

          {/* Google Login */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            {googleConfigured && googleClientId && googleClientId !== 'YOUR_GOOGLE_CLIENT_ID' ? (
              <GoogleOAuthProvider clientId={googleClientId}>
                <div className="w-full">
                  <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={handleGoogleError}
                    useOneTap={false}
                    theme="outline"
                    size="large"
                    width="100%"
                    text="continue_with"
                    shape="rectangular"
                  />
                </div>
              </GoogleOAuthProvider>
            ) : (
              <div className="w-full p-4 border-2 border-dashed border-[#E2D9D0] rounded-xl text-center">
                <p className="text-[#5C5454] text-sm mb-2">Google OAuth Not Configured</p>
                <p className="text-[#5C5454] text-xs">
                  Restaurant owner needs to configure Google OAuth credentials
                </p>
              </div>
            )}
          </motion.div>

          {/* Sign Up Link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="mt-8 text-center"
          >
            <p className="text-[#5C5454]">
              Don't have an account?{' '}
              <Link
                to="/signup"
                className="text-[#C05621] hover:text-[#D97706] font-semibold transition-colors"
              >
                Create Account
              </Link>
            </p>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="text-center mt-6"
        >
          <p className="text-[#FDFBF7] text-sm opacity-75">
            © 2024 Urban Plate. All rights reserved.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}