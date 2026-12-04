import express from 'express';
import { auth } from '../middleware/auth.js';
import { getQuiz, submitQuiz } from '../controllers/quizController.js';

const router = express.Router();

// GET /api/quiz/:deckId — Ek Deck ka Quiz lana (Bina sahi jawab ke)
router.get('/:deckId', auth, getQuiz);

// POST /api/quiz/submit — Quiz submit karke Score nikalna
router.post('/submit', auth, submitQuiz);

export default router;