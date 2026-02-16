const fs =require("fs")

const func = async()=>{
    const data = await fs.promises.readFile("data.json","utf-8")
    console.log(JSON.parse(data))
}

func()