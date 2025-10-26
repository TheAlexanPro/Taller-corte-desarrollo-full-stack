import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { sequelize } from './db.js';
import cardRoutes from './routes/cards.js';
import typeRoutes from './routes/types.js';
import cityRoutes from './routes/cities.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/cards', cardRoutes);
app.use('/api/types', typeRoutes);
app.use('/api/cities', cityRoutes);
const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log(`✅ Servidor y base de datos listos en puerto ${PORT}`);
  } catch (error) {
    console.error('❌ Error al conectar la base de datos:', error);
  }
});