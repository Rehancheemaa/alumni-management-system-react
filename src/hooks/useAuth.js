import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth as useAuthContext } from '../context/AuthContext';

export const useAuth = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, login: contextLogin, logout: contextLogout, register: contextRegister } = useAuthContext();

  // Check if user is authenticated
  const isAuthenticated = !!user;

  // Check if user has specific role
  const hasRole = useCallback((role) => {
    return user?.role === role;
  }, [user]);

  // Login function
  const login = useCallback(async (email, password) => {
    try {
      setLoading(true);
      setError(null);
      await contextLogin(email, password);
      
      // Redirect to the intended page or home
      const from = location.state?.from?.pathname || '/';
      navigate(from);
    } catch (err) {
      setError(err.message || 'Failed to login');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [contextLogin, navigate, location.state]);

  // Logout function
  const logout = useCallback(async () => {
    try {
      setLoading(true);
      await contextLogout();
      navigate('/login');
    } catch (err) {
      setError(err.message || 'Failed to logout');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [contextLogout, navigate]);

  // Register function
  const register = useCallback(async (userData) => {
    try {
      setLoading(true);
      setError(null);
      await contextRegister(userData);
      // After successful registration, redirect to login or dashboard
      navigate('/login', { state: { message: 'Registration successful! Please login.' } });
    } catch (err) {
      setError(err.message || 'Registration failed');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [contextRegister, navigate]);

  // Reset password function
  const resetPassword = useCallback(async (email) => {
    try {
      setLoading(true);
      setError(null);
      // Implement password reset logic here
      // await authApi.resetPassword(email);
      return true;
    } catch (err) {
      setError(err.message || 'Failed to reset password');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    user,
    isAuthenticated,
    hasRole,
    loading,
    error,
    login,
    logout,
    register,
    resetPassword,
    clearError
  };
};

export default useAuth;