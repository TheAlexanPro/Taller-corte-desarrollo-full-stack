import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';
export const City = sequelize.define('City', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING(100), allowNull: false }
});