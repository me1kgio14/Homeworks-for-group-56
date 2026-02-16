const {readFile} = require ('fs/promises')

const fn = async (path,format) => {
    try {
        const data = await readFile(path, format);
        console.log('File data:', data);
    }
    catch (err) {
        console.log('Error reading file:', err);
    }
}

fn('./main.txt','utf8')