import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getDecks } from '../services/deckService';

export default function Dashboard() {
  const [decks, setDecks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDecks()
      .then(res => {
        console.log('Decks Response:', res.data);
        const list = res.data.decks || res.data.data || res.data;
        setDecks(Array.isArray(list) ? list : []);
      })
      .catch((err) => {
        console.log('Decks fail:', err);
        setDecks([]);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center mt-10">Loading Dashboard...</p>;

  // Deck ka naam - saare possible naam try karega
  const getTitle = (d) => d.title || d.name || d.deckName || d.deckTitle || d.subject || d.topic || d.heading || 'Untitled';
  const getCards = (d) => d.cardCount || d.totalCards || d.cardsCount || d.cards?.length || 0;
  const getSubject = (d) => d.subject || d.subjectName || d.category || '';

  return (
    <div>
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <Link to="/notes" className="btn-primary !py-2 !px-4 text-sm">+ New Deck</Link>
      </div>

      {decks.length === 0 ? (
        <div className="card text-center py-10 mt-4">
          <p className="text-lg font-medium">Abhi koi Deck nahi hai 👋</p>
          <Link to="/notes" className="btn-primary !py-2 !px-4 inline-block mt-4">Notes se Banao</Link>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-4 mt-4">
          {decks.map((d, i) => (
            <Link key={d._id || d.id || i} to={`/deck/${d._id || d.id}`} className="card">
              <h3 className="font-semibold">{getTitle(d)}</h3>
              {getSubject(d) && <p className="text-xs text-gray-400">{getSubject(d)}</p>}
              <p className="text-sm text-gray-500 mt-1">{getCards(d)} cards</p>
              <p className="text-xs text-gray-400 mt-1">{d.createdAt ? new Date(d.createdAt).toLocaleDateString('en-IN') : ''}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}