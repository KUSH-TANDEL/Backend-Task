import express from "express"
import data from "./users.json" with {type:"json"}

const app = express()

app.get("/",(req,res)=>{    
    res.send(data)
})

app.get("/user/:id",(req,res)=>{
    const id = req.params.id 
    let filterData = data.filter((user)=>user.id==id)    
    res.send(filterData)
})
app.get("/userName/:name",(req,res)=>{
    const name = req.params.name 
    let filterData = data.filter((user)=>user.name.toLowerCase()==name.toLowerCase())    
    res.send(filterData)
})


console.log("Server is running");
app.listen(3000)