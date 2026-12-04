import Deck from '../models/Deck.js';
import Card from '../models/Card.js';
import Quiz from '../models/Quiz.js';
import { generateCardsAndQuiz } from '../services/geminiService.js';
import { newFsrsCard } from '../services/fsrsService.js';
import { isValidNotes } from '../utils/validators.js';
import { logError } from '../utils/logger.js';

export async function generate(req, res, next) {
  try {
    const { title, subject, sourceType, answerLength, text, notes } = req.body;
    const finalText = notes || text;

    // 1. Pehle check — Notes chhote toh hain nahi?
    if (!isValidNotes(finalText)) {
      return res.status(400).json({ message: 'Notes kam se kam 100 characters ke hone chahiye' });
    }

    // 2. Kiska hai? — Login wale ka userId, Demo wale ka tempId
    const owner = req.isDemo ? { tempId: req.tempId } : { userId: req.userId };

    // 3. Pehle Deck banao — taaki Cards ko pata rahe wo kis Deck ke hain
    const deck = await Deck.create({
      ...owner,
      title: title?.trim() || 'Untitled',
      subject: subject?.trim() || 'General', 
      sourceType: sourceType || 'text',  // ✅ Sahi — 'text' allowed hai      answerLength: answerLength || 'short',
      originalText: finalText,
    });

    // 4. Ab AI se Cards + Quiz banwao — Gemini pehle, fail hua toh Groq
    const { cards, quiz } = await generateCardsAndQuiz(finalText, answerLength);

    if (!cards.length) {
      return res.status(500).json({ message: 'Cards nahi bane, dobara try karo' });
    }

    // 5. Cards ko DB me save karo — Har Card ko FSRS ka khali card de do
    const cardDocs = cards.map((c) => ({
      deckId: deck._id,
      ...owner,
      question: c.question,
      answer: c.answer,
      ...newFsrsCard(), // due = Aaj, baaki sab 0
    }));
    await Card.insertMany(cardDocs);

    // 6. Quiz ko DB me save karo
    const quizDocs = quiz.map((q) => ({
      deckId: deck._id,
      ...owner,
      question: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
    }));
    if (quizDocs.length) await Quiz.insertMany(quizDocs);

    // 7. Frontend ko jawab bhejo
    res.json({
      deckId: deck._id,
      cardsCount: cardDocs.length,
      quizCount: quizDocs.length,
    });

  } catch (e) {
    logError('Generate fail', e);
    next(e);
  }
}