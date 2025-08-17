import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Products({ token }) {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', category: '', ecoScore: '', description: '' });
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
  axios.get('http://localhost:5004/products').then(res => setProducts(res.data));
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      if (editing) {
  const res = await axios.put(`http://localhost:5004/products/${editing._id}`, form, { headers: { Authorization: `Bearer ${token}` } });
        setProducts(products.map(p => p._id === editing._id ? res.data : p));
        setEditing(null);
      } else {
  const res = await axios.post('http://localhost:5004/products', form, { headers: { Authorization: `Bearer ${token}` } });
        setProducts([...products, res.data]);
      }
      setForm({ name: '', category: '', ecoScore: '', description: '' });
    } catch (err) {
      setError(err.response?.data?.error || 'Error');
    }
  };

  const handleEdit = product => {
    setEditing(product);
    setForm(product);
  };

  const handleDelete = async id => {
    try {
  await axios.delete(`http://localhost:5004/products/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      setProducts(products.filter(p => p._id !== id));
    } catch (err) {
      setError('Delete failed');
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-lg font-semibold mb-2">Products</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-4">
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} className="border p-2" required />
        <input name="category" placeholder="Category" value={form.category} onChange={handleChange} className="border p-2" required />
        <input name="ecoScore" type="number" placeholder="Eco Score" value={form.ecoScore} onChange={handleChange} className="border p-2" required />
        <input name="description" placeholder="Description" value={form.description} onChange={handleChange} className="border p-2" />
        <button type="submit" className="bg-green-600 text-white p-2 rounded">{editing ? 'Update' : 'Add'} Product</button>
        {editing && <button type="button" className="bg-gray-300 p-2 rounded" onClick={() => { setEditing(null); setForm({ name: '', category: '', ecoScore: '', description: '' }); }}>Cancel</button>}
      </form>
      {error && <div className="text-red-600 mb-2">{error}</div>}
      <ul>
        {products.map(product => (
          <li key={product._id} className="border-b py-2 flex justify-between items-center">
            <div>
              <span className="font-bold">{product.name}</span> ({product.category}) - EcoScore: {product.ecoScore}
              <div className="text-sm text-gray-600">{product.description}</div>
            </div>
            <div className="flex gap-2">
              <button className="text-blue-600" onClick={() => handleEdit(product)}>Edit</button>
              <button className="text-red-600" onClick={() => handleDelete(product._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
