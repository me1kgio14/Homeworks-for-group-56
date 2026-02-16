const http = require('http');
const path = require('path');
const querystring = require('querystring');
const {URL} = require('url')

const server = http.createServer((req,res)=>{
    const url = new URL(`http://localhost:3000${req.url}`)
    console.log(url.pathname)
    console.log(url.searchParams)
    const parsed = querystring.parse(url.search.slice(1))
    // console.log(parsed["name"])
    res.end(JSON.stringify({pathname: url.pathname, parsed}))
})

server.listen(3000,()=>{
    console.log("server is running on port 3000")
})
