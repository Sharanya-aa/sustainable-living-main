import React, { useState } from 'react';
import Auth from './components/Auth';
import Products from './components/Products';
import WasteGuide from './components/WasteGuide';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [section, setSection] = useState('auth');

  const handleLogin = (jwt) => {
    setToken(jwt);
    localStorage.setItem('token', jwt);
    setSection('products');
  };
  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem('token');
    setSection('auth');
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-4">
      <h1 className="text-2xl font-bold mb-4">Eco-Tracker</h1>
      <nav className="mb-4 flex gap-4">
        {token && <button onClick={() => setSection('products')}>Products</button>}
        {token && <button onClick={() => setSection('waste')}>Waste Guide</button>}
        {token && <button onClick={handleLogout}>Logout</button>}
      </nav>
      <div className="w-full max-w-md">
        {section === 'auth' && <Auth onLogin={handleLogin} />}
        {section === 'products' && token && <Products token={token} />}
        {section === 'waste' && token && <WasteGuide token={token} />}
        {!token && section !== 'auth' && <Auth onLogin={handleLogin} />}
      </div>
    </div>
  );
}
