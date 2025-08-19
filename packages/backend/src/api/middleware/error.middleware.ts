import { Request, Response, NextFunction } from 'express';
import { logger } from '../../utils/logger';
import { CustomError } from '../../utils/errors';

// Error handling middleware
const errorHandler = (err: CustomError, req: Request, res: Response, next: NextFunction) => {
    // Log the error details
    logger.error(err.message, { stack: err.stack });

    // Set the response status code
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        status: 'error',
        statusCode,
        message: err.message || 'Internal Server Error',
    });
};

export default errorHandler;