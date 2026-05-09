import express, { Application, Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import identificationRouter from './Routers/Identification/identificationRouter';
import teacherRouter from './Routers/Teacher/teacherRouter';
import studentRouter from './Routers/Student/studentRouter';
import { errorHandler } from './Middlewares/errorHendling';
import { logRequestToFile } from './Middlewares/loggerMid'; 

const app: Application = express();

app.use(cors({
  origin: ['http://localhost:3001', 'http://127.0.0.1:3001'],
  credentials: true
}));
app.use(express.json());

app.use(logRequestToFile);

app.use('/auth', identificationRouter);
app.use('/teacher', teacherRouter);
app.use('/student', studentRouter);

app.use(errorHandler);

export default app;