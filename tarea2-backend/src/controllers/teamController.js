import { Team } from '../models/team.js';
import { Player } from '../models/player.js';

export const getTeams = async (_, res) => {
  res.json(await Team.findAll());
};

export const getTeamById = async (req, res) => {
  const team = await Team.findByPk(req.params.id, { include: Player });
  team ? res.json(team) : res.status(404).json({ message: 'Team not found' });
};

export const createTeam = async (req, res) => {
  const newTeam = await Team.create(req.body);
  res.status(201).json(newTeam);
};

export const updateTeam = async (req, res) => {
  const team = await Team.findByPk(req.params.id);
  if (!team) return res.status(404).json({ message: 'Team not found' });
  await team.update(req.body);
  res.json(team);
};

export const deleteTeam = async (req, res) => {
  const team = await Team.findByPk(req.params.id);
  if (!team) return res.status(404).json({ message: 'Team not found' });
  await team.destroy();
  res.json({ message: 'Team deleted successfully' });
};