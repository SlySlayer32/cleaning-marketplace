import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { validateLogin, validateRegister } from '../validators/auth.validator';

class AuthController {
    async login(req: Request, res: Response): Promise<void> {
        const { error } = validateLogin(req.body);
        if (error) {
            res.status(400).json({ message: error.details[0].message });
            return;
        }

        try {
            const { email, password } = req.body;
            const token = await AuthService.login(email, password);
            res.status(200).json({ token });
        } catch (err) {
            res.status(401).json({ message: 'Invalid credentials' });
        }
    }

    async register(req: Request, res: Response): Promise<void> {
        const { error } = validateRegister(req.body);
        if (error) {
            res.status(400).json({ message: error.details[0].message });
            return;
        }

        try {
            const user = await AuthService.register(req.body);
            res.status(201).json(user);
        } catch (err) {
            res.status(500).json({ message: 'Error registering user' });
        }
    }
}

export const authController = new AuthController();