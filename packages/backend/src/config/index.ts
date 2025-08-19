import { config as dotenvConfig } from 'dotenv';

dotenvConfig();

const config = {
  app: {
    port: process.env.APP_PORT || 3000,
    env: process.env.NODE_ENV || 'development',
  },
  db: {
    url: process.env.DATABASE_URL || 'mongodb://localhost:27017/cleaning-marketplace',
  },
  auth: {
    jwtSecret: process.env.JWT_SECRET || 'your_jwt_secret',
    jwtExpiration: process.env.JWT_EXPIRATION || '1h',
  },
};

export default config;