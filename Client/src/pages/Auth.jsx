import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, signup } from '../services/authService';

export default function Auth() {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      setError('');
      const res = await login(email, password);
      localStorage.setItem('token', res.data.token);
      localStorage.removeItem('isDemo');
      localStorage.removeItem('demoId');
      navigate('/dashboard');
    } catch (err) {
      setError('Login fail - Email / Password check karo');
    }
  };

  const handleSignup = async () => {
    try {
      setError('');
      const res = await signup(name, email, password);
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
    } catch (err) {
      setError('Signup fail ho gaya');
    }
  };

  const handleDemo = () => {
    localStorage.setItem('demoId', 'demo-' + Date.now());
    localStorage.setItem('isDemo', 'true');
    localStorage.removeItem('token');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="card w-full max-w-md">
        <h1 className="text-2xl font-bold text-center">Notes to Flashcards</h1>
        <p className="text-center text-sm text-gray-500 mt-1">Login-first</p>

        {error && <p className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl text-sm mt-4">{error}</p>}

        <div className="flex gap-2 mt-6">
          <button className="card flex-1 !py-2" onClick={() => setMode('login')}>Login</button>
          <button className="card flex-1 !py-2" onClick={() => setMode('signup')}>Sign Up</button>
        </div>

        {mode === 'login' && (
          <div className="mt-4 space-y-3">
            <input className="w-full p-3 rounded-xl border" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
            <input className="w-full p-3 rounded-xl border" placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
            <button className="btn-primary w-full" onClick={handleLogin}>Login</button>
            <button className="w-full text-sm underline" onClick={() => setMode('forgot')}>Forgot Password?</button>
          </div>
        )}

        {mode === 'signup' && (
          <div className="mt-4 space-y-3">
            <input className="w-full p-3 rounded-xl border" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
            <input className="w-full p-3 rounded-xl border" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
            <input className="w-full p-3 rounded-xl border" placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
            <button className="btn-primary w-full" onClick={handleSignup}>Sign Up</button>
          </div>
        )}

        {mode === 'forgot' && (
          <div className="mt-4 space-y-3">
            <input className="w-full p-3 rounded-xl border" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
            <button className="btn-primary w-full">Send Reset Link</button>
            <button className="w-full text-sm underline" onClick={() => setMode('login')}>Back to Login</button>
          </div>
        )}

        <button className="w-full mt-4 card !py-3 font-semibold" onClick={handleDemo}>Try Demo - 10 min</button>
      </div>
    </div>
  );
}