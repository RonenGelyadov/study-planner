import User from '../models/User.js';

export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  res.send({ name, email, password });
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  res.send({ email, password });
};
