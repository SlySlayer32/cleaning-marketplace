import { body } from 'express-validator';

export const bookingValidator = [
    body('customerId')
        .isMongoId()
        .withMessage('Customer ID must be a valid MongoDB ObjectId.'),
    body('providerId')
        .isMongoId()
        .withMessage('Provider ID must be a valid MongoDB ObjectId.'),
    body('serviceId')
        .isMongoId()
        .withMessage('Service ID must be a valid MongoDB ObjectId.'),
    body('date')
        .isISO8601()
        .toDate()
        .withMessage('Date must be a valid ISO 8601 date.'),
    body('time')
        .notEmpty()
        .withMessage('Time is required.')
        .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
        .withMessage('Time must be in HH:mm format.'),
    body('notes')
        .optional()
        .isString()
        .withMessage('Notes must be a string.'),
];