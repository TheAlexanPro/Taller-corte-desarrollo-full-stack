import { Player } from '../models/player.js';
import { Team } from '../models/team.js';

export const getPlayers = async (_, res) => {
  res.json(await Player.findAll({ include: Team }));
};

export const getPlayerById = async (req, res) => {
  const player = await Player.findByPk(req.params.id, { include: Team });
  player ? res.json(player) : res.status(404).json({ message: 'Player not found' });
};

export const createPlayer = async (req, res) => {
  const newPlayer = await Player.create(req.body);
  res.status(201).json(newPlayer);
};

export const updatePlayer = async (req, res) => {
  const player = await Player.findByPk(req.params.id);
  if (!player) return res.status(404).json({ message: 'Player not found' });
  await player.update(req.body);
  res.json(player);
};

export const deletePlayer = async (req, res) => {
  const player = await Player.findByPk(req.params.id);
  if (!player) return res.status(404).json({ message: 'Player not found' });
  await player.destroy();
  res.json({ message: 'Player deleted successfully' });
};