import winston from "winston";
import path from "path";
import { Request, Response, NextFunction } from "express";

const month = new Date().toISOString().slice(0, 7);
const logFileName = path.join("logs", `app-${month}.log`);

export const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp({ format: "DD/MM/YYYY HH:mm:ss" }),
    winston.format.printf(({ timestamp, level, message }: any) => `[${timestamp}] ${level.toUpperCase()}: ${message}`)
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: logFileName }), 
    new winston.transports.File({ filename: "logs/errors.log", level: "error" })  
  ],
});

export const loggerMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const { method, originalUrl } = req;
  
  logger.info(`${method} ${originalUrl}`);
  
  next(); 
};