import { Router } from 'express';
import validateRequest from '../middlewares/validateRequest.js';
import { loginSchema, registerSchema } from '../validations/userValidation.js';
import { loginUser, registerUser } from '../controllers/authController.js';

const router = Router();

router.post('/register', validateRequest(registerSchema), registerUser);

router.post('/login', validateRequest(loginSchema), loginUser);

export default router;
