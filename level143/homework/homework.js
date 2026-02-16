const http = require('http');

const server = http.createServer((req,res)=>{
    const method = req.method

    if (method === "GET"){
        res.end("hello world")
    }
    else if (method === "POST"){
        console.log("post request received")
    }

    else if (method === "PUT"){
        console.log("put request received")
    }
    else if (method === "DELETE"){
        console.log("delete request received")
    }
    else {
        console.log("other request received")
    }
})

server.listen(3000,()=>{
    console.log("server is running on port 3000")
})