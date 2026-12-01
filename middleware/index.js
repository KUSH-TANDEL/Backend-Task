import express from 'express'
const app = express();

app.use((req, res, next)=>{
    console.log(req.url);
    next()
});

app.get('/',(req,res)=>{
    res.send('home page')    
})

app.get('/users',(req,res)=>{
    res.send('users page')    
})

app.get('/products',(req,res)=>{
    res.send('products page')    
})


console.log("server run on 3200");
app.listen(3200)