const readline = require('readline');
const fs = require('fs');

const myInterface = readline.createInterface({
    input:fs.createReadStream('./main.txt'),
})
let online =1
myInterface.on('line', (line) => {
    console.log(`${online} Line from file:`, line);
    online++;
});
