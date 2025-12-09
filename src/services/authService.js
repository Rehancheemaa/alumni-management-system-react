import axios from 'axios';
import { API_ENDPOINTS, STORAGE_KEYS } from '../config/constants';
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../config/firebaseConfig';

// Login with email and password
export const login = async ({ email, password }) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error) {
    console.error("Firebase login error:", error.code, error.message);
    throw error; // Pass Firebase error to caller
  }
};

// Register new user
export const register  = async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    console.log("Registered user:", userCredential.user);
  } catch (error) {
    console.error(error.code, error.message);
  }
};

// Logout user
export const logout = async () => {
  try {
    await auth.signOut();
    clearAuthData();
  } catch (error) {
    console.error('Logout error:', error);
    throw error;
  }
};

// Forgot password
export const forgotPassword = async (email) => {
  try {
    await auth.sendPasswordResetEmail(email);
  } catch (error) {
    console.error('Forgot password error:', error);
    throw error;
  }
};

// Reset password
export const resetPassword = async (token, newPassword) => {
  try {
    // Implementation depends on your password reset flow
  } catch (error) {
    console.error('Reset password error:', error);
    throw error;
  }
};

// Get current user
export const getCurrentUser = () => {
  return new Promise((resolve, reject) => {
    const unsubscribe = auth.onAuthStateChanged(
      (user) => {
        unsubscribe();
        resolve(user);
      },
      (error) => {
        console.error('Get current user error:', error);
        reject(error);
      }
    );
  });
};

// Get auth token
export const getAuthToken = async () => {
  const user = auth.currentUser;
  if (user) {
    return user.getIdToken();
  }
  return null;
};

// Check if user is authenticated
export const isAuthenticated = () => {
  return !!auth.currentUser;
};

// Check if user has specific role
export const hasRole = (user, role) => {
  return user?.roles?.includes(role);
};

// Clear authentication data
export const clearAuthData = () => {
  localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USER);
};

// Update user profile
export const updateProfile = async (profileData) => {
  try {
    const user = auth.currentUser;
    if (!user) throw new Error('No authenticated user');
    await user.updateProfile(profileData);
    return { success: true };
  } catch (error) {
    console.error('Update profile error:', error);
    throw error;
  }
};

// Change password
export const changePassword = async (currentPassword, newPassword) => {
  try {
    const user = auth.currentUser;
    if (!user || !user.email) throw new Error('No authenticated user');
    const credential = await signInWithEmailAndPassword(auth, user.email, currentPassword);
    await credential.user.updatePassword(newPassword);
    return { success: true };
  } catch (error) {
    console.error('Change password error:', error);
    throw error;
  }
};

// Set up axios interceptors for token refresh
export const setupAxiosInterceptors = (onUnauthenticated) => {
  const onRequest = async (config) => {
    const token = await auth.currentUser?.getIdToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  };

  const onResponse = (response) => response;

  const onResponseError = async (error) => {
    if (error.response?.status === 401) {
      onUnauthenticated?.();
    }
    return Promise.reject(error);
  };

  const interceptor = axios.interceptors.response.use(
    onResponse,
    onResponseError
  );

  axios.interceptors.request.use(onRequest, (error) => Promise.reject(error));

  return () => {
    axios.interceptors.response.eject(interceptor);
  };
};