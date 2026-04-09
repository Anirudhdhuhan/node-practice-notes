const path = require('path')
const file = 'peter.txt'

// These are path modules
console.log(path.extname(file));
console.log(path.dirname(file));
console.log(path.basename(file));

console.log(path.resolve(file));
console.log(path.isAbsolute(file));


// These are global constants
console.log(__dirname);
console.log(__filename);
