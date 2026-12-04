// errorHandler.js
import jwt from 'jsonwebtoken';

export function auth(req, res, next) {
  try {
    // 1. Pehle check karo — Kya ye Demo user hai?
    // Frontend har request me x-demo-id bhejega, agar Demo hai toh
    const demoId = req.headers['x-demo-id'];
    if (demoId) {
      req.tempId = demoId;
      req.isDemo = true;
      return next(); // Demo hai, aage jane do
    }

    // 2. Demo nahi hai toh — Kya ye Login wala user hai?
    // Frontend har request me Authorization: Bearer TOKEN bhejega
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ message: 'Login karo, pehle' });
    }

    const token = authHeader.split(' ')[1]; // "Bearer XXX" me se XXX nikalna
    if (!token) {
      return res.status(401).json({ message: 'Token nahi mila' });
    }

    // 3. Token sahi hai ya nakli?
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    req.isDemo = false;
    next(); // Sahi hai, aage jane do

  } catch (e) {
    return res.status(401).json({ message: 'Token galat hai ya khatam ho gaya' });
  }
}