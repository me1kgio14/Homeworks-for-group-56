const fs = require('fs');
const writingData = fs.createWriteStream("./output.txt");

process.stdin.on('data', (data) =>{
    writingData.write(data)
    
})



process.stdin.on('end', () => {
  writingData.end();
  console.log('Input saved and stream closed.');
});