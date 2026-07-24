import dotenv from 'dotenv';
dotenv.config();

export const ENV ={
    PORT : process.env.PORT ||3000,
    JWT_SECRET: process.env.JWT_SECRET || 'dev_only_secret_change_me',
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '1h',

};