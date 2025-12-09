import axios from 'axios';
import { API_BASE_URL } from '../config';

// Create axios instance with base URL and default headers
const api = axios.create({
  baseURL: `${API_BASE_URL}/api/jobs`,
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

const jobApi = {
  // Get all jobs (with optional filters)
  getAll: async (filters = {}) => {
    try {
      const response = await api.get('/', { params: filters });
      return response.data;
    } catch (error) {
      console.error('Error fetching jobs:', error);
      throw error;
    }
  },

  // Get featured jobs
  getFeatured: async (limit = 5) => {
    try {
      const response = await api.get('/featured', { params: { limit } });
      return response.data;
    } catch (error) {
      console.error('Error fetching featured jobs:', error);
      throw error;
    }
  },

  // Get single job by ID
  getById: async (id) => {
    try {
      const response = await api.get(`/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching job with ID ${id}:`, error);
      throw error;
    }
  },

  // Create new job (employer/admin only)
  create: async (jobData) => {
    try {
      const response = await api.post('/', jobData);
      return response.data;
    } catch (error) {
      console.error('Error creating job:', error);
      throw error;
    }
  },

  // Update job
  update: async (id, updates) => {
    try {
      const response = await api.patch(`/${id}`, updates);
      return response.data;
    } catch (error) {
      console.error(`Error updating job with ID ${id}:`, error);
      throw error;
    }
  },

  // Delete job (employer/admin only)
  delete: async (id) => {
    try {
      const response = await api.delete(`/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting job with ID ${id}:`, error);
      throw error;
    }
  },

  // Apply for a job
  apply: async (jobId, applicationData) => {
    try {
      const formData = new FormData();
      
      // Append all fields to formData
      Object.keys(applicationData).forEach(key => {
        if (key === 'resume' || key === 'coverLetter') {
          formData.append(key, applicationData[key]);
        } else {
          formData.append(key, applicationData[key]);
        }
      });
      
      const response = await api.post(`/${jobId}/apply`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      return response.data;
    } catch (error) {
      console.error(`Error applying for job ${jobId}:`, error);
      throw error;
    }
  },

  // Get job applications (employer/admin only)
  getApplications: async (jobId) => {
    try {
      const response = await api.get(`/${jobId}/applications`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching applications for job ${jobId}:`, error);
      throw error;
    }
  },

  // Get jobs posted by current employer
  getMyPostedJobs: async () => {
    try {
      const response = await api.get('/my-jobs');
      return response.data;
    } catch (error) {
      console.error('Error fetching my posted jobs:', error);
      throw error;
    }
  },

  // Search jobs by keyword, location, etc.
  search: async (query) => {
    try {
      const response = await api.get('/search', { params: { q: query } });
      return response.data;
    } catch (error) {
      console.error('Error searching jobs:', error);
      throw error;
    }
  },

  // Get job categories
  getCategories: async () => {
    try {
      const response = await api.get('/categories');
      return response.data;
    } catch (error) {
      console.error('Error fetching job categories:', error);
      throw error;
    }
  },

  // Update application status (employer/admin only)
  updateApplicationStatus: async (jobId, applicationId, status) => {
    try {
      const response = await api.patch(`/${jobId}/applications/${applicationId}`, { status });
      return response.data;
    } catch (error) {
      console.error(`Error updating application status for ${applicationId}:`, error);
      throw error;
    }
  },
};

export default jobApi;