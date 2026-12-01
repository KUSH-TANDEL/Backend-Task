import express from "express"
const app = express()

function cheakAgeRouteMiddleware(req,res,next){
    if(!req.query.age || req.query.age < 18){
        res.send("you are not allow to use this website")
    }else{
        next()
    }

}



app.get('/',(req,res)=>{
    res.send("<h1>home page<h1>")
})

app.get('/login',(req,res)=>{
    res.send("<h1>login page<h1>")
})

app.get('/users',cheakAgeRouteMiddleware,(req,res)=>{
    res.send("<h1>users page <h1>")
})

app.get('/products',(req,res)=>{
    res.send("<h1>products page <h1>")
})


console.log("server is runing");


app.listen(3000)