
import React, { useState } from 'react';
import axios from 'axios';

const walletBg = 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)';
const cardBg = 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)';

function App() {
  const [file, setFile] = useState(null);
  const [insights, setInsights] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await axios.post('http://localhost:3001/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setInsights(res.data.insights);
    } catch (err) {
      setInsights('Error al procesar el archivo.');
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: '100vh', background: walletBg, padding: 0, margin: 0, fontFamily: 'Inter, sans-serif' }}>
      <header style={{ padding: 32, textAlign: 'center', color: '#fff' }}>
        <h1 style={{ fontWeight: 700, fontSize: 36, marginBottom: 8 }}>Wallet Insights</h1>
        <p style={{ fontSize: 18, opacity: 0.85 }}>Analiza tus ingresos y egresos de forma inteligente</p>
      </header>
      <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ background: cardBg, borderRadius: 20, boxShadow: '0 4px 24px #0001', padding: 32, width: 370, marginTop: -40 }}>
          <h2 style={{ fontWeight: 600, fontSize: 22, marginBottom: 18, color: '#1e293b' }}>Sube tu archivo CSV</h2>
          <input
            type="file"
            accept=".csv"
            onChange={handleFileChange}
            style={{ marginBottom: 16, width: '100%' }}
          />
          <button
            onClick={handleUpload}
            disabled={loading}
            style={{
              width: '100%',
              padding: '12px 0',
              background: '#2563eb',
              color: '#fff',
              border: 'none',
              borderRadius: 8,
              fontWeight: 600,
              fontSize: 16,
              cursor: loading ? 'not-allowed' : 'pointer',
              marginBottom: 8
            }}
          >
            {loading ? 'Procesando...' : 'Subir y analizar'}
          </button>
          {file && (
            <div style={{ fontSize: 14, color: '#475569', marginBottom: 8 }}>
              Archivo seleccionado: <b>{file.name}</b>
            </div>
          )}
        </div>
        <div style={{ width: 370, marginTop: 32 }}>
          <h3 style={{ color: '#fff', fontWeight: 500, fontSize: 20, marginBottom: 12 }}>Insights</h3>
          <div style={{ background: '#fff', borderRadius: 12, minHeight: 80, padding: 20, fontSize: 16, color: '#1e293b', boxShadow: '0 2px 8px #0001', whiteSpace: 'pre-wrap' }}>
            {insights || 'Sube un archivo para ver el análisis.'}
          </div>
        </div>
      </main>
      <footer style={{ textAlign: 'center', color: '#fff', opacity: 0.7, marginTop: 48, fontSize: 14 }}>
        &copy; {new Date().getFullYear()} Wallet Insights
      </footer>
    </div>
  );
}

export default App;
