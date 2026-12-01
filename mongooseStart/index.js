import mongoose from "mongoose";
import express from "express"
import studentModel from "./model/studentModel.js";

const app = express();
app.use(express.json())

await mongoose.connect("mongodb://localhost:27017/school").then(()=>{

    console.log("connected");
    
})

app.get("/", async (req,res)=>{
    const studentData = await studentModel.find()    
    res.send(studentData)
})

app.post("/save", async (req,res)=>{
    const {name, age} = req.body;
    if(!req.body || !name || !age ){
        res.send({
            massage:"Please provide all required fields",
            success:"false"
        })
        return false;
    }



    const studentData = await studentModel.create(req.body)   
    res.send({
        massage:"data stored successfully",
        success:"true",
        storeddata:studentData 
    })
})



console.log("server is running");

app.listen(3200)