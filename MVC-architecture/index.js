import express from "express"
import { userHandle } from "./controller/userController.js";

const app = express()

app.set("view engine", "ejs")

app.get('/',userHandle)


console.log("server is running");
app.listen(3000)