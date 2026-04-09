const arg = process.argv;
const http = require("http");
//  console.log("------->",arg) // it gives 4 things 1. path where node is installed 2. Path to your file 3. arguments passed with cmd

//  console.log("------->",arg[0]) // prints only data I've told in 1st point above
//  console.log("------->",arg[1]) // prints only data I've told in 2nd point above

//  console.log("------->",arg[2]) // prints the first argument I've have passed after the normal command

const port = arg[2];
http.createServer((req,res)=>{
res.write("Running on port number");
// res.write("Running on port number", port);

res.end();
}).listen(port)