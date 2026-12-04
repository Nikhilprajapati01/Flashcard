export default function SingleCardView({ card, idx, total, onPrev, onNext }) {
  return (
    <div className="card text-center py-10">
      <p className="font-semibold">{card.q}</p>
      <div className="flex justify-between mt-6">
        <button className="card !py-2" onClick={onPrev}>← Previous</button>
        <span className="text-sm py-2">{idx + 1} / {total}</span>
        <button className="card !py-2" onClick={onNext}>Next →</button>
      </div>
    </div>
  );
}