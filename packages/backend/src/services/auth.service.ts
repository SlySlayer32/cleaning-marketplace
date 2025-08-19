import { User } from '../models/user.model';
import { generateToken } from '../utils/security';
import { hashPassword, comparePasswords } from '../utils/security';
import { BadRequestError, UnauthorizedError } from '../utils/errors';

export class AuthService {
    async register(userData: { email: string; password: string; name: string }): Promise<User> {
        const existingUser = await User.findOne({ email: userData.email });
        if (existingUser) {
            throw new BadRequestError('User already exists');
        }

        const hashedPassword = await hashPassword(userData.password);
        const newUser = new User({ ...userData, password: hashedPassword });
        await newUser.save();

        return newUser;
    }

    async login(email: string, password: string): Promise<{ user: User; token: string }> {
        const user = await User.findOne({ email });
        if (!user || !(await comparePasswords(password, user.password))) {
            throw new UnauthorizedError('Invalid email or password');
        }

        const token = generateToken(user._id);
        return { user, token };
    }

    async getUserById(userId: string): Promise<User | null> {
        return await User.findById(userId);
    }
}