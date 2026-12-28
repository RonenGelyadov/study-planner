import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.send({ message: 'This is the Tasks route' });
});

export default router;
