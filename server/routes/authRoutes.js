import express from 'express';
import jwt from 'jsonwebtoken';
import { ENV } from '../config/env.js';
import { loginLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

//demo user (later with real db)

const users = [{
    id:1,
    username:'demo',
    password:'123pass'
}];

router.post('/login' ,loginLimiter ,(req , res)=>{
    const{username , password} = req.body;

    const user = users.find((u) => u.username === username && u.password === password);


    if(!user){
        return res.status(401).json({
            message: 'Invalid username or password'
        });
    }
    const token = jwt.sign({
        id:user.id,
        username :user.username
        },
        ENV.JWT_SECRET,{
            expiresIn: ENV.JWT_EXPIRES_IN,
        });

        res.json({token});
});

export default router;