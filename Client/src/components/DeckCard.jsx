import { Link } from 'react-router-dom';

export default function DeckCard({ deck }) {
  return (
    <Link to={`/deck/${deck.id}`} className="card block hover:shadow-md">
      <p className="font-semibold">{deck.subject}</p>
      <p className="text-sm text-gray-500 mt-1">{deck.title}</p>
      <p className="text-sm mt-2">{deck.total} Cards • {deck.due} Due</p>
    </Link>
  );
}