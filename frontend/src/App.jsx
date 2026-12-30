import { useState } from 'react';
import Register from './components/Register.jsx';
import Login from './components/Login.jsx';
import Protected from './components/Protected.jsx';

export default function App() {
  const [activeTab, setActiveTab] = useState('login');
  const [token, setToken] = useState(() => localStorage.getItem('token') || '');

  const handleLoginSuccess = (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken('');
  };

  return (
    <div className="app-container">
      <h1>JWT Authentication</h1>

      <div className="status-bar">
        <span>Status: {token ? 'Authenticated' : 'Not logged in'}</span>
        {token && (
          <button className="btn-danger" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>

      <div className="nav-tabs">
        <button
          className={activeTab === 'register' ? 'active' : ''}
          onClick={() => setActiveTab('register')}
        >
          Register
        </button>
        <button
          className={activeTab === 'login' ? 'active' : ''}
          onClick={() => setActiveTab('login')}
        >
          Login
        </button>
        <button
          className={activeTab === 'protected' ? 'active' : ''}
          onClick={() => setActiveTab('protected')}
        >
          Protected
        </button>
      </div>

      {activeTab === 'register' && <Register />}
      {activeTab === 'login' && <Login onLoginSuccess={handleLoginSuccess} />}
      {activeTab === 'protected' && <Protected token={token} />}
    </div>
  );
}
