import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';
import { MONGO_URI, PORT } from './config/constants.js';

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch((e) => console.log('MongoDB Error:', e.message));

app.listen(PORT, () => {
  console.log(`Backend on http://localhost:${PORT}`);
});