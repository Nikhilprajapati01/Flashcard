import Deck from '../models/Deck.js';
import Card from '../models/Card.js';
import Quiz from '../models/Quiz.js';
import { logError } from '../utils/logger.js';

// 1. SAARE DECKS LANA — Dashboard pe dikhane ke liye
export async function getDecks(req, res, next) {
  try {
    const filter = req.isDemo ? { tempId: req.tempId } : { userId: req.userId };
    const decks = await Deck.find(filter).sort({ createdAt: -1 }); // Naya pehle
    res.json(decks);
  } catch (e) { logError('GetDecks fail', e); next(e); }
}

// 2. EK DECK KE SAARE CARDS LANA — CardsList page ke liye
export async function getDeckCards(req, res, next) {
  try {
    const filter = req.isDemo ? { tempId: req.tempId } : { userId: req.userId };
    const cards = await Card.find({ ...filter, deckId: req.params.id });
    res.json(cards);
  } catch (e) { logError('GetDeckCards fail', e); next(e); }
}

// 3. DECK DELETE KARNA — Deck + Uske Cards + Uska Quiz sab delete hoga
export async function deleteDeck(req, res, next) {
  try {
    const filter = req.isDemo ? { tempId: req.tempId } : { userId: req.userId };
    const deck = await Deck.findOne({ ...filter, _id: req.params.id });
    if (!deck) return res.status(404).json({ message: 'Deck nahi mila' });

    await Card.deleteMany({ deckId: deck._id });
    await Quiz.deleteMany({ deckId: deck._id });
    await Deck.deleteOne({ _id: deck._id });

    res.json({ message: 'Deck delete ho gaya' });
  } catch (e) { logError('DeleteDeck fail', e); next(e); }
}