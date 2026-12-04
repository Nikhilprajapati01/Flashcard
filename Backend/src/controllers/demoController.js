import { createDemoSession, isDemoAlive } from '../services/DemoService.js';
import { logError } from '../utils/logger.js';

// 1. DEMO START KARNA — tempId banana
export async function startDemo(req, res, next) {
  try {
    const { tempId, expiresAt } = await createDemoSession();
    res.json({
      tempId,
      expiresAt,
      message: 'Demo start ho gaya, 10 minute ke liye',
    });
  } catch (e) { logError('StartDemo fail', e); next(e); }
}

// 2. DEMO CHECK KARNA — Abhi bhi chal raha hai ya khatam?
export async function checkDemo(req, res, next) {
  try {
    const { tempId } = req.params;
    const alive = await isDemoAlive(tempId);
    if (!alive) {
      return res.json({ alive: false, message: 'Demo khatam ho gaya, dobara start karo' });
    }
    res.json({ alive: true, message: 'Demo chal raha hai' });
  } catch (e) { logError('CheckDemo fail', e); next(e); }
}