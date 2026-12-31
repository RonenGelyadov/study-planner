import { Router } from 'express';
import auth from '../middlewares/auth.js';
import validateRequest from '../middlewares/validateRequest.js';
import courseSchema from '../validations/courseValidation.js';
import {
  getCourses,
  addCourse,
  editCourse,
  deleteCourse,
} from '../controllers/coursesController.js';

const router = Router();

router.get('/', auth, getCourses);

router.post('/', auth, validateRequest(courseSchema), addCourse);

router.put('/:id', auth, validateRequest(courseSchema), editCourse);

router.delete('/:id', auth, deleteCourse);

export default router;
