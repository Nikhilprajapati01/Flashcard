import Card from '../models/Card.js';
import ReviewLog from '../models/ReviewLog.js';
import { rateFsrsCard } from '../services/fsrsService.js';
import { logError } from '../utils/logger.js';

// 1. AAJ KE DUE CARDS LANA — Jinki due date aa gayi hai
export async function getDue(req, res, next) {
  try {
    const filter = req.isDemo ? { tempId: req.tempId } : { userId: req.userId };

    const cards = await Card.find({
      ...filter,
      due: { $lte: new Date() }, // due <= Aaj
    }).limit(50);

    res.json(cards);
  } catch (e) { logError('GetDue fail', e); next(e); }
}

// 2. RATING DENA — Again / Hard / Good / Easy
export async function rate(req, res, next) {
  try {
    const { rating } = req.body; // "Good" jaisa aayega
    if (!['Again', 'Hard', 'Good', 'Easy'].includes(rating)) {
      return res.status(400).json({ message: 'Rating galat hai' });
    }

    const card = await Card.findById(req.params.id);
    if (!card) return res.status(404).json({ message: 'Card nahi mila' });

    // Pehle purani haalat save karo — Log ke liye
    const oldStability = card.stability;
    const oldDifficulty = card.difficulty;

    // FSRS chalao — Nayi Due nikalegi
    const updated = rateFsrsCard(card.toObject(), rating);
    Object.assign(card, updated);
    await card.save();

    // Log banao — taaki Dashboard pe Progress dikhe
    await ReviewLog.create({
      cardId: card._id,
      userId: card.userId || null,
      tempId: card.tempId || null,
      rating,
      stability: oldStability,
      difficulty: oldDifficulty,
      reviewDate: new Date(),
    });

    res.json(card);
  } catch (e) { logError('Rate fail', e); next(e); }
}