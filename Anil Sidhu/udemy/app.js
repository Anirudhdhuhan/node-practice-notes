const http = require("http");
// import http from "http";

http.createServer((req,res)=>{
    if(req.url == "/" && req.method == "GET"){

        const users = [
            { id: 1, name: "Anirudh", role: "Developer" },
            { id: 2, name: "Ravi", role: "Tester" },
            { id: 3, name: "Neha", role: "Manager" }
          ];

          res.writeHead(200, {"Content-Type":"application/json"}); //Older style to write head
          res.end(JSON.stringify(users));
    }
    else {
        res.writeHead(500, {"Content-type": "application/json"}) //Older style to write head
        res.end(JSON.stringify({message: "Not Found"}))
    }
}).listen(300)