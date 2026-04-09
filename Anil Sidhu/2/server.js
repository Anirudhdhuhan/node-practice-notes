const http = require('http');


http.createServer((req,res)=>{
    res.write("<h1>Hi this is me Anirudh Duhoon</h1>") // .write is optional and used to write data in body of the server
    res.end("Hi I am Your first ever node.js server") // .end is a must it is used to end response if not written then server connection will still be open expecting a data that will end it
}).listen(1000);

http.createServer((req,res)=>{
    res.write("<h1>2 Hi this is me Anirudh</h1>") // .write is optional and used to write data in body of the server
    res.end("2 Hi I am Your first ever node.js server") // .end is a must it is used to end response if not written then server connection will still be open expecting a data that will end it
}).listen(2000);



// more than 1 server can be created in a same file