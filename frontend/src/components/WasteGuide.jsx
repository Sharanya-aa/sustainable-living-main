import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function WasteGuide({ token }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: '', disposalMethod: '' });
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
  axios.get('http://localhost:5005/waste').then(res => setItems(res.data));
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      if (editing) {
  const res = await axios.put(`http://localhost:5005/waste/${editing._id}`, form, { headers: { Authorization: `Bearer ${token}` } });
        setItems(items.map(i => i._id === editing._id ? res.data : i));
        setEditing(null);
      } else {
  const res = await axios.post('http://localhost:5005/waste', form, { headers: { Authorization: `Bearer ${token}` } });
        setItems([...items, res.data]);
      }
      setForm({ name: '', disposalMethod: '' });
    } catch (err) {
      setError(err.response?.data?.error || 'Error');
    }
  };

  const handleEdit = item => {
    setEditing(item);
    setForm(item);
  };

  const handleDelete = async id => {
    try {
  await axios.delete(`http://localhost:5005/waste/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      setItems(items.filter(i => i._id !== id));
    } catch (err) {
      setError('Delete failed');
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-lg font-semibold mb-2">Waste Guide</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-4">
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} className="border p-2" required />
        <input name="disposalMethod" placeholder="Disposal Method" value={form.disposalMethod} onChange={handleChange} className="border p-2" required />
        <button type="submit" className="bg-green-600 text-white p-2 rounded">{editing ? 'Update' : 'Add'} Item</button>
        {editing && <button type="button" className="bg-gray-300 p-2 rounded" onClick={() => { setEditing(null); setForm({ name: '', disposalMethod: '' }); }}>Cancel</button>}
      </form>
      {error && <div className="text-red-600 mb-2">{error}</div>}
      <ul>
        {items.map(item => (
          <li key={item._id} className="border-b py-2 flex justify-between items-center">
            <div>
              <span className="font-bold">{item.name}</span>
              <div className="text-sm text-gray-600">{item.disposalMethod}</div>
            </div>
            <div className="flex gap-2">
              <button className="text-blue-600" onClick={() => handleEdit(item)}>Edit</button>
              <button className="text-red-600" onClick={() => handleDelete(item._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
