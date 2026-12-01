import express from 'express'
import path from 'path'
const app = express()

const abspath = path.resolve('view')

const publicPath = path.resolve("public")

app.use(express.static(publicPath))

app.use(express.static(publicPath))

app.get('/', (req, res) => {   
    res.sendFile(abspath + '/home.html')  
})

app.get('/login', (req, res) => {
    res.sendFile(abspath+'/login.html')  
})

app.use((req,res)=>{
   res.status(404).sendFile(abspath + '/404Page.html')
})


app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})