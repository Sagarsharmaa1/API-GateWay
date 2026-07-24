import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { ENV } from './config/env.js';
import { requestLogger , logger } from './middleware/logger.js';
import authRoutes from './routes/authRoutes.js';
import proxyRoutes from './routes/proxyRoutes.js';

const app = express();


app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(requestLogger);


app.get('/health' ,(req , res)=>{
    res.json({
        status:'ok'
    });
});

app.use('/auth', authRoutes);
app.use('/api' , proxyRoutes);


app.use((req , res) =>{
    res.status(400).json({
        message : 'Route not found'
    });
})

app.use((err , req , res , next)=>{
    logger.error(err.stack);
    res.status(500).json({
        message : 'Internal server error'
    });
})

app.listen(ENV.PORT ,()=>{
    console.log(`app is running on port ${ENV.PORT}`);
})