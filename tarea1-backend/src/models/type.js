import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';
export const Type = sequelize.define('Type', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING(50), allowNull: false }
});