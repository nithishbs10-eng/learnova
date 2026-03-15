/**
 * Learnova API Wrapper - PRODUCTION MODE
 * Connects to the real backend server.
 */
const api = (function() {
  const BASE_URL = '/api';
  const SESSION_KEY = 'ln_token';

  const fetchWithAuth = async (url, options = {}) => {
    const token = localStorage.getItem(SESSION_KEY);
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const response = await fetch(`${BASE_URL}${url}`, { ...options, headers });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }
    return data;
  };

  return {
    get: async function(url) {
      return fetchWithAuth(url, { method: 'GET' });
    },
    post: async function(url, data) {
      return fetchWithAuth(url, {
        method: 'POST',
        body: JSON.stringify(data),
      });
    },
    put: async function(url, data) {
      return fetchWithAuth(url, {
        method: 'PUT',
        body: JSON.stringify(data),
      });
    },
    delete: async function(url) {
      return fetchWithAuth(url, { method: 'DELETE' });
    }
  };
})();

window.api = api;
