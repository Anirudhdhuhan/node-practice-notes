const http = require ("http");

http.createServer((req,res)=>{

    // console.log(req);
    // console.log(req.url);  //  --> '/' for this code
    // console.log(req.headers);
    // console.log(req.headers.host);  // localhost:2000 for this code
    // console.log(req.method)  // which method get,post etc.

if(req.url =="/"){
    res.write("<h1>Home Page</h1>")
}

 else if(req.url =="/login"){
    res.write("<h1>Login Page</h1>")
}
else{
    res.write("<h1>Other Page</h1>")
}

    res.end("Hello");
}).listen(2000)