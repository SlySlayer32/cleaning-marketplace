import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { json, urlencoded } from 'body-parser';
import { createConnection } from './config/database';
import routes from './api/routes';
import { errorHandler } from './api/middleware/error.middleware';
import { rateLimiter } from './api/middleware/rateLimiter.middleware';
import { config } from './config/app';

const app = express();

// Middleware setup
app.use(cors());
app.use(helmet());
app.use(json());
app.use(urlencoded({ extended: true }));
app.use(rateLimiter);

// Database connection
createConnection();

// API routes
app.use('/api', routes);

// Error handling middleware
app.use(errorHandler);

// Start the server
const PORT = config.port || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;