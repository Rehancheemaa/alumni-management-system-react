import axios from 'axios';
import { API_BASE_URL } from '../config';

// Create axios instance with base URL and default headers
const api = axios.create({
  baseURL: `${API_BASE_URL}/api/events`,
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

const eventApi = {
  // Get all events (with optional filters)
  getAll: async (filters = {}) => {
    try {
      const response = await api.get('/', { params: filters });
      return response.data;
    } catch (error) {
      console.error('Error fetching events:', error);
      throw error;
    }
  },

  // Get upcoming events
  getUpcoming: async (limit = 5) => {
    try {
      const response = await api.get('/upcoming', { params: { limit } });
      return response.data;
    } catch (error) {
      console.error('Error fetching upcoming events:', error);
      throw error;
    }
  },

  // Get single event by ID
  getById: async (id) => {
    try {
      const response = await api.get(`/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching event with ID ${id}:`, error);
      throw error;
    }
  },

  // Create new event (admin only)
  create: async (eventData) => {
    try {
      const response = await api.post('/', eventData);
      return response.data;
    } catch (error) {
      console.error('Error creating event:', error);
      throw error;
    }
  },

  // Update event
  update: async (id, updates) => {
    try {
      const response = await api.patch(`/${id}`, updates);
      return response.data;
    } catch (error) {
      console.error(`Error updating event with ID ${id}:`, error);
      throw error;
    }
  },

  // Delete event (admin only)
  delete: async (id) => {
    try {
      const response = await api.delete(`/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting event with ID ${id}:`, error);
      throw error;
    }
  },

  // Register for an event
  register: async (eventId, userId) => {
    try {
      const response = await api.post(`/${eventId}/register`, { userId });
      return response.data;
    } catch (error) {
      console.error(`Error registering for event ${eventId}:`, error);
      throw error;
    }
  },

  // Unregister from an event
  unregister: async (eventId, userId) => {
    try {
      const response = await api.delete(`/${eventId}/register/${userId}`);
      return response.data;
    } catch (error) {
      console.error(`Error unregistering from event ${eventId}:`, error);
      throw error;
    }
  },

  // Get event attendees
  getAttendees: async (eventId) => {
    try {
      const response = await api.get(`/${eventId}/attendees`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching attendees for event ${eventId}:`, error);
      throw error;
    }
  },

  // Upload event image
  uploadImage: async (eventId, imageFile) => {
    try {
      const formData = new FormData();
      formData.append('eventImage', imageFile);
      
      const response = await api.post(`/${eventId}/image`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      return response.data;
    } catch (error) {
      console.error('Error uploading event image:', error);
      throw error;
    }
  },
};

export default eventApi;