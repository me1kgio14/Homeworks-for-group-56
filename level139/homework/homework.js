const os =require("os")

console.log(process.platform)

const args = process.argv.slice(2)
args.forEach((arg)=>{
    console.log(arg)
})


console.log(os.type())
console.log(os.version())
console.log(os.totalmem())
console.log(os.freemem())
console.log(os.homedir())
console.log(os.uptime())
console.log("normal message")
console.warn("warning message")
console.error("error message")

const object = {name:"Alice", age:30, city:"New York", occupation:"Engineer"}
console.table(object)