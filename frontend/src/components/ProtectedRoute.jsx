import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#2D2424] via-[#3D2F2A] to-[#2D2424] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#C05621] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[#FDFBF7] text-lg font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated()) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;