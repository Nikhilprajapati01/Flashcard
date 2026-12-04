import { useState } from 'react';
import SubjectChips from '../components/SubjectChips';

const cards = [
  { q: 'x² + 5x + 6 = 0 ka factor kya hai?', a: '(x+2)(x+3)', subject: 'Maths' },
  { q: 'Photosynthesis kahan hota hai?', a: 'Leaf ke Chloroplast me', subject: 'Science' },
  { q: '1857 ki kranti kahan se shuru hui?', a: 'Meerut se', subject: 'History' },
];

export default function CardsList() {
  const [subject, setSubject] = useState('All');
  const [view, setView] = useState('list'); // list | single
  const [idx, setIdx] = useState(0);
  const [show, setShow] = useState(false);

  const filtered = subject === 'All' ? cards : cards.filter(c => c.subject === subject);
  const current = filtered[idx] || filtered[0];

  return (
    <div>
      <h1 className="text-xl font-bold">Cards List</h1>
      <div className="mt-4 flex justify-between flex-wrap gap-3">
        <SubjectChips subjects={['All', 'Maths', 'Science', 'History']} active={subject} onSelect={(s) => { setSubject(s); setIdx(0); setShow(false); }} />
        <div className="flex gap-2">
          <button onClick={() => setView('list')} className={`px-4 py-1.5 rounded-full border ${view === 'list' ? 'bg-black text-white' : 'bg-white'}`}>List</button>
          <button onClick={() => setView('single')} className={`px-4 py-1.5 rounded-full border ${view === 'single' ? 'bg-black text-white' : 'bg-white'}`}>Single</button>
        </div>
      </div>

      {view === 'list' ? (
        <div className="space-y-3 mt-4">
          {filtered.map((c, i) => (
            <div key={i} className="card">
              <p className="font-medium">{c.q}</p>
              <button className="text-sm underline mt-1" onClick={() => setShow(i)}>Show Answer</button>
              {show === i && <p className="text-sm text-gray-600 mt-1">{c.a}</p>}
            </div>
          ))}
        </div>
      ) : (
        <div className="card mt-4 text-center py-10 max-w-2xl mx-auto">
          <p className="text-sm text-gray-500">{current?.subject}</p>
          <p className="font-semibold text-lg mt-2">{current?.q}</p>
          {show ? <p className="mt-3 text-gray-700">{current?.a}</p> : <button className="btn-primary mt-4" onClick={() => setShow(true)}>Show Answer</button>}
          <div className="flex justify-between mt-6">
            <button className="card !py-2" onClick={() => { setIdx(Math.max(0, idx - 1)); setShow(false); }}>← Previous</button>
            <span className="text-sm py-2">{idx + 1} / {filtered.length}</span>
            <button className="card !py-2" onClick={() => { setIdx(Math.min(filtered.length - 1, idx + 1)); setShow(false); }}>Next →</button>
          </div>
        </div>
      )}
    </div>
  );
}