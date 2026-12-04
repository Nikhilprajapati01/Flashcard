// errorHandler.js
import mongoose from 'mongoose';

const CardSchema = new mongoose.Schema({
  // Ye card kis Deck ka hai?
  deckId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Deck',
    required: true,
  },

  // Kis user ka hai? — Login wale ke liye userId, Demo wale ke liye tempId
  userId: {
    type: String,
    default: null,
  },
  tempId: {
    type: String,
    default: null,
  },

  // Card ka asli sawaal-jawab
  question: {
    type: String,
    required: true,
  },
  answer: {
    type: String,
    required: true,
  },

  // --- FSRS ke 10 Fields — YE SAB ZAROORI HAIN ---
  // Kab dobara dikhana hai?
  due: {
    type: Date,
    required: true,
  },
  // Card kitni pakki hai?
  stability: {
    type: Number,
    default: 0,
  },
  // Card kitni mushkil hai?
  difficulty: {
    type: Number,
    default: 0,
  },
  // Pichhli baar se kitne din ho gaye?
  elapsed_days: {
    type: Number,
    default: 0,
  },
  // Is baar kitne din baad dikhana hai?
  scheduled_days: {
    type: Number,
    default: 0,
  },
  // Learning me kaunse step pe hai?
  learning_steps: {
    type: Number,
    default: 0,
  },
  // Kitni baar revise kiya?
  reps: {
    type: Number,
    default: 0,
  },
  // Kitni baar bhoola?
  lapses: {
    type: Number,
    default: 0,
  },
  // 0=New, 1=Learning, 2=Review, 3=Relearning
  state: {
    type: Number,
    default: 0,
  },
  // Aakhri baar kab revise kiya?
  last_review: {
    type: Date,
    default: null,
  },
  // ---------------------------------------------

}, { timestamps: true });

const Card = mongoose.models.Card || mongoose.model('Card', CardSchema);
export default Card;