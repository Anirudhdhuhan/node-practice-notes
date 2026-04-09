const os = require("os"); // os is a module that needs to be imported

console.log(os.platform());
console.log(os.hostname());

console.log(process.cwd()); // process is a global object and is never required to import anywhere direct use it
console.log(process.pid);
