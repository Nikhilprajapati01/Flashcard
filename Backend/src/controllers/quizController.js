import Quiz from '../models/Quiz.js';
import { logError } from '../utils/logger.js';

// 1. EK DECK KA QUIZ LANA — Bina sahi jawab ke
// Frontend ko sahi jawab pehle nahi bhejenge, warna user dekh lega
export async function getQuiz(req, res, next) {
  try {
    const filter = req.isDemo ? { tempId: req.tempId } : { userId: req.userId };
    const quiz = await Quiz.find({ ...filter, deckId: req.params.deckId }).limit(15);

    // correctIndex hatake bhejo — taaki user inspect karke na dekh le
    const safeQuiz = quiz.map((q) => ({
      _id: q._id,
      question: q.question,
      options: q.options,
    }));

    res.json(safeQuiz);
  } catch (e) { logError('GetQuiz fail', e); next(e); }
}

// 2. QUIZ SUBMIT KARNA — Score nikalna
export async function submitQuiz(req, res, next) {
  try {
    const { answers } = req.body; // [{ quizId: "...", selectedIndex: 1 }, ...]
    if (!Array.isArray(answers)) return res.status(400).json({ message: 'Answers array me bhejo' });

    const filter = req.isDemo ? { tempId: req.tempId } : { userId: req.userId };
    let correct = 0;
    let results = [];

    for (const a of answers) {
      const q = await Quiz.findOne({ ...filter, _id: a.quizId });
      if (!q) continue;
      const isCorrect = q.correctIndex === a.selectedIndex;
      if (isCorrect) correct++;

      results.push({
        quizId: q._id,
        question: q.question,
        selectedIndex: a.selectedIndex,
        correctIndex: q.correctIndex,
        isCorrect,
      });
    }

    const total = answers.length;
    const percentage = total ? Math.round((correct / total) * 100) : 0;

    res.json({ total, correct, percentage, results });
  } catch (e) { logError('SubmitQuiz fail', e); next(e); }
}