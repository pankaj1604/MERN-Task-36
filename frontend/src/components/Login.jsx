import { useState } from 'react';

const API_URL = 'http://localhost:5000';

export default function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState({ type: '', text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', text: '' });

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus({ type: 'error', text: data.message || 'Login failed.' });
        return;
      }

      onLoginSuccess(data.token);
      setStatus({ type: 'success', text: 'Login successful. Token saved to localStorage.' });
      setUsername('');
      setPassword('');
    } catch {
      setStatus({ type: 'error', text: 'Unable to connect to the server.' });
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="login-username">Username</label>
          <input
            id="login-username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn-primary">
          Login
        </button>
      </form>
      {status.text && <div className={`message ${status.type}`}>{status.text}</div>}
    </div>
  );
}
