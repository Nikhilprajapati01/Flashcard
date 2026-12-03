import express from 'express';
import cors from 'cors';

const app = express();

// Frontend (5173) ko Backend (5000) se baat karne dega
app.use(cors());

// JSON data padhne ke liye
app.use(express.json({ limit: '10mb' }));

// Test Route 1 — Browser me khologe toh ye dikhega
app.get('/', (req, res) => {
  res.json({ message: 'Backend chal raha hai' });
});

// Test Route 2 — Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', time: new Date().toISOString() });
});

export default app;