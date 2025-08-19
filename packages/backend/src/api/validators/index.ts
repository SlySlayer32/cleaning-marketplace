import { body } from 'express-validator';

export const authValidator = {
    register: [
        body('email').isEmail().withMessage('Please provide a valid email address.'),
        body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long.'),
        body('name').notEmpty().withMessage('Name is required.'),
    ],
    login: [
        body('email').isEmail().withMessage('Please provide a valid email address.'),
        body('password').notEmpty().withMessage('Password is required.'),
    ],
};

export const bookingValidator = {
    createBooking: [
        body('serviceId').notEmpty().withMessage('Service ID is required.'),
        body('customerId').notEmpty().withMessage('Customer ID is required.'),
        body('date').isISO8601().withMessage('Please provide a valid date.'),
    ],
};

export const userValidator = {
    updateProfile: [
        body('email').optional().isEmail().withMessage('Please provide a valid email address.'),
        body('name').optional().notEmpty().withMessage('Name cannot be empty.'),
    ],
};