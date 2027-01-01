import { Router } from 'express';
import auth from '../middlewares/auth.js';
import validateRequest from '../middlewares/validateRequest.js';
import { editTaskSchema } from '../validations/taskValidation.js';
import { editTask, deleteTask } from '../controllers/tasksController.js';

const router = Router();

router.put('/:id', auth, validateRequest(editTaskSchema), editTask);

router.delete('/:id', auth, deleteTask);

export default router;
