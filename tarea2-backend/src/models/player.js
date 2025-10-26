import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';
import { Team } from './team.js';

export const Player = sequelize.define('Player', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING(100), allowNull: false },
  edad: { type: DataTypes.INTEGER, allowNull: false },
  imagen_url: { type: DataTypes.STRING(255), allowNull: true },
  dribbling: { type: DataTypes.INTEGER, allowNull: false },
  velocidad: { type: DataTypes.INTEGER, allowNull: false },
  regate: { type: DataTypes.INTEGER, allowNull: false },
  fuerza: { type: DataTypes.INTEGER, allowNull: false },
  pase: { type: DataTypes.INTEGER, allowNull: false }
});

Player.belongsTo(Team, { foreignKey: 'equipo_id' });
Team.hasMany(Player, { foreignKey: 'equipo_id' });