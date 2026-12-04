// errorHandler.js
import mongoose from 'mongoose';

const QuizSchema = new mongoose.Schema({
  // Ye quiz kis Deck ka hai?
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

  // Sawaal
  question: {
    type: String,
    required: true,
  },

  // 4 Options — Hamesha 4 hi honge
  options: {
    type: [String],
    required: true,
    validate: {
      validator: function (arr) {
        return arr.length === 4;
      },
      message: 'Options hamesha 4 hone chahiye',
    },
  },

  // Sahi jawab kaunsa hai? — 0, 1, 2, ya 3
  // 0 = Pehla Option, 1 = Dusra, 2 = Teesra, 3 = Chautha
  correctIndex: {
    type: Number,
    required: true,
    min: 0,
    max: 3,
  },

}, { timestamps: true });

export default mongoose.model('Quiz', QuizSchema);