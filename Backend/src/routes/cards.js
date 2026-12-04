import express from 'express';
import { auth } from '../middleware/auth.js';
import { updateCard, deleteCard, addCard } from '../controllers/cardController.js';

const router = express.Router();

// PUT /api/cards/:id — Ek Card ko Edit karna (Question / Answer badalna)
router.put('/:id', auth, updateCard);

// DELETE /api/cards/:id — Ek Card delete karna
router.delete('/:id', auth, deleteCard);

// POST /api/cards — Naya Card khud se add karna (Bina AI ke)
router.post('/', auth, addCard);

export default router;