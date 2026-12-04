import api from './api';
export const getDueCards = () => api.get('/review/due');
export const rateCard = (cardId, rating) => api.post('/review', { cardId, rating });