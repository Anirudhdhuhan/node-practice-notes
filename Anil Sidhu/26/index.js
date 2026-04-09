import express from "express";
import { MongoClient } from "mongodb";

const dbname = "inventory";
const url = "mongodb+srv://dummy-user:F2UXybhNYiaOcrnc@cluster1.fvn4w6g.mongodb.net/";
const client = new MongoClient(url);

async function dbConnection() {
  await client.connect();
  const db = client.db(dbname);
  const collection = db.collection("items");
  const result = await collection.find().toArray();
  console.log(result);
}

dbConnection();

const app = express();
app.get("", (req, res) => {
  res.send("hi");
});

app.listen(400);
