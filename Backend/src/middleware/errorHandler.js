// errorHandler.js
export function errorHandler(err, req, res, next) {
  // Terminal me poora error dikhao — taaki hame pata chale kya hua
  console.error('Error:', err.message);

  // Frontend ko ek jaisa jawab bhejo — hamesha same format
  res.status(500).json({
    message: err.message || 'Server me kuch gadbad ho gayi',
  });
}