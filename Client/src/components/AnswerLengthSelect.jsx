export default function AnswerLengthSelect({ value, onChange }) {
  return (
    <div>
      <p className="text-sm font-medium mb-2">Answer Length</p>
      <div className="flex gap-2">
        {['Short', 'Medium', 'Long'].map(v => (
          <button key={v} onClick={() => onChange(v)}
            className={`px-4 py-2 rounded-full border text-sm ${value === v ? 'bg-black text-white' : 'bg-white'}`}>
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}