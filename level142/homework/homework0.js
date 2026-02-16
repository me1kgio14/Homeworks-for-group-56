const http = require('http');

const arr = [
    {name: "giorgi", age: 20},
    {name: "nino", age: 19},
    {name: "ana", age: 21}
]

const server = http.createServer((req,res)=>{
    res.end(JSON.stringify(arr))
})

server.listen(3000,()=>{
    console.log("server is running on port 3000")
})