const http = require("http");
const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/html"); // browser somehow knows about h1 but not h2 so to make the file content properly html, we write .setHeader like this
  res.end("<h2>h2 tag</h2>");
  process.exit(); // page will load once if try to refresh it won't load
});

server.listen(456);
