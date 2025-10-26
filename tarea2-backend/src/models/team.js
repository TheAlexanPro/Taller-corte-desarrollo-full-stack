import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';

export const Team = sequelize.define('Team', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  pais: { type: DataTypes.STRING(100), allowNull: false },
  confederacion: { type: DataTypes.STRING(50), allowNull: false },
  campeonatos: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  escudo_url: { type: DataTypes.STRING(255), allowNull: true }
});