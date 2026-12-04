export default function Flashcard({ card, showAnswer, onShowAnswer, index, total }) {
  return (
    <div className="paper-card rounded-2xl p-8 min-h- relative overflow-hidden">
      {/* Paper Lines — Copy jaisa */}
      <div className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: 'repeating-linear-gradient(transparent, transparent 31px, #E8DCC0 32px)',
        }}
      />

      <div className="relative">
        {/* Top — Subject + Number */}
        <div className="flex justify-between items-center">
          <span className="px-3 py-1 bg-[#FFD93D] rounded-full text-xs font-bold uppercase tracking-wide">
            {card.subject || 'General'}
          </span>
          <span className="text-sm font-bold text-gray-500">
            {index + 1} / {total}
          </span>
        </div>

        {/* Question — Handwriting jaisa */}
        <h2 className="font-hand text-4xl font-bold leading-tight mt-6">
          {card.question}
        </h2>

        {/* Answer */}
        {showAnswer ? (
          <div className="mt-6 p-4 bg-[#FDF6E3] rounded-xl border-2 border-dashed border-[#E8DCC0]">
            <p className="text-xs font-bold text-gray-500 tracking-wide">ANSWER →</p>
            <p className="text-lg font-medium mt-1 leading-relaxed">{card.answer}</p>
          </div>
        ) : (
          <button
            onClick={onShowAnswer}
            className="mt-8 px-6 py-3 bg-[#1A1A1A] text-white rounded-xl font-semibold hover:bg-black"
          >
            Answer Dikhao 👀
          </button>
        )}
      </div>
    </div>
  );
}