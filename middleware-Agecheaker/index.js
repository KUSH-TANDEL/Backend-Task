import express from 'express'
const app = express()

function ageCheaker(req,res,next){
    if(!req.query.age || req.query.age<18){
        res.send("you canot access this page")
    }else{
        next()
    }
}

app.use(ageCheaker)


app.get('/',(req,res)=>{
    res.send('Home page')
})
app.get('/login',(req,res)=>{
    res.send('Login page')
})
app.get('/admin',(req,res)=>{
    res.send('Admin page')
})

app.listen(3000)