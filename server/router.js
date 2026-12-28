import { Router } from 'express';
import authController from './controllers/authController.js';
import coursesController from './controllers/coursesController.js';
import tasksController from './controllers/tasksController.js';

const router = Router();

router.use('/api/auth', authController);
router.use('/api/courses', coursesController);
router.use('/api/tasks', tasksController);

export default router;
