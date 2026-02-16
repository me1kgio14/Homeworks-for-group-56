
const process=require("process")
const os =require("os")
const obj ={
    uptime:console.log(os.uptime()),
    hostname:console.log(os.hostname()),
    argv:console.log(process.argv[1]),
    type:console.log(os.type()),
    IP:console.log(os.networkInterfaces())
}

obj