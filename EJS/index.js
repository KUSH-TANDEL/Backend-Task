import express from "express"

const app = express()

app.set("view engine","ejs")

app.use(express.urlencoded({extended: false}))

app.get("/",(req,res)=>{
    res.render("addUser")
})

app.post("/submit-user",(req,res)=>{
    res.render("submitUser",req.body)
})

app.get("/users",(req,res)=>{
    const users = ["kush","dhruv","dhruhi","him","veer"]
    res.render("users",{users: users,isLogin:true})
})

console.log("server is running");
app.listen(3000)