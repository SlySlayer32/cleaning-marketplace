import express from 'express';
import { json, urlencoded } from 'body-parser';
import cors from 'cors';
import { logger } from '../utils/logger';
import { errorHandler } from '../api/middleware/error.middleware';
import { rateLimiter } from '../api/middleware/rateLimiter.middleware';

const app = express();

// Middleware setup
app.use(cors());
app.use(json());
app.use(urlencoded({ extended: true }));
app.use(rateLimiter);
app.use(logger);

// Health check route
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK' });
});

// Error handling middleware
app.use(errorHandler);

export default app;