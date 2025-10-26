import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';
import { Type } from './type.js';
import { City } from './city.js';
export const Card = sequelize.define('Card', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING(100), allowNull: false },
  nivel_poder: { type: DataTypes.INTEGER, allowNull: false },
  imagen_url: { type: DataTypes.STRING(255), allowNull: true }
});
Card.belongsTo(Type, { foreignKey: 'tipo_id' });
Card.belongsTo(City, { foreignKey: 'ciudad_id' });