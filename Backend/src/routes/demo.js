import express from 'express';
import { startDemo, checkDemo } from '../controllers/demoController.js';

const router = express.Router();

// POST /api/demo/start — Naya Demo start karna, tempId milega
// Ispe auth NAHI lagega, kyunki Demo toh bina login ke hi hai
router.post('/start', startDemo);

// GET /api/demo/:tempId/check — Demo abhi zinda hai ya khatam?
router.get('/:tempId/check', checkDemo);

export default router;