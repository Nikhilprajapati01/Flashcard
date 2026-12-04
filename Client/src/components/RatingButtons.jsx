export default function RatingButtons({ onRate }) {
  const btns = [
    { label: 'Again', color: 'bg-red-100' },
    { label: 'Hard', color: 'bg-orange-100' },
    { label: 'Good', color: 'bg-green-100' },
    { label: 'Easy', color: 'bg-blue-100' },
  ];
  return (
    <div className="flex gap-2 justify-center mt-4">
      {btns.map(b => (
        <button key={b.label} onClick={() => onRate(b.label)} className={`px-5 py-2 rounded-full font-medium ${b.color}`}>
          {b.label}
        </button>
      ))}
    </div>
  );
}