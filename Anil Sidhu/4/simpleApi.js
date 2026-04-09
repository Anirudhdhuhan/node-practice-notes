const http = require("http");

const usersData = [
  {
    name: "anirudh",
    age: 25,
    email: "anirudh.duhoon@gmail.com",
  },
  {
    name: "ani",
    age: 2,
    email: "anirudh@gmail.com",
  },
  {
    name: "rudh",
    age: 5,
    email: ".duhoon@gmail.com",
  },
];
http
  .createServer((req, res) => {
    res.setHeader("Content-Type", "application/json"); //newer style to write head
    res.write(JSON.stringify(usersData));
    res.end();
  })
  .listen(500);
