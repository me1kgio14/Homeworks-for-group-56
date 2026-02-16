const {readFile, read} = require('fs');

const getData = (err, data) => {
    if (err) {
        console.log('Error reading file:', err);
    }
    else {
        console.log('File data:', data);
    }
}

readFile('./main.txt', "utf8", getData);
readFile('./data.json', "utf8", getData);