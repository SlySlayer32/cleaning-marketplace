import { Router } from 'express';
import { createUser, getUserProfile, updateUserProfile, deleteUser } from '../controllers/user.controller';
import { validateUserCreation, validateUserUpdate } from '../validators/user.validator';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// Route to create a new user
router.post('/', validateUserCreation, createUser);

// Route to get user profile
router.get('/:id', authenticate, getUserProfile);

// Route to update user profile
router.put('/:id', authenticate, validateUserUpdate, updateUserProfile);

// Route to delete a user
router.delete('/:id', authenticate, deleteUser);

export default router;