import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.send({ message: 'This is the Auth route' });
});

export default router;
