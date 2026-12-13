// utils/authFetch.js — every API call in the app goes through this one function.
const BASE_URL = import.meta.env.VITE_API_URL; // e.g. http://localhost:3000

export const createAuthFetch = (token, logout, navigate) => {
  return async (endpoint, options = {}) => {
    // 1. Build the full URL
    const url = `${BASE_URL}${endpoint}`;

    // 2. Merge headers: always JSON, plus the Bearer token when we have one
    const headers = {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    };

    const response = await fetch(url, { ...options, headers });

    // 3. Global 401 handler: the token expired or is invalid
    if (response.status === 401) {
      logout(); // clear AuthContext + localStorage
      navigate('/login'); // send the user to log in again
      return; // callers check `if (res)` before using the response
    }

    return response;
  };
};
