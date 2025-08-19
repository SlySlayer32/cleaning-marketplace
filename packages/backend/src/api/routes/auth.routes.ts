import { Router } from 'express';
import { login, register } from '../controllers/auth.controller';
import { validateLogin, validateRegister } from '../validators/auth.validator';

const router = Router();

// Route for user login
router.post('/login', validateLogin, login);

// Route for user registration
router.post('/register', validateRegister, register);

export default router;