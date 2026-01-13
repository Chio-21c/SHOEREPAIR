import React, { useState, useEffect } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/dashboard';

function App() {
  const [token, setToken] = useState(null);

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    if (savedToken) setToken(savedToken);
  }, []);

  const handleSetToken = (newToken) => {
    setToken(newToken);
    localStorage.setItem('token', newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  if (!token) return <Login setToken={handleSetToken} />;

  return <Dashboard token={token} onLogout={handleLogout} />;
}

export default App;
