const http = require("http");
const fs = require("fs");
const queryString = require("querystring");

http
  .createServer((req, res) => {
    fs.readFile("form.html", "utf-8", (err, data) => {
      if (err) {
        res.writeHead(500, { "content-Type": "text/plain" });
        res.end("Internal Server Error");
        return;
      }
      res.writeHead(200, { "content-Type": "text/html" });

      if (req.url == "/") {
        res.write(data);
        res.end();
      } else if (req.url == "/submit") {
        let dataBody = "";
        req.on("data", (chunk) => {
          dataBody += chunk;
        });
        req.on("end", () => {
          let rawData = Buffer.concat(dataBody).toString();
          let readableData = queryString.parse(rawData);
          console.log(readableData);
          res.write(readableData.name);
        });
        res.write("<h1>Data Submitted</h1>");
        res.end();
    }
    });
  })
  .listen(120);

// http
//   .createServer((req, res) => {
//     res.writeHead(200, { "content-Type": "text/html" });

//     if (req.url == "/") {
//       res.write(`
//             <form action="/submit" method="post">
//             <input type="text" placeholder="enter name" name="name" />
//             <input type="text" placeholder="enter email" name="email" />
//             <button>Submit</button>
//             </form>
//             `);
//     } else if (req.url == "/submit") {
//       res.write("<h1>Data Submitted</h1>");
//     }
//     res.end();
//   })
//   .listen(120);
