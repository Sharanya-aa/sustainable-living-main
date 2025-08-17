import express from 'express';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';

const wasteItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  disposalMethod: { type: String, required: true }
});
const WasteItem = mongoose.model('WasteItem', wasteItemSchema);

const router = express.Router();

function authMiddleware(req, res, next) {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token' });
  try {
    jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

router.post('/', authMiddleware, async (req, res) => {
  try {
    const item = new WasteItem(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  const items = await WasteItem.find();
  res.json(items);
});

router.get('/:id', async (req, res) => {
  const item = await WasteItem.findById(req.params.id);
  if (!item) return res.status(404).json({ error: 'Not found' });
  res.json(item);
});

router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const item = await WasteItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    await WasteItem.findByIdAndDelete(req.params.id);
    res.json({ message: 'Item deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
