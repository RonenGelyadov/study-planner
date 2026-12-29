import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const HASH_ROUNDS = 10;

const JWT_SECRET = process.env.JWT_SECRET;

export const registerUser = async (req, res) => {
  try {
    const foundEmail = await User.findOne({ email: req.validatedData.email });

    if (foundEmail) {
      return res.status(409).send({ message: 'email already exists' });
    }

    const hash = await bcrypt.hash(req.validatedData.password, HASH_ROUNDS);

    const newUser = new User({ ...req.validatedData, password: hash });
    await newUser.save();

    const tokenData = {
      userId: newUser._doc._id,
      name: newUser._doc.name,
    };

    const token = jwt.sign(tokenData, JWT_SECRET, { expiresIn: '30m' });
    res.status(200).send({ token });
  } catch (err) {
    res.status(500).send({
      message: 'An error occurred while processing your request',
    });
  }
};

export const loginUser = async (req, res) => {
  const { email, password } = req.validatedData;

  try {
    const foundUser = await User.findOne({ email });
    if (!foundUser) {
      return res.status(401).send({ message: 'Invalid credentials' });
    }

    const passwordMatch = await bcrypt.compare(password, foundUser.password);
    if (!passwordMatch) {
      return res.status(401).send({ message: 'Invalid credentials' });
    }

    const tokenData = {
      userId: foundUser._id,
      name: foundUser.name,
    };

    const token = jwt.sign(tokenData, JWT_SECRET, { expiresIn: '30m' });
    res.status(200).send({ token });
  } catch (err) {
    res.status(500).send({
      message: 'An error occurred while processing your request',
    });
  }
};
