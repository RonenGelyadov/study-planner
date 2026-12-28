import { Router } from 'express';
import authRouter from './routes/auth.js';
import coursesRouter from './routes/courses.js';
import tasksRouter from './routes/tasks.js';

const router = Router();

router.use('/api/auth', authRouter);
router.use('/api/courses', coursesRouter);
router.use('/api/tasks', tasksRouter);

export default router;
