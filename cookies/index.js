import express from "express"

const app = express()

app.get("/",(req,res)=>{
    res.send("Hello, World!")
})

console.log("server is running");


app.listen(3200)