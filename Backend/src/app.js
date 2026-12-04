import express from 'express';
import cors from 'cors';
import { errorHandler } from './middleware/errorHandler.js';

import authRoutes from './routes/auth.js';
import deckRoutes from './routes/decks.js';
import cardRoutes from './routes/cards.js';
import generateRoutes from './routes/generate.js';
import reviewRoutes from './routes/review.js';
import quizRoutes from './routes/quiz.js';
import demoRoutes from './routes/demo.js';
import dashboardRoutes from './routes/dashboard.js';

const app = express();

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '10mb' }));

// Test Route — Abhi bhi rakha hai, taaki check kar sakein
app.get('/', (req, res) => {
  res.json({ message: 'Backend chal raha hai' });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', time: new Date().toISOString() });
});

// --- ASLI ROUTES — Yahan sab jud gaya ---
app.use('/api/auth', authRoutes);
app.use('/api/decks', deckRoutes);
app.use('/api/cards', cardRoutes);
app.use('/api/generate', generateRoutes);
app.use('/api/review', reviewRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/demo', demoRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Error Handler — Sabse last me hona chahiye
app.use(errorHandler);

export default app;