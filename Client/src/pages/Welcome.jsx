import { Link } from 'react-router-dom';
export default function Welcome() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="card max-w-lg w-full text-center py-10">
        <h1 className="text-3xl font-bold">Notes to Flashcards</h1>
        <p className="text-gray-500 mt-2">AI Notes • Spaced Repetition</p>
        <Link to="/auth"><button className="btn-primary w-full mt-6">Get Started</button></Link>
      </div>
    </div>
  );
}   