import { Request, Response } from 'express';
import { UserService } from '../services/user.service';
import { User } from '../models/user.model';
import { validateUser } from '../validators/user.validator';
import { handleError } from '../utils/errors';

export class UserController {
    private userService: UserService;

    constructor() {
        this.userService = new UserService();
    }

    public async getUser(req: Request, res: Response): Promise<void> {
        try {
            const userId = req.params.id;
            const user: User | null = await this.userService.getUserById(userId);
            if (!user) {
                res.status(404).json({ message: 'User not found' });
                return;
            }
            res.status(200).json(user);
        } catch (error) {
            handleError(res, error);
        }
    }

    public async createUser(req: Request, res: Response): Promise<void> {
        try {
            const { error } = validateUser(req.body);
            if (error) {
                res.status(400).json({ message: error.details[0].message });
                return;
            }
            const newUser: User = await this.userService.createUser(req.body);
            res.status(201).json(newUser);
        } catch (error) {
            handleError(res, error);
        }
    }

    public async updateUser(req: Request, res: Response): Promise<void> {
        try {
            const userId = req.params.id;
            const { error } = validateUser(req.body);
            if (error) {
                res.status(400).json({ message: error.details[0].message });
                return;
            }
            const updatedUser: User | null = await this.userService.updateUser(userId, req.body);
            if (!updatedUser) {
                res.status(404).json({ message: 'User not found' });
                return;
            }
            res.status(200).json(updatedUser);
        } catch (error) {
            handleError(res, error);
        }
    }

    public async deleteUser(req: Request, res: Response): Promise<void> {
        try {
            const userId = req.params.id;
            const deletedUser: User | null = await this.userService.deleteUser(userId);
            if (!deletedUser) {
                res.status(404).json({ message: 'User not found' });
                return;
            }
            res.status(204).send();
        } catch (error) {
            handleError(res, error);
        }
    }
}