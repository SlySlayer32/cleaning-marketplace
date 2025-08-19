import { body } from 'express-validator';

// Validation schema for user profile requests
export const userValidator = [
    body('name')
        .isString()
        .withMessage('Name must be a string')
        .notEmpty()
        .withMessage('Name is required'),
    
    body('email')
        .isEmail()
        .withMessage('Email must be a valid email address')
        .notEmpty()
        .withMessage('Email is required'),
    
    body('password')
        .isString()
        .withMessage('Password must be a string')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long')
        .notEmpty()
        .withMessage('Password is required'),

    body('phone')
        .optional()
        .isString()
        .withMessage('Phone must be a string')
        .isLength({ min: 10, max: 15 })
        .withMessage('Phone number must be between 10 and 15 characters long'),
];