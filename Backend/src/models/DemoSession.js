// errorHandler.js
import mongoose from 'mongoose';

const DemoSessionSchema = new mongoose.Schema({
  // Demo user ki pehchan — jaise demo_abc123
  tempId: {
    type: String,
    required: true,
    unique: true,
  },

  // Kab khatam hoga? — Abhi + 10 minute
  expiresAt: {
    type: Date,
    required: true,
  },

}, { timestamps: true });

// --- SABSE IMPORTANT LINE ---
// TTL Index — Iske bina auto-delete NAHI hoga
// expiresAt ka time aate hi 【entity-MongoDB¦canonical_name=MongoDB】 isko apne aap delete kar dega
DemoSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model('DemoSession', DemoSessionSchema);