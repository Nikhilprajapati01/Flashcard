import { useState } from 'react';
import { generateCards } from '../services/generateService';

export default function NotesEditor() {
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [status, setStatus] = useState('');

  const handleGenerate = async () => {
    try {
      setStatus('Cards ban rahe hain...');
      const res = await generateCards({ title, text, count: 10 });
      console.log('Generate result:', res.data);
      setStatus('Ho Gaya! Cards ban gaye ✅');
    } catch (err) {
      console.log(err);
      setStatus('Backend se connect nahi hua - Dummy mode me chal raha hai');
      setTimeout(() => setStatus('Ho Gaya! (Dummy) Cards ban gaye ✅'), 1000);
    }
  };

  return (
    <div className="card max-w-2xl mx-auto">
      <h1 className="text-xl font-bold">Notes Editor</h1>
      <input className="w-full p-3 rounded-xl border mt-4" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <textarea className="w-full p-3 rounded-xl border mt-3 h-40" placeholder="Notes yahan likho..." value={text} onChange={e => setText(e.target.value)} />
      <button className="btn-primary w-full mt-4" onClick={handleGenerate}>Generate Cards</button>
      {status && <p className="mt-3 text-center text-sm">{status}</p>}
    </div>
  );
}