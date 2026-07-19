import express from 'express';

const app = express();
const PORT = process.env.PORT || 4002;
app.use(express.json());

const products =[
    {id:101 , name : "keyboard" , price: 500},
    {id:102 , name : "monitor" , price:5000},
]

app.get('/' , (req , res)=>{
    res.json(products)
})

app.get('/health' ,(req , res)=>{
    res.json({
        status:'ok'
    });
});

app.get('/:id' ,(req , res)=>{
    const id = Number(req.params.id);

    const product = products.find(u => u.id === id);

    if(!product){
        return res.status(404).json({
            message : "Product not found",
        });
    }
    res.json(product);
})

app.listen(PORT, () => console.log(`Product service running on port ${PORT}`));
