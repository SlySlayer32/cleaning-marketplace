import express from 'express';
import { json, urlencoded } from 'body-parser';
import cors from 'cors';
import { createServer } from 'http';
import { config } from './config';
import { logger } from './utils/logger';
import routes from './api/routes';
import { errorHandler } from './api/middleware/error.middleware';
import { rateLimiter } from './api/middleware/rateLimiter.middleware';

// Initialize the Express application
const app = express();

// Middleware setup
app.use(cors());
app.use(json());
app.use(urlencoded({ extended: true }));
app.use(rateLimiter);

// API routes
app.use('/api', routes);

// Error handling middleware
app.use(errorHandler);

// Start the server
const server = createServer(app);
const PORT = config.app.port || 5000;

server.listen(PORT, () => {
    logger.info(`Server is running on http://localhost:${PORT}`);
});

// Export the app for testing
export default app;