import React, { useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Animals from './pages/Animals';
import Alerts from './pages/Alerts';
import Sightings from './pages/Sightings';
import Donations from './pages/Donations';

function App() {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem('lewa_token')
  );
  const [user, setUser] = useState<any>(
    JSON.parse(localStorage.getItem('lewa_user') || 'null')
  );
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleLogin = (newToken: string, newUser: any) => {
    localStorage.setItem('lewa_token', newToken);
    localStorage.setItem('lewa_user', JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  };

  const handleLogout = () => {
    localStorage.removeItem('lewa_token');
    localStorage.removeItem('lewa_user');
    setToken(null);
    setUser(null);
  };

  if (!token) {
    return <Login onLogin={handleLogin} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard token={token} user={user} />;
      case 'animals': return <Animals token={token} />;
      case 'alerts': return <Alerts token={token} />;
      case 'sightings': return <Sightings token={token} />;
      case 'donations': return <Donations token={token} />;
      default: return <Dashboard token={token} user={user} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-green-800 text-white px-6 py-4 flex justify-between items-center shadow-lg">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🦏</span>
          <span className="text-xl font-bold">Lewa Wildlife</span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setCurrentPage('dashboard')}
            className={`px-4 py-2 rounded-lg text-sm transition ${currentPage === 'dashboard' ? 'bg-green-600' : 'hover:bg-green-700'}`}
          >
            📊 Dashboard
          </button>
          <button
            onClick={() => setCurrentPage('animals')}
            className={`px-4 py-2 rounded-lg text-sm transition ${currentPage === 'animals' ? 'bg-green-600' : 'hover:bg-green-700'}`}
          >
            🦏 Animals
          </button>
          <button
            onClick={() => setCurrentPage('sightings')}
            className={`px-4 py-2 rounded-lg text-sm transition ${currentPage === 'sightings' ? 'bg-green-600' : 'hover:bg-green-700'}`}
          >
            👁️ Sightings
          </button>
          <button
            onClick={() => setCurrentPage('alerts')}
            className={`px-4 py-2 rounded-lg text-sm transition ${currentPage === 'alerts' ? 'bg-green-600' : 'hover:bg-green-700'}`}
          >
            🚨 Alerts
          </button>
          <button
            onClick={() => setCurrentPage('donations')}
            className={`px-4 py-2 rounded-lg text-sm transition ${currentPage === 'donations' ? 'bg-green-600' : 'hover:bg-green-700'}`}
          >
            💚 Donations
          </button>
          <span className="text-green-200">👤 {user?.name}</span>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-sm transition"
          >
            Logout
          </button>
        </div>
      </nav>
      <main>
        {renderPage()}
      </main>
    </div>
  );
}

export default App;