const http = require('http');

let books = [
  { id: 1, name: "Atomic Habits", price: 25 },
  { id: 2, name: "The Psychology of Money", price: 20 },
  { id: 3, name: "Clean Code", price: 35 },
  { id: 4, name: "The Pragmatic Programmer", price: 40 },
  { id: 5, name: "Rich Dad Poor Dad", price: 18 },
  { id: 6, name: "Deep Work", price: 22 },
  { id: 7, name: "Think and Grow Rich", price: 15 },
  { id: 8, name: "The Alchemist", price: 17 },
  { id: 9, name: "Zero to One", price: 23 },
  { id: 10, name: "Trading in the Zone", price: 30 }
];


const reader = (req,callback) =>{
    let body = ""

    req.on("data",chunk => {
        body +=chunk.toString()
    })

    req.on("end", ()=>{
        callback(JSON.parse(body))
    })
}

const server = http.createServer((req,res)=>{
    switch(req.method){
        case "GET":
            return res.end(JSON.stringify(books))
        case "POST":
            reader(req,info => {
                if (Object.keys(info).length === 0) return res.end("product is empty")

                const checker = books.map (product => product.id)
                if (checker.includes(info.id)) return res.end("product with same id already exists")

                books.push(info)
                return res.end(JSON.stringify(books))
            })
            return
        case "PUT":
            reader(req,info =>{
                const newId= books.filter(newObj => newObj.id === info.id)
                if (newId.length===0) return res.end("this id is incorrect")

                if (newId[0].name===info.name && newId[0].price===info.price && newId[0].id === info.id) return res.end("product with same name and price already exists")

                books[books.indexOf(newId[0])]=info
                return res.end(JSON.stringify(books))
        
            })
            return
        case "DELETE":
            reader(req,info =>{
                const {id}= info

                const allIds = books.map(product => product.id)
                if (!allIds.includes(id)) return res.end("this id is incorrect")

                books = books.filter(product => product.id !== id)
                return res.end(JSON.stringify(books))
                
            });
        return

    }
})

server.listen(3000,()=>{
    console.log("server is running on port 3000")
})