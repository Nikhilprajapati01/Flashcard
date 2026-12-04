// errorHandler.js
// Email sahi hai ya nahi? — abc@xyz.com jaisa hona chahiye
export function isValidEmail(email) {
  return /^\S+@\S+\.\S+$/.test(email);
}

// Password sahi hai ya nahi? — Kam se kam 6 char
export function isValidPassword(password) {
  return password && password.length >= 6;
}

// Notes sahi hain ya nahi? — Kam se kam 100 char
export function isValidNotes(text) {
  return text && text.trim().length >= 100;
}