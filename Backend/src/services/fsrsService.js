// errorHandler.js
import { fsrs, createEmptyCard, Rating } from 'ts-fsrs';

// FSRS ka engine — ek baar banega, baar-baar use hoga
const f = fsrs();

// Frontend se string aayegi — "Good", isko FSRS ke number me badalna hai
export const RATING_MAP = {
  Again: Rating.Again, // 1
  Hard: Rating.Hard,   // 2
  Good: Rating.Good,   // 3
  Easy: Rating.Easy,   // 4
};

// Naya Card banate time — FSRS ka khali card
export function newFsrsCard() {
  return createEmptyCard(new Date());
}

// Review karne pe — Purana Card + Nayi Rating → Naya Card (nayi Due ke saath)
export function rateFsrsCard(fsrsCard, ratingString) {
  const rating = RATING_MAP[ratingString];
  const now = new Date();

  // f.next() hi sahi tarika hai — Official Doc me bhi yehi likha hai
  const result = f.next(fsrsCard, now, rating);

  // result = { card, log }
  // card me nayi due, stability, difficulty sab hogi
  return result.card;
}