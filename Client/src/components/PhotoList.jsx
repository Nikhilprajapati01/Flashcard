export default function PhotoList({ photos, onDelete }) {
  return (
    <div className="space-y-2 mt-4">
      {photos.map((p, i) => (
        <div key={i} className="card !py-3 flex justify-between items-center">
          <span className="text-sm">Photo {i + 1} — {p}</span>
          <div className="flex gap-3 text-sm">
            <button className="underline">Preview</button>
            <button className="underline text-red-600" onClick={() => onDelete(i)}>Delete</button>
          </div>
        </div>
      ))}
      <p className="text-xs text-gray-500">Max 10 Photos</p>
    </div>
  );
}