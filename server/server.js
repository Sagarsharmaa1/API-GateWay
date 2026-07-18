import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

const app = express();
const port = 3000;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/health' ,(req , res)=>{
    res.json({
        status:'ok'
    });
});

app.get('/',(req ,res)=>{
    res.send("hello");
})

app.listen(port ,()=>{
    console.log(`app is running on port ${port}`);
})