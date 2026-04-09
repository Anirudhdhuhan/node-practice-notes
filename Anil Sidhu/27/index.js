import express from "express";
import { MongoClient } from "mongodb";

const dbname = "inventory";
const url = "mongodb+srv://dummy-user:F2UXybhNYiaOcrnc@cluster1.fvn4w6g.mongodb.net/";
const client = new MongoClient(url);
const app = express();

app.set("view engine",'ejs');
app.get("",async (req, res) => {

    await client.connect();
    const db = client.db(dbname);
    const collection = db.collection("items");
    const items = await collection.find().toArray();
    console.log(items);
    res.render("items",{items});
});

app.listen(400);
