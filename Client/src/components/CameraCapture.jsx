export default function CameraCapture({ onCapture }) {
  return (
    <div className="card text-center py-8">
      <p>Camera Preview Yahan Aayega</p>
      <button className="btn-primary mt-4" onClick={onCapture}>📸 Photo Lo</button>
    </div>
  );
}