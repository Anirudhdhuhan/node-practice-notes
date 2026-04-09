import express from "express";
import path from 'path'

const app = express();

app.use(express.urlencoded({ extended: false })); // express.urlencoded is a express built in middleware used to get the body of the req aasaan bhasha me joh bhi ham input me likh k bhej rahe hain log in button se voh data hame req.body me mil jaaye
app.use(express.static('public'));// express.static is also a built in middleware of express js which is used to load static file for e.x. style.css is a static file we can load it through this middleware



app.get("/", (req, res) => {
    const filePath = path.resolve("view/home.html")
  res.sendFile(filePath);
});

app.get("/login", (req, res) => {
  res.send(`<form action="/submit" method="post">
        <input type='text' placeholder='enter email' name="email"/>
        <input type='text' placeholder='enter password' name="password"/>
        <button>Log in</button>
        </form`);
});

app.post("/submit", (req, res) => {
  console.log("user login details are: ", req.body);
  res.send("Submit Page");
});

app.get("/users", (req, res) => {
  res.send("Users Page");
});

app.listen(400);
