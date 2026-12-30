import { useState } from 'react';

const API_URL = 'http://localhost:5000';

export default function Protected({ token }) {
  const [status, setStatus] = useState({ type: '', text: '' });

  const fetchProtectedData = async () => {
    setStatus({ type: '', text: '' });
    const storedToken = token || localStorage.getItem('token');

    try {
      const response = await fetch(`${API_URL}/protected`, {
        method: 'GET',
        headers: storedToken ? { Authorization: `Bearer ${storedToken}` } : {},
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus({ type: 'error', text: data.message || 'Access denied.' });
        return;
      }

      setStatus({ type: 'success', text: data.message });
    } catch {
      setStatus({ type: 'error', text: 'Unable to connect to the server.' });
    }
  };

  return (
    <div className="protected-box">
      <h2>Protected Route</h2>
      <button className="btn-primary" onClick={fetchProtectedData}>
        Access Protected Route
      </button>
      {token && (
        <div className="token-preview">
          <strong>Stored JWT:</strong> {token}
        </div>
      )}
      {status.text && <div className={`message ${status.type}`}>{status.text}</div>}
    </div>
  );
}
