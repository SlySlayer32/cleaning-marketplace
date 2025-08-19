import { config } from 'dotenv';

config();

const authConfig = {
    jwtSecret: process.env.JWT_SECRET || 'your_jwt_secret',
    jwtExpiration: process.env.JWT_EXPIRATION || '1h',
    refreshTokenSecret: process.env.REFRESH_TOKEN_SECRET || 'your_refresh_token_secret',
    refreshTokenExpiration: process.env.REFRESH_TOKEN_EXPIRATION || '30d',
};

export default authConfig;