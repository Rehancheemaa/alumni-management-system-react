/**
 * Validation utility functions for form validation and data integrity
 */

// Email validation
const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

// Password strength validation
const validatePassword = (password) => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number, 1 special character
  const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])(?=.{8,})/;
  return re.test(password);
};

// Required field validation
const required = (value) => {
  if (Array.isArray(value)) {
    return value.length > 0 ? undefined : 'This field is required';
  }
  return value ? undefined : 'This field is required';
};

// Minimum length validation
const minLength = (min) => (value) => {
  return value && value.length < min 
    ? `Must be at least ${min} characters` 
    : undefined;
};

// Maximum length validation
const maxLength = (max) => (value) => {
  return value && value.length > max 
    ? `Must be ${max} characters or less` 
    : undefined;
};

// Number range validation
const numberRange = (min, max) => (value) => {
  const num = Number(value);
  if (isNaN(num)) return 'Must be a number';
  return num < min || num > max 
    ? `Must be between ${min} and ${max}` 
    : undefined;
};

// URL validation
const validateUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch (_) {
    return false;
  }
};

// Phone number validation (basic)
const validatePhone = (phone) => {
  const re = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,3}[-\s.]?[0-9]{1,4}[-\s.]?[0-9]{1,4}$/;
  return re.test(phone);
};

// Date validation (not in the future)
const validatePastDate = (date) => {
  const inputDate = new Date(date);
  const today = new Date();
  return inputDate <= today;
};

// Date range validation
const validateDateRange = (startDate, endDate) => {
  if (!startDate || !endDate) return true;
  return new Date(startDate) <= new Date(endDate);
};

// File type validation
const validateFileType = (file, allowedTypes) => {
  if (!file) return true;
  return allowedTypes.includes(file.type);
};

// File size validation (in bytes)
const validateFileSize = (file, maxSize) => {
  if (!file) return true;
  return file.size <= maxSize;
};

// Combine multiple validators
const composeValidators = (...validators) => (value) => {
  return validators.reduce((error, validator) => {
    return error || validator(value);
  }, undefined);
};

// Conditional validation
const conditionalValidation = (condition, validator) => (value, allValues) => {
  return condition(allValues) ? validator(value) : undefined;
};

// Match field validation (for password confirmation)
const matchField = (fieldName, message) => (value, allValues) => {
  return value === allValues[fieldName] ? undefined : (message || 'Fields do not match');
};

export {
  validateEmail,
  validatePassword,
  required,
  minLength,
  maxLength,
  numberRange,
  validateUrl,
  validatePhone,
  validatePastDate,
  validateDateRange,
  validateFileType,
  validateFileSize,
  composeValidators,
  conditionalValidation,
  matchField
};