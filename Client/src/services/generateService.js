import api from './api';
// Notes / Upload / Camera se cards banana
export const generateCards = (data) => api.post('/generate', data);