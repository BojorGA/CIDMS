// frontend/src/utils/config.js
export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const APP_NAME = 'CRM System';
export const APP_VERSION = '1.0.0';

// Case statuses
export const CASE_STATUSES = {
  OPEN: 'open',
  IN_PROGRESS: 'in-progress',
  RESOLVED: 'resolved',
  CLOSED: 'closed'
};

// Case priorities
export const CASE_PRIORITIES = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical'
};

// Case categories
export const CASE_CATEGORIES = {
  TECHNICAL: 'technical',
  BILLING: 'billing',
  SUPPORT: 'support',
  FEATURE: 'feature',
  BUG: 'bug',
  OTHER: 'other'
};

// Helper function to validate ObjectId
export const isValidObjectId = (id) => {
  return /^[0-9a-fA-F]{24}$/.test(id);
};

// Helper function to clean data
export const cleanData = (data) => {
  const clean = { ...data };
  Object.keys(clean).forEach(key => {
    if (clean[key] === '' || clean[key] === null || clean[key] === undefined) {
      delete clean[key];
    }
  });
  return clean;
};