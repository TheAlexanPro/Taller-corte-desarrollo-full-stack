import { Card } from '../models/card.js';
import { Type } from '../models/type.js';
import { City } from '../models/city.js';
export const getAllCards = async (_, res) => {
  res.json(await Card.findAll({ include: [Type, City] }));
};
export const getCardById = async (req, res) => {
  const card = await Card.findByPk(req.params.id, { include: [Type, City] });
  card ? res.json(card) : res.status(404).json({ message: 'Card not found' });
};
export const createCard = async (req, res) => {
  const newCard = await Card.create(req.body);
  res.status(201).json(newCard);
};
export const updateCard = async (req, res) => {
  const card = await Card.findByPk(req.params.id);
  if (!card) return res.status(404).json({ message: 'Card not found' });
  await card.update(req.body);
  res.json(card);
};
export const deleteCard = async (req, res) => {
  const card = await Card.findByPk(req.params.id);
  if (!card) return res.status(404).json({ message: 'Card not found' });
  await card.destroy();
  res.json({ message: 'Card deleted successfully' });
};