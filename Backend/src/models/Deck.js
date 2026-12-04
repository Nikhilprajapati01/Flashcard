import mongoose from 'mongoose';

const DeckSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  tempId: {
    type: String,
    default: null,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  subject: {
    type: String,
    required: true,
    trim: true,
  },
  sourceType: {
    type: String,
    enum: ['text', 'pdf', 'photo', 'write'],
    default: 'text',
  },
  totalCards: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

const Deck = mongoose.models.Deck || mongoose.model('Deck', DeckSchema);

export default Deck;