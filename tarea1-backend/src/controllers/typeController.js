import { Type } from '../models/type.js';
export const getTypes = async (_, res) => { res.json(await Type.findAll()); };
export const createType = async (req, res) => {
  const newType = await Type.create(req.body);
  res.status(201).json(newType);
};