import axios from 'axios';
import { API_ENDPOINTS } from '../config/constants';
import authService from './authService';

const alumniService = {
  // Get all alumni (with optional filters)
  getAllAlumni: async (filters = {}) => {
    try {
      const response = await axios.get(API_ENDPOINTS.ALUMNI.BASE, { 
        params: filters,
        headers: await getAuthHeader()
      });
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  },

  // Get alumni by ID
  getAlumniById: async (id) => {
    try {
      const response = await axios.get(API_ENDPOINTS.ALUMNI.PROFILE(id), {
        headers: await getAuthHeader()
      });
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  },

  // Create or update alumni profile
  saveAlumniProfile: async (profileData, id = null) => {
    try {
      let response;
      if (id) {
        // Update existing profile
        response = await axios.put(
          API_ENDPOINTS.ALUMNI.PROFILE(id),
          profileData,
          { headers: await getAuthHeader() }
        );
      } else {
        // Create new profile
        response = await axios.post(
          API_ENDPOINTS.ALUMNI.BASE,
          profileData,
          { headers: await getAuthHeader() }
        );
      }
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  },

  // Delete alumni profile (admin only)
  deleteAlumni: async (id) => {
    try {
      await axios.delete(API_ENDPOINTS.ALUMNI.PROFILE(id), {
        headers: await getAuthHeader()
      });
    } catch (error) {
      handleApiError(error);
    }
  },

  // Search alumni
  searchAlumni: async (query, filters = {}) => {
    try {
      const response = await axios.get(API_ENDPOINTS.ALUMNI.SEARCH, {
        params: { q: query, ...filters },
        headers: await getAuthHeader()
      });
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  },

  // Experience related methods
  addExperience: async (alumniId, experience) => {
    try {
      const response = await axios.post(
        API_ENDPOINTS.ALUMNI.EXPERIENCE(alumniId),
        experience,
        { headers: await getAuthHeader() }
      );
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  },

  updateExperience: async (alumniId, experienceId, updates) => {
    try {
      const response = await axios.put(
        `${API_ENDPOINTS.ALUMNI.EXPERIENCE(alumniId)}/${experienceId}`,
        updates,
        { headers: await getAuthHeader() }
      );
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  },

  deleteExperience: async (alumniId, experienceId) => {
    try {
      await axios.delete(
        `${API_ENDPOINTS.ALUMNI.EXPERIENCE(alumniId)}/${experienceId}`,
        { headers: await getAuthHeader() }
      );
    } catch (error) {
      handleApiError(error);
    }
  },

  // Education related methods
  addEducation: async (alumniId, education) => {
    try {
      const response = await axios.post(
        API_ENDPOINTS.ALUMNI.EDUCATION(alumniId),
        education,
        { headers: await getAuthHeader() }
      );
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  },

  updateEducation: async (alumniId, educationId, updates) => {
    try {
      const response = await axios.put(
        `${API_ENDPOINTS.ALUMNI.EDUCATION(alumniId)}/${educationId}`,
        updates,
        { headers: await getAuthHeader() }
      );
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  },

  deleteEducation: async (alumniId, educationId) => {
    try {
      await axios.delete(
        `${API_ENDPOINTS.ALUMNI.EDUCATION(alumniId)}/${educationId}`,
        { headers: await getAuthHeader() }
      );
    } catch (error) {
      handleApiError(error);
    }
  },

  // Upload profile picture
  uploadProfilePicture: async (alumniId, file) => {
    try {
      const formData = new FormData();
      formData.append('profilePicture', file);
      
      const response = await axios.post(
        `${API_ENDPOINTS.ALUMNI.PROFILE(alumniId)}/picture`,
        formData,
        {
          headers: {
            ...(await getAuthHeader()),
            'Content-Type': 'multipart/form-data'
          }
        }
      );
      return response.data;
    } catch (error) {
      handleApiError(error);
    }
  }
};

// Helper function to get auth header
const getAuthHeader = async () => {
  const token = await authService.getAuthToken();
  return {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  };
};

// Helper function to handle API errors
const handleApiError = (error) => {
  if (error.response) {
    // The request was made and the server responded with a status code
    // that falls out of the range of 2xx
    const { status, data } = error.response;
    
    if (status === 401) {
      // Unauthorized - redirect to login
      authService.logout();
      window.location.href = '/login';
    }
    
    throw new Error(data.message || 'An error occurred');
  } else if (error.request) {
    // The request was made but no response was received
    throw new Error('No response from server. Please check your connection.');
  } else {
    // Something happened in setting up the request
    throw new Error(error.message || 'An error occurred');
  }
};

export default alumniService;