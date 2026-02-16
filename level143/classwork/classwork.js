const http = require('http');

const server = http.createServer((req,res)=>{
    const url = new URL(`http://localhost:3000${req.url}`)
    console.log(url)
    console.log(url.hostname)
    console.log(url.pathname)
    console.log(url.searchParams)
    res.end("hello world")
})

server.listen(3000,()=>{
    console.log("server is running on port 3000")
})