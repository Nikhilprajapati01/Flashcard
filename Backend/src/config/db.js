import mongoose from 'mongoose';

export async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');
  } catch (err) {
    console.log('MongoDB Error:', err.message);
    // DB nahi lagi toh server band mat karo, bas error dikhao
    // Taaki tu pehle server ka response dekh sake
  }
}