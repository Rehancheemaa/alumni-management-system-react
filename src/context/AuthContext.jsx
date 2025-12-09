import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  login as authLogin, 
  logout as authLogout, 
  register as authRegister, 
  getCurrentUser,
  isAuthenticated
} from '../services/authService';
import { STORAGE_KEYS } from '../config/constants';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Check if user is logged in on initial load
  useEffect(() => {
    const checkAuth = async () => {
      try {
        if (isAuthenticated()) {
          const currentUser = await getCurrentUser();
          setUser({
            uid: currentUser.uid,
            email: currentUser.email,
            displayName: currentUser.displayName,
            emailVerified: currentUser.emailVerified,
            // Add any additional user properties you need
          });
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Login function
  const login = async (email, password) => {
    try {
      const { user: userData } = await authLogin(email, password);
      setUser({
        uid: userData.uid,
        email: userData.email,
        displayName: userData.displayName,
        emailVerified: userData.emailVerified,
      });
      return userData;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  // Logout function
  const logout = async () => {
    try {
      await authLogout();
    } catch (error) {
      console.error('Logout failed:', error);
      throw error;
    } finally {
      setUser(null);
      navigate('/login');
    }
  };

  // Register function
  const register = async (userData) => {
    try {
      const { user: newUser } = await authRegister(userData);
      // After registration, you might want to update the user profile with additional data
      return newUser;
    } catch (error) {
      console.error('Registration failed:', error);
      throw error;
    }
  };

  // Update user data
  const updateUser = (userData) => {
    setUser(prev => ({
      ...prev,
      ...userData
    }));
  };

  const value = {
    user,
    loading,
    login,
    logout,
    register,
    updateUser,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin'
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;