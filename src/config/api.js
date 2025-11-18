// API Configuration
// Use relative URLs in development (proxy) and full URLs in production
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? (process.env.REACT_APP_API_URL || 'http://localhost:5000')
  : '';

export const API_ENDPOINTS = {
  LOGIN: `${API_BASE_URL}/api/login`,
  BANK_PARTNERS: `${API_BASE_URL}/api/bank-partners`,
  USERS: `${API_BASE_URL}/api/users`,
  USER_ROLES: `${API_BASE_URL}/api/user-roles`,
  USER_TYPES: `${API_BASE_URL}/api/user-types`,
  CITIES: `${API_BASE_URL}/api/cities`,
  STATES: `${API_BASE_URL}/api/states`,
  AGENT_REQUEST: `${API_BASE_URL}/api/agent-request`,
  AGENT_REQUESTS: `${API_BASE_URL}/api/agent-requests`,
  LOAN_APPLICATION: `${API_BASE_URL}/api/loan-application`,
  LOAN_APPLICATIONS: `${API_BASE_URL}/api/loan-applications`,
  CMS: `${API_BASE_URL}/api/cms`
};

export default API_BASE_URL;
