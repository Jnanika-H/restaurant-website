import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, ChefHat, Utensils, Wine } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { toast } from 'sonner';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email.trim()) {
      toast.error('Please enter your email address');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setLoading(true);

    try {
      // In a real implementation, you would call your password reset API
      // For demo purposes, we'll simulate the process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSent(true);
      toast.success('Password reset instructions sent to your email');
    } catch (error) {
      toast.error('Failed to send reset instructions. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2D2424] via-[#3D2F2A] to-[#2D2424] flex items-center justify-center p-4">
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
        <div className="bg-[#FDFBF7] rounded-3xl shadow-2xl p-8 border border-[#E2D9D0]">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-[#5C5454] hover:text-[#C05621] transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Sign In
          </Link>

          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex justify-center mb-4"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#C05621] to-[#D97706] rounded-full flex items-center justify-center">
                <Mail className="w-8 h-8 text-white" />
              </div>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="font-serif text-3xl font-bold text-[#2D2424] mb-2"
            >
              {sent ? 'Check Your Email' : 'Forgot Password?'}
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-[#5C5454] font-medium"
            >
              {sent 
                ? "We've sent password reset instructions to your email address."
                : "Enter your email address and we'll send you instructions to reset your password."
              }
            </motion.p>
          </div>

          {!sent ? (
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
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
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="pl-10 h-12 border-[#E2D9D0] focus:border-[#C05621] focus:ring-[#C05621] bg-white"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-gradient-to-r from-[#C05621] to-[#D97706] hover:from-[#A04A1C] hover:to-[#B8660A] text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Sending Instructions...
                  </div>
                ) : (
                  'Send Reset Instructions'
                )}
              </Button>
            </motion.form>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="space-y-6"
            >
              <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
                <p className="text-green-800 text-sm text-center">
                  If an account with <strong>{email}</strong> exists, you'll receive password reset instructions shortly.
                </p>
              </div>

              <div className="space-y-4">
                <Button
                  onClick={() => {
                    setSent(false);
                    setEmail('');
                  }}
                  variant="outline"
                  className="w-full h-12 border-[#E2D9D0] hover:border-[#C05621] hover:bg-[#F5F2EB] text-[#2D2424] font-semibold rounded-xl transition-all duration-300"
                >
                  Try Different Email
                </Button>

                <Link to="/login" className="block">
                  <Button className="w-full h-12 bg-gradient-to-r from-[#C05621] to-[#D97706] hover:from-[#A04A1C] hover:to-[#B8660A] text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl">
                    Back to Sign In
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}

          {!sent && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="mt-6 p-4 bg-[#F5F2EB] rounded-xl border border-[#E2D9D0]"
            >
              <p className="text-[#5C5454] text-sm text-center">
                Remember your password?{' '}
                <Link
                  to="/login"
                  className="text-[#C05621] hover:text-[#D97706] font-semibold transition-colors"
                >
                  Sign In
                </Link>
              </p>
            </motion.div>
          )}
        </div>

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