import fs from 'fs';
import path from 'path'
import { fileURLToPath } from 'url';
import winston from 'winston';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const logDir = path.join(__dirname , ".." ,'logs');

if(!fs.existsSync(logDir)){
    fs.mkdirSync(logDir);
}

export const logger = winston.createLogger({
    level :'info',
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.printf(({
            timestamp , level , message 
        }) => `[${timestamp}] ${level.toUpperCase()}: ${message}`) 
    ),
    transports: [
        new winston.transports.Console(),
        new winston.transports.File({ filename: path.join(logDir, 'gateway.log') }),
        ],
});

export const requestLogger = (req , res , next)=>{
    const start = Date.now();
    res.on('finish' ,()=>{
        const duration = Date.now()-start;
        const user = (req.user && req.user.username) ||req.ip;
        logger.info(`${req.method} ${req.originalUrl} ${req.statusCode} ${duration}ms -${user}`);
    });

    next();
}
