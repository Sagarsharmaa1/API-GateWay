import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { ENV } from './config/env.js';
import { requestLogger , logger } from './middleware/logger.js';
import authRoutes from './routes/authRoutes.js';
 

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

app.get('/',(req ,res)=>{
    res.send("hello");
})

app.listen(ENV.PORT ,()=>{
    console.log(`app is running on port ${ENV.PORT}`);
})