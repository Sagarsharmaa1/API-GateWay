import dotenv from 'dotenv';
dotenv.config();

export const ENV ={
    PORT : process.env.PORT ||3000,
    JWT_SECRET: process.env.JWT_SECRET || 'dev_only_secret_change_me',
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '1h',
    RATE_LIMIT_WINDOW_MS: Number(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
    RATE_LIMIT_MAX: Number(process.env.RATE_LIMIT_MAX) || 100,
    USER_SERVICE_URL: process.env.USER_SERVICE_URL || 'http://localhost:4001',
    PRODUCT_SERVICE_URL: process.env.PRODUCT_SERVICE_URL || 'http://localhost:4002',

};