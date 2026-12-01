import express from "express"
import { MongoClient, ObjectId } from "mongodb"

const dbname = "school"
const url = "mongodb://localhost:27017"
const client = new MongoClient(url)

const app = express()

app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.set("view engine","ejs")

client.connect().then((connection)=>{
    const db = connection.db(dbname)

    app.get("/api",async (req,res)=>{
        const collection = db.collection("students")
        const student = await collection.find().toArray()
        res.send(student)
        
    })
    app.get("/",async (req,res)=>{
        const collection = db.collection("students")
        const students = await collection.find().toArray()
        res.render("students", { students })
        
    })

    app.get('/add',(req,res)=>{
        res.render("add-student")
    })

    app.post("/add-student",async (req,res)=>{

        const collection = db.collection("students")
        const result = await collection.insertOne(req.body)
        console.log(result);
        
        res.send("data send")
        
    })
    app.post("/add-student-api",async (req,res)=>{
        const {name, age} = req.body
        if(!name || !age){
            res.send({message: "Name and age are required", success: false})
            return false
        }

        const collection = db.collection("students")
        const result = await collection.insertOne(req.body) 
        res.send({message: "Student added successfully", success: true})       
    })

    app.delete("/delete/:id",async (req,res)=>{
        console.log(req.params.id);
        const collection = db.collection("students")
        const result = await collection.deleteOne({_id: new ObjectId(req.params.id)})
        if(result){
            res.send({message: "Student deleted successfully", success: true})
        }else{
            res.send({message: "Student not found", success: false})
        }
        
    })
    app.get("/delete/:id",async (req,res)=>{
        console.log(req.params.id);
        const collection = db.collection("students")
        const result = await collection.deleteOne({_id: new ObjectId(req.params.id)})
        if(result){
            res.send('<h1>Student deleted successfully</h1>')
        }else{
            res.send('<h1>Student not found</h1>')
        }
        
    })

    app.get("/update/:id",async (req,res)=>{
        const id = req.params.id
        console.log(id);
        const collection =db.collection("students")
        const result = await collection.findOne({_id: new ObjectId(req.params.id)})
        res.render("update-student", { student: result })
        
    })

    app.post("/updated/:id",(req,res)=>{
        const collection = db.collection("students")
        const filter = {_id:new ObjectId(req.params.id)}
        const update = {$set:req.body}
        const result = collection.updateOne(filter,update)
        if(result){
            res.send("Data updated")
        }else{
            res.send("Data not updated")
        }
    })



})




console.log("server is running");


app.listen(3000)