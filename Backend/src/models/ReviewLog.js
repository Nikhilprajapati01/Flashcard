// errorHandler.js
import mongoose from 'mongoose';

const ReviewLogSchema = new mongoose.Schema({
  // Kis card ka review hua?
  cardId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Card',
    required: true,
  },

  // Kis user ne kiya?
  userId: {
    type: String,
    default: null,
  },
  tempId: {
    type: String,
    default: null,
  },

  // User ne kya daboya? — Again / Hard / Good / Easy
  rating: {
    type: String,
    enum: ['Again', 'Hard', 'Good', 'Easy'],
    required: true,
  },

  // Review se pehle Card ki haalat kya thi?
  stability: {
    type: Number,
    default: 0,
  },
  difficulty: {
    type: Number,
    default: 0,
  },

  // Kab review hua?
  reviewDate: {
    type: Date,
    default: Date.now,
  },

}, { timestamps: true });

export default mongoose.model('ReviewLog', ReviewLogSchema);