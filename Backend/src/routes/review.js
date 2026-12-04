import express from 'express';
import { auth } from '../middleware/auth.js';
import { validateRating } from '../middleware/validate.js';
import { getDue, rate } from '../controllers/reviewController.js';

const router = express.Router();

// GET /api/review/due — Aaj ke Due Cards lana
router.get('/due', auth, getDue);

// POST /api/review/rate/:id — Kisi ek Card pe Rating dena
// :id matlab Card ka ID — jaise /api/review/rate/12345
router.post('/rate/:id', auth, validateRating, rate);

export default router;