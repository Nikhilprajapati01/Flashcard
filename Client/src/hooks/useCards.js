import { useState } from 'react';
export function useCards(initial = []) {
  const [cards, setCards] = useState(initial);
  return { cards, setCards };
}