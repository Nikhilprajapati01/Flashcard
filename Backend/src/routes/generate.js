// import express from 'express';
// import { signup, signin, forgotPassword, resetPassword } from '../controllers/authController.js';
// import { validateSignup } from '../middleware/validate.js';

// const router = express.Router();

// // POST /api/auth/signup — Naya account
// router.post('/signup', validateSignup, signup);

// // POST /api/auth/signin — Login
// router.post('/signin', signin);

// // POST /api/auth/forgot-password — Token banana
// router.post('/forgot-password', forgotPassword);

// // POST /api/auth/reset-password — Password badalna
// router.post('/reset-password', resetPassword);

// export default router;

import express from 'express';
import { auth } from '../middleware/auth.js';
import { validateGenerate } from '../middleware/validate.js';
import { generate } from '../controllers/generateController.js';

const router = express.Router();

// POST /api/generate — Notes → Cards + Quiz
router.post('/', auth, validateGenerate, generate);

export default router;