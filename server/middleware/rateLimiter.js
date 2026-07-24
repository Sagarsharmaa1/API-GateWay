import rateLimit from 'express-rate-limit';
import { ENV } from '../config/env.js';

export const apiLimiter = rateLimit({
    windowMs : ENV.RATE_LIMIT_WINDOW_MS,
    max : ENV.RATE_LIMIT_MAX,

    keyGenerator : (req) => (req.user && req.user.id) || ipKeyGenerator(req.ip),
    message : {
        message :'To many request , please try again '
    },
})

export const loginLimiter = rateLimit({
    windowMs : 15 * 60 * 1000,
    max : 5,
    message : {
        message : 'Too many login attempts , please try again in 15 minutes'
    },
});

