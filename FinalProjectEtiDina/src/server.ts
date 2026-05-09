import app from './app';
import http from 'http';
import { connectDB } from './Utils/ConnectDB';
import { logger } from './Utils/Logger';

const PORT = 3000;

const server = http.createServer(app);

connectDB().then(() => {
    logger.info('Database connected successfully');
    server.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
        logger.info(`Server is running on port ${PORT}`);
    });
}).catch((error) => {
    console.log('Failed to connect to database:', error);
    logger.error('Failed to connect to database:', error);
    process.exit(1);
});
