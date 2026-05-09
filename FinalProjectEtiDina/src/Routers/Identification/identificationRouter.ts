import { Router, Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { UserService } from '../../Models_Service/User/userService';
import { registerValidation } from '../../Middlewares/userValidation';
import { logger } from '../../Utils/Logger';

const router = Router();
const userService = new UserService();

router.post('/register', registerValidation, async (req: Request, res: Response, next: NextFunction) => {
    try {
        await userService.createUser(req.body);
        res.status(201).json({ message: "משתמש נרשם בהצלחה" });
    } catch (err) {
        next(err);
    }
});

router.post('/login', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body;
        const user = await userService.findUserByEmail(email);

        if (!user || !(await user.comparePassword(password))) {
            logger.warn(`Login failed for email: ${email}`);
            const error: any = new Error("אימייל או סיסמה שגויים");
            error.statusCode = 401;
            return next(error);
        }

        const token = jwt.sign(
            { userId: user._id, role: user.role },
            process.env.JWT_SECRET || 'my_secret_key',
            { expiresIn: '1d' }
        );

        res.json({ 
            message: "התחברת בהצלחה", 
            token,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (err) {
        next(err);
    }
});

export default router;