import api from './api';
export const getDecks = () => api.get('/decks');
export const getDeckCards = (id) => api.get(`/decks/${id}/cards`);
export const deleteDeck = (id) => api.delete(`/decks/${id}`);