// errorHandler.js
// Email sahi hai ya nahi?
export function isValidEmail(email) {
  return /^\S+@\S+\.\S+$/.test(email);
}

// Signup ke liye check
export function validateSignup(req, res, next) {
  const { name, email, password } = req.body;
  if (!name || !name.trim()) {
    return res.status(400).json({ message: 'Naam chahiye' });
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ message: 'Sahi Email dalo' });
  }
  if (!password || password.length < 6) {
    return res.status(400).json({ message: 'Password kam se kam 6 characters ka hona chahiye' });
  }
  next();
}

// Generate ke liye check — Notes kam se kam 100 char hone chahiye
export function validateGenerate(req, res, next) {
  console.log('NOTES MILI:', req.body.notes);
  console.log('LENGTH:', req.body.notes ? req.body.notes.length : 'NOTES HI NAHI AAYI');

  const { notes } = req.body;
  if (!notes || notes.trim().length < 100) {
    return res.status(400).json({ message: 'Notes kam se kam 100 characters ke hone chahiye' });
  }
  next();
}

// Review Rating ke liye check
export function validateRating(req, res, next) {
  const { rating } = req.body;
  if (!['Again', 'Hard', 'Good', 'Easy'].includes(rating)) {
    return res.status(400).json({ message: 'Rating Again / Hard / Good / Easy me se ek honi chahiye' });
  }
  next();
}