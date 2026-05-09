import { Request, Response, NextFunction } from "express";

export function authorizeTeacher(req: Request, res: Response, next: NextFunction) {
  const user = (req as any).user;
  
  if (user && user.role === "Teacher") {
    next();
  } else {
    return res.status(403).json({ error: "גישה נדחתה: פעולה זו מורשית למורים בלבד" });
  }
}

