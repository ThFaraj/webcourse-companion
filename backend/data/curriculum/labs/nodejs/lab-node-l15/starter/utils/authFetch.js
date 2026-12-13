// utils/authFetch.js — every API call in the app goes through this one function.
const BASE_URL = import.meta.env.VITE_API_URL; // e.g. http://localhost:3000

export const createAuthFetch = (token, logout, navigate) => {
  return async (endpoint, options = {}) => {
    // TODO 2a: build the full URL from BASE_URL and endpoint ('/api/courses')
    // TODO 2b: build the headers: 'Content-Type': 'application/json', then the
    //          Authorization: `Bearer ${token}` header ONLY when there is a token,
    //          then anything in options.headers
    // TODO 2c: call fetch(url, { ...options, headers })
    // TODO 3:  global 401 handler — if the response status is 401: logout(), navigate('/login'), return
    //          otherwise return the response
    return fetch(endpoint, options); // placeholder: no base URL, no token!
  };
};
