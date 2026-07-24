import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { ENV } from '../config/env.js';
import authMiddleware from '../middleware/auth.js';
import { apiLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

router.use(authMiddleware);
router.use(apiLimiter);

router.use('/users' , createProxyMiddleware({
    target : ENV.USER_SERVICE_URL,
    changeOrigin : true,
    pathRewrite : {'^/users' : ''},
}));

router.use('/products' , createProxyMiddleware({
    target : ENV.PRODUCT_SERVICE_URL,
    changeOrigin : true,
    pathRewrite : {'^/products' : ''},
}))

export default router;