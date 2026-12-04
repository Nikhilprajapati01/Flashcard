import express from 'express';
import { auth } from '../middleware/auth.js';
import { getStats } from '../controllers/dashboardController.js';

const router = express.Router();

// GET /api/dashboard/stats — Total Decks, Total Cards, Due Today, Aaj Revise Kiye
router.get('/stats', auth, getStats);

export default router;