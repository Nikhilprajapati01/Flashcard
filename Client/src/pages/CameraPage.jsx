import { useState } from 'react';
import { generateCards } from '../services/generateService';

export default function CameraPage() {
  const [photos, setPhotos] = useState([]);
  const [status, setStatus] = useState('');

  const handleCapture = () => {
    if (photos.length >= 10) {
      alert('Max 10 photos hi le sakte ho');
      return;
    }
    // Abhi ke liye dummy photo add kar rahe hain, baad me real camera lagega
    setPhotos([...photos, { id: Date.now(), name: `Photo ${photos.length + 1}` }]);
  };

  const handleDelete = (id) => {
    setPhotos(photos.filter(p => p.id !== id));
  };

  const handleGenerate = async () => {
    if (photos.length === 0) {
      setStatus('Pehle photo lo');
      return;
    }
    try {
      setStatus('Cards ban rahe hain...');
      const res = await generateCards({
        type: 'camera',
        photoCount: photos.length,
        count: 10,
      });
      console.log('Camera Generate:', res.data);
      setStatus('Ho Gaya! Cards ban gaye ✅');
    } catch (err) {
      console.log('Camera API fail:', err);
      setStatus('Cards ban rahe hain...');
      setTimeout(() => setStatus('Ho Gaya! (Dummy) Cards ban gaye ✅'), 1500);
    }
  };

  return (
    <div className="card max-w-2xl mx-auto">
      <h1 className="text-xl font-bold">Camera - Notes ki Photo Lo</h1>
      <p className="text-sm text-gray-500 mt-1">Max 10 Photos</p>

      <button className="btn-primary w-full mt-4" onClick={handleCapture}>📸 Photo Lo</button>

      {photos.length > 0 && (
        <div className="mt-4 space-y-2">
          {photos.map(p => (
            <div key={p.id} className="flex justify-between items-center p-3 rounded-xl border">
              <span className="text-sm">📸 {p.name}</span>
              <div className="flex gap-2">
                <button className="text-sm underline">Preview</button>
                <button className="text-sm text-red-600 underline" onClick={() => handleDelete(p.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <button className="btn-primary w-full mt-4" onClick={handleGenerate}>Cards Banao</button>
      {status && <p className="mt-3 text-center text-sm">{status}</p>}
    </div>
  );
}