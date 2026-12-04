import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Har page change pe check karo - Login hai ya nahi
  useEffect(() => {
    const token = localStorage.getItem('token');
    const isDemo = localStorage.getItem('isDemo') === 'true';
    setIsLoggedIn(!!token || isDemo);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('demoId');
    localStorage.removeItem('isDemo');
    setIsLoggedIn(false);
    navigate('/auth');
    // Force refresh taaki sab saaf ho jaye
    window.location.href = '/auth';
  };

  return (
    <header className="bg-white border-b sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/dashboard" className="font-bold text-lg">Notes to Flashcards</Link>
        <nav className="flex gap-5 text-sm font-medium items-center">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/notes">Notes Editor</Link>
          <Link to="/cards">Cards List</Link>
          <Link to="/review">Review</Link>
          <Link to="/quiz">Quiz</Link>

          {isLoggedIn ? (
            <button onClick={handleLogout} className="card !py-1.5 !px-4 text-sm text-red-600">
              Logout
            </button>
          ) : (
            <Link to="/auth" className="btn-primary !py-2 !px-4 text-sm">
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}