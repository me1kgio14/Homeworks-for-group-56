const events= require('events');
const eventEmitter = new events.EventEmitter();
const {Buffer}= require("buffer");
const { buffer } = require("stream/consumers");

eventEmitter.on('greet', (name) => {
    console.log(`Hello, ${name}!`);
})
eventEmitter.emit('greet', 'Alice');

const eventListener = (data) => {
    console.log(`Data received: ${data}`);
}

eventEmitter.on('dataReceived', eventListener);
eventEmitter.emit('dataReceived', 642);

process.stdin.on('data', (input)=>{
    console.log(input.toString())
})


process.stdin.on('data', (info) => {
    const clearedInfo = info.toString().trim().toUpperCase();
    console.log(clearedInfo);
});
const myBuffer = Buffer.alloc(5, 'Gio');

console.log(myBuffer.toString());

process.stdin.on('data', (info) => {
    const buffer=Buffer.from(info);
    console.log(buffer);
    console.log(buffer.toString());
})

const buffer1 = Buffer.from('Hello, ');
const stringedBuffer = buffer1.toString();
console.log(stringedBuffer);

const buffer2 = Buffer.from('World!');

buffer2 [4] = 103
console.log(buffer2.toString());