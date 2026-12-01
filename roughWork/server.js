const http = require ("http");
http.createServer((req,res)=>{
    res.setHeader("Content-Type","text/html");
    res.write("<h3>kush</h3>")
    res.end("hello world 123")
}).listen(8000)