import { City } from '../models/city.js';
export const getCities = async (_, res) => { res.json(await City.findAll()); };
export const createCity = async (req, res) => {
  const newCity = await City.create(req.body);
  res.status(201).json(newCity);
};