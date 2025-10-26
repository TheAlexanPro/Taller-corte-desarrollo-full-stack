import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { sequelize } from './db.js';
import teamRoutes from './routes/teams.js';
import playerRoutes from './routes/players.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/teams', teamRoutes);
app.use('/api/players', playerRoutes);
const PORT = process.env.PORT || 3001;
app.listen(PORT, async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log(`✅ Servidor y base de datos listos en puerto ${PORT}`);
  } catch (error) {
    console.error('❌ Error al conectar la base de datos:', error);
  }
});