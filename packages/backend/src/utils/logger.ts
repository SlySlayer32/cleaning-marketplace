import { createLogger, format, transports } from 'winston';

const logger = createLogger({
    level: 'info',
    format: format.combine(
        format.timestamp(),
        format.json()
    ),
    transports: [
        new transports.Console({
            format: format.combine(
                format.colorize(),
                format.simple()
            )
        }),
        new transports.File({ filename: 'error.log', level: 'error' }),
        new transports.File({ filename: 'combined.log' })
    ]
});

// Middleware for logging requests
export const requestLogger = (req, res, next) => {
    logger.info(`Received ${req.method} request for ${req.url}`);
    next();
};

// Function to log errors
export const logError = (error) => {
    logger.error(error.message);
};

// Function to log specific events
export const logEvent = (message) => {
    logger.info(message);
};

export default logger;