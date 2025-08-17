import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import wasteRoutes from './routes/waste.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/waste', wasteRoutes);

const PORT = process.env.PORT || 5005;

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    app.listen(PORT, () => console.log(`Waste Service running on port ${PORT}`));
  })
  .catch((err) => console.error('MongoDB connection error:', err));
