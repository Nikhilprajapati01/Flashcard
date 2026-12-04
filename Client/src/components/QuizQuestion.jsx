export default function QuizQuestion({ q, selected, onSelect }) {
  return (
    <div>
      <h2 className="font-semibold text-lg">{q.q}</h2>
      <div className="space-y-2 mt-4">
        {q.options.map((o, i) => (
          <button key={i} onClick={() => onSelect(i)} className={`w-full text-left p-3 rounded-xl border ${selected === i ? 'bg-black text-white' : 'bg-white'}`}>{o}</button>
        ))}
      </div>
    </div>
  );
}