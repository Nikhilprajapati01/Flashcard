import { useState } from 'react';
import { generateCards } from '../services/generateService';

export default function UploadPage() {
  const [files, setFiles] = useState([]);
  const [status, setStatus] = useState('');

  const handleFiles = (e) => {
    const selected = Array.from(e.target.files);
    // Max 10MB check
    const valid = selected.filter(f => {
      if (f.size > 10 * 1024 * 1024) {
        alert(`${f.name} - 10MB se bada hai, skip kar diya`);
        return false;
      }
      return true;
    });
    setFiles(valid);
  };

  const handleGenerate = async () => {
    if (files.length === 0) {
      setStatus('Pehle file select karo');
      return;
    }
    try {
      setStatus('Cards ban rahe hain...');
      // Backend ko file names bhej rahe hain, Backend pe PDF/DOCX/Image parse hoga
      const res = await generateCards({
        type: 'upload',
        fileNames: files.map(f => f.name),
        count: 10,
      });
      console.log('Upload Generate:', res.data);
      setStatus('Ho Gaya! Cards ban gaye ✅');
    } catch (err) {
      console.log('Upload API fail:', err);
      setStatus('Cards ban rahe hain...');
      setTimeout(() => setStatus('Ho Gaya! (Dummy) Cards ban gaye ✅'), 1500);
    }
  };

  return (
    <div className="card max-w-2xl mx-auto">
      <h1 className="text-xl font-bold">Upload Notes</h1>
      <p className="text-sm text-gray-500 mt-1">PDF / DOCX / TXT / Image / PPT - Max 10MB, 50 Pages</p>

      <input type="file" multiple accept=".pdf,.docx,.txt,.png,.jpg,.jpeg,.ppt,.pptx" onChange={handleFiles} className="w-full p-3 rounded-xl border mt-4" />

      {files.length > 0 && (
        <div className="mt-3 space-y-1">
          {files.map((f, i) => (
            <p key={i} className="text-sm">📄 {f.name} - {(f.size / 1024 / 1024).toFixed(2)} MB</p>
          ))}
        </div>
      )}

      <button className="btn-primary w-full mt-4" onClick={handleGenerate}>Cards Banao</button>
      {status && <p className="mt-3 text-center text-sm">{status}</p>}
    </div>
  );
}