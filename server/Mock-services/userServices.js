import express from 'express';
const app = express();
const PORT = process.env.PORT || 4001;
app.use(express.json());


const users = [
  { id: 1, name: "Sagar Sharma" },
  { id: 2, name: "Saarthak Tyagi" },
  { id: 3, name: "Roshan Patel" },
  { id: 4, name: "Kashish Verma" }
];

app.get('/' ,(req , res)=>{
    res.json(users);
})

app.get('/health' ,(req , res)=>{
    res.json({
        status:'ok'
    });
});

app.get('/:id' ,(req , res)=>{
    const id = Number(req.params.id);

    const user = users.find(u => u.id === id);
    if(!user){
        return res.status(404).json({
            message:"user not found"
        });
    }
    res.json(user);
})

app.listen(PORT, () => console.log(`User service running on port ${PORT}`));