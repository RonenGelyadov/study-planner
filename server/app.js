import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import chalk from 'chalk';
import cors from 'cors';
import path from 'path';
import router from './router.js';

const PORT = process.env.PORT || 3000;

await mongoose.connect(process.env.DB_URL);
console.log(chalk.greenBright('mongodb connected'));

const app = express();

app.use(
  cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  }),
);

app.use(express.json());

app.use(express.static(path.join(import.meta.dirname, 'public')));

app.use(router);

app.use((req, res, next) => {
  res.status(404).send({ message: 'Not Found' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
