const {Buffer} = require("buffer");

const myBuffer = Buffer.from("George");


process.stdin.on("data", info =>{
    const input = info 
    const newBuffer = Buffer.concat([myBuffer, input]);
    process.stdout.write(newBuffer.toString());
})
