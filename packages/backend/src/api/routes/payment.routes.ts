import { Router } from 'express';
import { processPayment, getPaymentStatus } from '../controllers/payment.controller';
import { validatePayment } from '../validators/payment.validator';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// Route to process a payment
router.post('/process', authenticate, validatePayment, processPayment);

// Route to get the status of a payment
router.get('/status/:paymentId', authenticate, getPaymentStatus);

export default router;