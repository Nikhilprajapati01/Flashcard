import Card from '../models/Card.js';
import { logError } from '../utils/logger.js';

// 1. CARD EDIT KARNA — Question ya Answer badalna
export async function updateCard(req, res, next) {
  try {
    const { question, answer } = req.body;
    const filter = req.isDemo ? { tempId: req.tempId } : { userId: req.userId };

    const card = await Card.findOne({ ...filter, _id: req.params.id });
    if (!card) return res.status(404).json({ message: 'Card nahi mila' });

    if (question) card.question = question;
    if (answer) card.answer = answer;
    await card.save();

    res.json(card);
  } catch (e) { logError('UpdateCard fail', e); next(e); }
}

// 2. CARD DELETE KARNA
export async function deleteCard(req, res, next) {
  try {
    const filter = req.isDemo ? { tempId: req.tempId } : { userId: req.userId };
    const card = await Card.findOne({ ...filter, _id: req.params.id });
    if (!card) return res.status(404).json({ message: 'Card nahi mila' });

    await Card.deleteOne({ _id: card._id });
    res.json({ message: 'Card delete ho gaya' });
  } catch (e) { logError('DeleteCard fail', e); next(e); }
}

// 3. NAYA CARD KHUD SE ADD KARNA — Bina AI ke
export async function addCard(req, res, next) {
  try {
    const { deckId, question, answer } = req.body;
    if (!deckId || !question || !answer) {
      return res.status(400).json({ message: 'DeckId, Question, Answer teeno chahiye' });
    }
    const owner = req.isDemo ? { tempId: req.tempId } : { userId: req.userId };

    // Naya Card — FSRS ka khali card, due = Aaj
    const { newFsrsCard } = await import('../services/fsrsService.js');
    const card = await Card.create({
      deckId,
      ...owner,
      question,
      answer,
      ...newFsrsCard(),
    });

    res.json(card);
  } catch (e) { logError('AddCard fail', e); next(e); }
}