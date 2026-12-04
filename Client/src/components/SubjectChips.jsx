export default function SubjectChips({ subjects, active, onSelect }) {
  return (
    <div className="flex gap-2 flex-wrap">
      {subjects.map(s => (
        <button key={s} onClick={() => onSelect(s)}
          className={`px-4 py-1.5 rounded-full border text-sm ${active === s ? 'bg-black text-white' : 'bg-white'}`}>
          {s}
        </button>
      ))}
    </div>
  );
}