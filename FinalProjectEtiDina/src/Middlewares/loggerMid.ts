import { Request, Response, NextFunction } from "express";
import { logger } from "../Utils/Logger";

export function logRequestToFile(req: Request, res: Response, next: NextFunction) {
  const { method, url } = req;

  res.on('finish', () => {
    logger.info(`{${method}} ${url} - Status: ${res.statusCode}`);
  });

  next();
}

export function logRequest(req: Request, res: Response, next: NextFunction) {
  const { method, url } = req;
  
  res.on('finish', () => {
    console.log(`[${new Date().toISOString()}] ${method} ${url} | Status: ${res.statusCode}`);
  });

  next();
}