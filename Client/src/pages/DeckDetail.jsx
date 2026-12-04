import { Link, useParams } from 'react-router-dom';

export default function DeckDetail() {
  const { id } = useParams();
  return (
    <div>
      <Link to="/dashboard" className="text-sm underline">← Back</Link>
      <div className="card mt-3">
        <h1 className="text-xl font-bold">Deck {id} — Maths</h1>
        <p className="text-gray-500 text-sm mt-1">Algebra Basics • 12 Cards • 5 Due • 4 Mastered</p>
        <div className="flex gap-3 mt-4 flex-wrap">
          <Link to="/review" className="btn-primary">Review This Deck</Link>
          <Link to="/quiz" className="card !py-2.5">Quiz This Subject</Link>
          <button className="card !py-2.5">Edit</button>
          <button className="card !py-2.5 text-red-600">Delete</button>
        </div>
      </div>

      <div className="card mt-4">
        <p className="font-semibold">Q: x² + 5x + 6 = 0 ka factor kya hai?</p>
        <button className="text-sm underline mt-2">Show Answer</button>
        <div className="flex justify-between mt-4">
          <button className="card !py-2">← Previous</button>
          <button className="card !py-2">Next →</button>
        </div>
      </div>
    </div>
  );
}