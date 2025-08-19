import { Router } from 'express';
import { createBooking, getBooking, updateBooking, deleteBooking } from '../controllers/booking.controller';
import { validateBooking } from '../validators/booking.validator';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// Route to create a new booking
router.post('/', authenticate, validateBooking, createBooking);

// Route to get a specific booking by ID
router.get('/:id', authenticate, getBooking);

// Route to update a booking by ID
router.put('/:id', authenticate, validateBooking, updateBooking);

// Route to delete a booking by ID
router.delete('/:id', authenticate, deleteBooking);

export default router;