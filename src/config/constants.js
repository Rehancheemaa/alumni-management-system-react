// User Roles
export const ROLES = {
  ADMIN: 'admin',
  ALUMNI: 'alumni',
  FACULTY: 'faculty',
  STUDENT: 'student',
  GUEST: 'guest'
};

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REFRESH_TOKEN: '/auth/refresh-token',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    ME: '/auth/me'
  },
  ALUMNI: {
    BASE: '/alumni',
    SEARCH: '/alumni/search',
    PROFILE: (id) => `/alumni/${id}`,
    EXPERIENCE: (id) => `/alumni/${id}/experience`,
    EDUCATION: (id) => `/alumni/${id}/education`
  },
  EVENTS: {
    BASE: '/events',
    UPCOMING: '/events/upcoming',
    REGISTER: (id) => `/events/${id}/register`,
    ATTENDEES: (id) => `/events/${id}/attendees`
  },
  JOBS: {
    BASE: '/jobs',
    APPLY: (id) => `/jobs/${id}/apply`,
    APPLICATIONS: (id) => `/jobs/${id}/applications`,
    MY_JOBS: '/jobs/my-jobs',
    CATEGORIES: '/jobs/categories'
  }
};

// Application Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',
  EDIT_PROFILE: '/profile/edit',
  ALUMNI: '/alumni',
  ALUMNI_PROFILE: (id) => `/alumni/${id}`,
  EVENTS: '/events',
  EVENT_DETAIL: (id) => `/events/${id}`,
  JOBS: '/jobs',
  JOB_DETAIL: (id) => `/jobs/${id}`,
  POST_JOB: '/jobs/post',
  ADMIN: {
    DASHBOARD: '/admin',
    USERS: '/admin/users',
    EVENTS: '/admin/events',
    JOBS: '/admin/jobs',
    REPORTS: '/admin/reports'
  }
};

// Form Validation Rules
export const VALIDATION_RULES = {
  EMAIL: {
    required: 'Email is required',
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
      message: 'Invalid email address'
    }
  },
  PASSWORD: {
    required: 'Password is required',
    minLength: {
      value: 8,
      message: 'Password must be at least 8 characters'
    },
    maxLength: {
      value: 30,
      message: 'Password must be less than 30 characters'
    }
  },
  REQUIRED: (field) => ({
    required: `${field} is required`
  })
};

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  REFRESH_TOKEN: 'refresh_token',
  USER: 'user',
  THEME: 'theme',
  REDIRECT_PATH: 'redirect_path'
};

// Date & Time Formats
export const DATE_FORMATS = {
  DATE: 'MMMM d, yyyy',
  DATE_TIME: 'MMMM d, yyyy h:mm a',
  TIME: 'h:mm a',
  ISO: 'yyyy-MM-dd',
  SHORT_DATE: 'MM/dd/yyyy'
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  LIMIT_OPTIONS: [5, 10, 25, 50, 100]
};

// File Upload
export const FILE_UPLOAD = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'],
  MAX_FILES: 5
};

export default {
  ROLES,
  API_ENDPOINTS,
  ROUTES,
  VALIDATION_RULES,
  STORAGE_KEYS,
  DATE_FORMATS,
  PAGINATION,
  FILE_UPLOAD
};