// backend/server.js
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import apifyRoutes from './routes/apifyRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/api/apify', apifyRoutes);

app.get('/', (req, res) => {
  res.send('Apify Web App Backend Running');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
