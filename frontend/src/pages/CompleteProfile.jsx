import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, ChefHat, Utensils, Wine } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { toast } from 'sonner';

export default function CompleteProfile() {
  const navigate = useNavigate();
  const { user, updateProfile, isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');

  // Redirect if not authenticated or profile is already complete
  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/login', { replace: true });
    } else if (user?.phoneNumber) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!phoneNumber.trim()) {
      setError('Phone number is required');
      return;
    }

    if (!/^\+?[\d\s\-\(\)]+$/.test(phoneNumber)) {
      setError('Please enter a valid phone number');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await updateProfile({
        phoneNumber: phoneNumber.trim()
      });
      
      if (result.success) {
        toast.success('Profile completed successfully!');
        navigate('/', { replace: true });
      } else {
        setError(result.message);
      }
    } catch (error) {
      setError('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSkip = () => {
    navigate('/', { replace: true });
  };

  if (!user) {
    return null; // Loading or redirecting
  }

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
        {/* Complete Profile Card */}
        <div className="bg-[#FDFBF7] rounded-3xl shadow-2xl p-8 border border-[#E2D9D0]">
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex justify-center mb-4"
            >
              {user.profileImage ? (
                <img
                  src={user.profileImage}
                  alt={user.fullName}
                  className="w-16 h-16 rounded-full border-4 border-[#C05621]"
                />
              ) : (
                <div className="w-16 h-16 bg-gradient-to-br from-[#C05621] to-[#D97706] rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">
                    {user.fullName?.charAt(0)?.toUpperCase()}
                  </span>
                </div>
              )}
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="font-serif text-3xl font-bold text-[#2D2424] mb-2"
            >
              Welcome, {user.fullName?.split(' ')[0]}!
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-[#5C5454] font-medium"
            >
              Complete your profile to get started
            </motion.p>
          </div>

          {/* Profile Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {/* Phone Number Field */}
            <div className="space-y-2">
              <Label htmlFor="phoneNumber" className="text-[#2D2424] font-medium">
                Phone Number
              </Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#5C5454]" />
                <Input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => {
                    setPhoneNumber(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter your phone number"
                  className={`pl-10 h-12 border-[#E2D9D0] focus:border-[#C05621] focus:ring-[#C05621] bg-white ${
                    error ? 'border-red-500' : ''
                  }`}
                  required
                />
              </div>
              {error && (
                <p className="text-red-500 text-sm">{error}</p>
              )}
              <p className="text-[#5C5454] text-sm">
                We'll use this to contact you about your orders and reservations.
              </p>
            </div>

            {/* Complete Profile Button */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-gradient-to-r from-[#C05621] to-[#D97706] hover:from-[#A04A1C] hover:to-[#B8660A] text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Completing Profile...
                </div>
              ) : (
                'Complete Profile'
              )}
            </Button>

            {/* Skip Button */}
            <Button
              type="button"
              onClick={handleSkip}
              variant="outline"
              className="w-full h-12 border-[#E2D9D0] hover:border-[#C05621] hover:bg-[#F5F2EB] text-[#2D2424] font-semibold rounded-xl transition-all duration-300"
            >
              Skip for Now
            </Button>
          </motion.form>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="mt-6 p-4 bg-[#F5F2EB] rounded-xl border border-[#E2D9D0]"
          >
            <p className="text-[#5C5454] text-sm text-center">
              You can always update your profile information later in your account settings.
            </p>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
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