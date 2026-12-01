import express from "express"
import path from "path"
const app = express()

app.use(express.urlencoded({ extended:true }))
app.use(express.static("public"))

app.get("/", (req, res) => {
    const filepath = path.resolve("./view/home.html")
  res.sendFile(filepath)
})  



app.get("/login", (req, res) => {
  res.send(`
    <form action="/submit" method="post">
      <input type="text" placeholder="email" name="email" />
      <input type="text" placeholder="Password" name="password" />
      <button type="submit">Login</button>
    </form>
  `)
})  

app.post("/submit", (req, res) => {
    console.log(req.body);
  res.send("<h1>Submit page</h1>")
})  

app.get("/user", (req, res) => {
  res.send("<h1>user page</h1>")
})  

console.log("server is running");

app.listen(3000)