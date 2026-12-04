import express from 'express';
import { auth } from '../middleware/auth.js';
import { getDecks, getDeckCards, deleteDeck } from '../controllers/deckController.js';

const router = express.Router();

// GET /api/decks — Saare Decks lana (Dashboard ke liye)
router.get('/', auth, getDecks);

// GET /api/decks/:id/cards — Ek Deck ke saare Cards lana
// :id matlab Deck ka ID
router.get('/:id/cards', auth, getDeckCards);

// DELETE /api/decks/:id — Ek Deck delete karna (Cards + Quiz ke saath)
router.delete('/:id', auth, deleteDeck);

export default router;