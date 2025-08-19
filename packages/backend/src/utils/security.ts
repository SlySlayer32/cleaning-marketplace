import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import { User } from '../models'; // Adjust the import based on your actual user model path
import { JWT_SECRET, JWT_EXPIRATION } from '../config/auth'; // Ensure these are defined in your auth config

// Function to hash a password using SHA-256
export const hashPassword = (password: string): string => {
    return crypto.createHash('sha256').update(password).digest('hex');
};

// Function to compare a plain password with a hashed password
export const comparePassword = (plainPassword: string, hashedPassword: string): boolean => {
    return hashPassword(plainPassword) === hashedPassword;
};

// Function to generate a JWT token for a user
export const generateToken = (user: User): string => {
    const payload = { id: user.id, email: user.email };
    return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
};

// Middleware to protect routes
export const authenticateToken = (req: Request, res: Response, next: NextFunction): void => {
    const token = req.headers['authorization']?.split(' ')[1];
    if (!token) return res.sendStatus(401); // Unauthorized

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.sendStatus(403); // Forbidden
        req.user = user; // Attach user info to request
        next();
    });
};