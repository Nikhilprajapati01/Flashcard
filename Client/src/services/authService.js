import api from './api';

// Backend me /login nahi, /signin hai
export const login = (email, password) => api.post('/auth/signin', { email, password });

// Register bhi 404 tha, isliye /signup try kar
export const signup = (name, email, password) => api.post('/auth/signup', { name, email, password });

export const forgot = (email) => api.post('/auth/forgot', { email });
export const reset = (token, password) => api.post('/auth/reset', { token, password });