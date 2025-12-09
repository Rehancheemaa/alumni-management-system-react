import axios from 'axios';
import { API_BASE_URL } from '../config';

// Create axios instance with base URL and default headers
const api = axios.create({
  baseURL: `${API_BASE_URL}/api/alumni`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response) {
      // Handle specific status codes
      if (error.response.status === 401) {
        // Handle unauthorized access (e.g., redirect to login)
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
      return Promise.reject(error.response.data);
    }
    return Promise.reject({ message: 'Network error. Please check your connection.' });
  }
);

const alumniApi = {
  // Get all alumni (with optional filters)
  getAll: async (filters = {}) => {
    try {
      const response = await api.get('/', { params: filters });
      return response.data;
    } catch (error) {
      console.error('Error fetching alumni:', error);
      throw error;
    }
  },

  // Get single alumni by ID
  getById: async (id) => {
    try {
      const response = await api.get(`/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching alumni with ID ${id}:`, error);
      throw error;
    }
  },

  // Create new alumni profile (admin only)
  create: async (alumniData) => {
    try {
      const response = await api.post('/', alumniData);
      return response.data;
    } catch (error) {
      console.error('Error creating alumni profile:', error);
      throw error;
    }
  },

  // Update alumni profile
  update: async (id, updates) => {
    try {
      const response = await api.patch(`/${id}`, updates);
      return response.data;
    } catch (error) {
      console.error(`Error updating alumni with ID ${id}:`, error);
      throw error;
    }
  },

  // Delete alumni (admin only)
  delete: async (id) => {
    try {
      const response = await api.delete(`/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting alumni with ID ${id}:`, error);
      throw error;
    }
  },

  // Search alumni by name, skills, company, etc.
  search: async (query) => {
    try {
      const response = await api.get('/search', { params: { q: query } });
      return response.data;
    } catch (error) {
      console.error('Error searching alumni:', error);
      throw error;
    }
  },

  // Get alumni by graduation year
  getByGraduationYear: async (year) => {
    try {
      const response = await api.get('/year', { params: { year } });
      return response.data;
    } catch (error) {
      console.error(`Error fetching alumni for year ${year}:`, error);
      throw error;
    }
  },

  // Update alumni profile picture
  updateProfilePicture: async (id, imageFile) => {
    try {
      const formData = new FormData();
      formData.append('profileImage', imageFile);
      
      const response = await api.post(`/${id}/profile-picture`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      return response.data;
    } catch (error) {
      console.error('Error updating profile picture:', error);
      throw error;
    }
  },
};

export default alumniApi;