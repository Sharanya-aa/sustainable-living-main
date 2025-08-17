import React, { useState } from 'react';
import axios from 'axios';

export default function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '', location: '' });
  const [error, setError] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      if (isLogin) {
        const res = await axios.post('http://localhost:5002/auth/login', { email: form.email, password: form.password });
        onLogin(res.data.token);
      } else {
        await axios.post('http://localhost:5002/auth/register', form);
        setIsLogin(true);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Error');
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-lg font-semibold mb-2">{isLogin ? 'Login' : 'Register'}</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        {!isLogin && <input name="name" placeholder="Name" value={form.name} onChange={handleChange} className="border p-2" required />}
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} className="border p-2" required />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} className="border p-2" required />
        {!isLogin && <input name="location" placeholder="Location" value={form.location} onChange={handleChange} className="border p-2" />}
        <button type="submit" className="bg-green-600 text-white p-2 rounded">{isLogin ? 'Login' : 'Register'}</button>
      </form>
      <button className="mt-2 text-blue-600" onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? 'Need an account? Register' : 'Already have an account? Login'}
      </button>
      {error && <div className="text-red-600 mt-2">{error}</div>}
    </div>
  );
}
