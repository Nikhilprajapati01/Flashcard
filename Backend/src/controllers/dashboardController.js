import Deck from '../models/Deck.js';
import Card from '../models/Card.js';
import ReviewLog from '../models/ReviewLog.js';
import { logError } from '../utils/logger.js';

export async function getStats(req, res, next) {
  try {
    const filter = req.isDemo ? { tempId: req.tempId } : { userId: req.userId };

    // 1. Total Decks
    const totalDecks = await Deck.countDocuments(filter);

    // 2. Total Cards
    const totalCards = await Card.countDocuments(filter);

    // 3. Due Today — Jinki due date aa gayi hai
    const dueToday = await Card.countDocuments({
      ...filter,
      due: { $lte: new Date() },
    });

    // 4. Aaj kitne revise kiye? — ReviewLog se
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const reviewedToday = await ReviewLog.countDocuments({
      ...filter,
      reviewDate: { $gte: startOfDay },
    });

    // 5. Recent Decks — Aakhri 5
    const recentDecks = await Deck.find(filter).sort({ createdAt: -1 }).limit(5);

    res.json({
      totalDecks,
      totalCards,
      dueToday,
      reviewedToday,
      recentDecks,
    });
  } catch (e) { logError('Dashboard fail', e); next(e); }
}