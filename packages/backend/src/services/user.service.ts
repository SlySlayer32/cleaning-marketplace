import { User } from '../models'; // Import the User model
import { UserType } from '../../shared/src/types/user.types'; // Import user types
import { logger } from '../utils/logger'; // Import logger utility
import { NotFoundError, ValidationError } from '../utils/errors'; // Import custom error classes

class UserService {
    // Create a new user
    async createUser(userData: UserType): Promise<User> {
        try {
            const user = new User(userData);
            await user.save();
            return user;
        } catch (error) {
            logger.error('Error creating user:', error);
            throw new ValidationError('User creation failed');
        }
    }

    // Get user by ID
    async getUserById(userId: string): Promise<User> {
        try {
            const user = await User.findById(userId);
            if (!user) {
                throw new NotFoundError('User not found');
            }
            return user;
        } catch (error) {
            logger.error('Error fetching user:', error);
            throw new NotFoundError('User not found');
        }
    }

    // Update user by ID
    async updateUser(userId: string, userData: Partial<UserType>): Promise<User> {
        try {
            const user = await User.findByIdAndUpdate(userId, userData, { new: true });
            if (!user) {
                throw new NotFoundError('User not found');
            }
            return user;
        } catch (error) {
            logger.error('Error updating user:', error);
            throw new ValidationError('User update failed');
        }
    }

    // Delete user by ID
    async deleteUser(userId: string): Promise<void> {
        try {
            const user = await User.findByIdAndDelete(userId);
            if (!user) {
                throw new NotFoundError('User not found');
            }
        } catch (error) {
            logger.error('Error deleting user:', error);
            throw new NotFoundError('User not found');
        }
    }
}

export const userService = new UserService();