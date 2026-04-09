import express from "express";
import { MongoClient } from "mongodb";

const dbname = "inventory";
const url ="mongodb+srv://dummy-user:F2UXybhNYiaOcrnc@cluster1.fvn4w6g.mongodb.net/";
const client = new MongoClient(url);
const app = express();
app.use(express.urlencoded({ extended: true }));
client.connect().then((connection) => {
const db = connection.db(dbname);
app.get("/api", async (req, res) => {
    const collection = db.collection("items");
    const items = await collection.find().toArray();
    res.send(items);
  });
app.set("view engine", "ejs");
app.get("/add", (req, res) => {
    res.render(`add-item`);
  });
app.post("/add-item", async (req, res) => {
    console.log(req.body);
    const collection = db.collection("items");
    const result = await collection.insertOne(req.body);
    // const items = await collection.find().toArray();
    res.send("data saved");
  });
app.listen(3200);
});
