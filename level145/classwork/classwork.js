const http = require("http")

let books = []


const server = http.createServer((req,res)=>{
    switch(req.method){
        case "GET":
            if (books.length === 0){
                return res.statusCode = 404
            }
            res.statusCode = 200
            return res.end(JSON.stringify(books))
    }
})

server.listen(3000,()=>{
    console.log("server is running on port 3000")
})