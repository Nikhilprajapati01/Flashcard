// errorHandler.js
// Aam baat print karna
export function logInfo(msg) {
  console.log(`[INFO] ${msg}`);
}

// Error print karna — Laal jaisa dikhega, samajh aa jayega
export function logError(msg, err) {
  console.error(`[ERROR] ${msg}`, err?.message || '');
}