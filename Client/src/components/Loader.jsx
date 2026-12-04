export default function Loader({ text }) {
  return (
    <div className="card text-center py-8">
      <p className="font-semibold">{text || 'Cards ban rahe hain...'}</p>
      <div className="h-2 bg-gray-100 rounded-full mt-4 overflow-hidden">
        <div className="h-full bg-black animate-pulse" style={{ width: '70%' }} />
      </div>
      <p className="text-sm text-gray-500 mt-2">Thoda wait karo...</p>
    </div>
  );
}
