import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models'; // Adjust the import based on your actual User model path
import { UnauthorizedError } from '../utils/errors'; // Custom error class for unauthorized access

const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers['authorization']?.split(' ')[1]; // Bearer token

    if (!token) {
        return next(new UnauthorizedError('No token provided.'));
    }

    jwt.verify(token, process.env.JWT_SECRET as string, async (err, decoded) => {
        if (err) {
            return next(new UnauthorizedError('Failed to authenticate token.'));
        }

        try {
            const user = await User.findById(decoded.id); // Assuming the token contains the user ID
            if (!user) {
                return next(new UnauthorizedError('User not found.'));
            }

            req.user = user; // Attach user to request object
            next();
        } catch (error) {
            return next(new UnauthorizedError('Failed to authenticate user.'));
        }
    });
};

export default authMiddleware;