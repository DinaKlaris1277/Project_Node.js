import { Request, Response, NextFunction } from 'express';
import { User } from '../Models_Service/User/userModel';

export const registerValidation = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, userId, password } = req.body;

        if (!email || !userId || !password) {
            return res.status(400).json({ message: "חובה להזין אימייל, תעודת זהות וסיסמה" });
        }

        if (password.length < 8) {
            return res.status(400).json({ message: "הסיסמה חייבת להיות לפחות 8 תווים" });
        }

        let hasLetter = false;
        let hasNumber = false;

        for (const char of password) {
            if (char >= '0' && char <= '9') {
                hasNumber = true;
            } else if ((char >= 'a' && char <= 'z') || (char >= 'A' && char <= 'Z')) {
                hasLetter = true;
            }
        }

        if (!hasLetter || !hasNumber) {
            return res.status(400).json({ 
                message: "הסיסמה חייבת להכיל גם אותיות וגם מספרים" 
            });
        }

        const existingUser = await User.findOne({ 
            $or: [{ email: email }, { userId: userId }] 
        });

        if (existingUser) {
            return res.status(400).json({ 
                message: "האימייל או תעודת הזהות כבר קיימים במערכת" 
            });
        }

        next();

    } catch (error) {
        res.status(500).json({ message: "שגיאה בתהליך אימות הנתונים" });
    }
};
