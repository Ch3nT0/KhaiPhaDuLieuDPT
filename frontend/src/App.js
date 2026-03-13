import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const onUpload = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('media', file);

    try {
      const res = await axios.post('http://localhost:3000/api/upload', formData);
      setResult(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <h1>AI Multimedia Emotion Miner</h1>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={onUpload} disabled={loading}>
        {loading ? "Đang khai phá dữ liệu..." : "Phân tích ngay"}
      </button>

      {result && (
        <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '20px' }}>
          <h2>Cảm xúc chủ đạo: {result.dominant_emotion}</h2>
          <p>Năng lượng âm thanh: {result.audio_energy.toFixed(4)}</p>
          <div style={{ display: 'flex', gap: '5px', justifyContent: 'center' }}>
            {result.timeline.map((emo, i) => (
              <span key={i} title={`Giây ${i}`} style={{ padding: '5px', background: '#eee' }}>{emo}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
export default App;