// Saare Limits ek hi jagah — kal badalna ho toh sirf yahan badalna
export const MAX_CARDS = 30;
export const MAX_QUIZ = 15;
export const MAX_PHOTOS = 10;
export const MAX_PAGES = 50;
export const MAX_FILE_MB = 10;
export const DEMO_MINUTES = 10;
export const CHUNK_SIZE = 3000;

export const PORT = process.env.PORT || 5000;
export const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/flashcards';
export const JWT_SECRET = process.env.JWT_SECRET;