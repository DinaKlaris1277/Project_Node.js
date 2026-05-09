import mongoose from 'mongoose';
import { logger } from './Logger';

const DB_NAME = 'DinaEtiProject_DB'; 
const URI = `mongodb://127.0.0.1:27017/${DB_NAME}`; 

export const connectDB = async (): Promise<void> => {
    try {
        await mongoose.connect(URI);
        logger.info(`MongoDB Connected successfully to: ${DB_NAME}`);
    } catch (err) {
        logger.error('MongoDB connection error:', err);
        process.exit(1); 
    }
};