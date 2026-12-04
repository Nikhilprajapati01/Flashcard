import { useState, useEffect } from 'react';
import { getDueCards, rateCard } from '../services/reviewService';

export default function ReviewPage() {
  const [cards, setCards] = useState([]);

  useEffect(() => {
    getDueCards()
      .then(res => setCards(res.data.cards || res.data || []))
      .catch(() => setCards([{ _id: '1', q: 'Dummy Q - 2+2 = ?', a: '4' }]));
  }, []);

  const handleRate = async (rating) => {
    try {
      await rateCard(cards[0]._id, rating);
      alert('Saved: ' + rating);
    } catch { alert('Dummy Saved: ' + rating); }
  };

  return (
    <div className="card max-w-xl mx-auto text-center">
      <h1 className="text-xl font-bold">Review</h1>
      <p className="mt-4 text-lg">{cards[0]?.q || 'Loading...'}</p>
      <div className="flex gap-2 justify-center mt-6">
        {['Again', 'Hard', 'Good', 'Easy'].map(r => (
          <button key={r} className="card !py-2 !px-4" onClick={() => handleRate(r)}>{r}</button>
        ))}
      </div>
    </div>
  );
}