import { Request, Response, NextFunction } from "express";
import { AuthService } from "../Utils/Authentication";
import { logger } from '../Utils/Logger';

const authService = new AuthService();

export function authenticateUser(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers["authorization"];
  const token = authHeader?.split(" ")[1]; 

  if (!token) {
    return res.status(401).json({ error: "טוקן חסר, גישה נדחתה" });
  }

  try {
    const decoded = authService.verifyToken(token);

    (req as any).user = {
      _id: decoded.userId, 
      role: decoded.role
    };

    next();
  } catch (error) {
    return res.status(401).json({ error: "טוקן לא חוקי או שפג תוקפו" });
  }
}
