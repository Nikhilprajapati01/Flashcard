// errorHandler.js
import DemoSession from '../models/DemoSession.js';
import { DEMO_MINUTES } from '../config/constants.js';

// Naya Demo start karna — tempId banana + 10 min ka expiry lagana
export async function createDemoSession() {
  const tempId = 'demo_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
  const expiresAt = new Date(Date.now() + DEMO_MINUTES * 60 * 1000);

  await DemoSession.create({ tempId, expiresAt });
  return { tempId, expiresAt };
}

// Demo abhi bhi zinda hai ya khatam ho gaya?
export async function isDemoAlive(tempId) {
  const session = await DemoSession.findOne({ tempId });
  if (!session) return false; // Mil hi nahi — ya toh kabhi tha hi nahi, ya delete ho gaya
  if (new Date() > session.expiresAt) return false; // Time khatam
  return true;
}