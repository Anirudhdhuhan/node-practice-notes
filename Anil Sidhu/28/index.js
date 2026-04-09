import express from "express";
import { MongoClient } from "mongodb";

const dbname = "inventory";
const url = "mongodb+srv://dummy-user:F2UXybhNYiaOcrnc@cluster1.fvn4w6g.mongodb.net/";
const client = new MongoClient(url);
const app = express();

client.connect().then((connection)=> {

   const db = connection.db(dbname);
   app.get("/api",async (req,res)=>{
   const collection = db.collection("items")  
   const items = await collection.find().toArray();
   res.send(items);
      })

   app.listen(3200)
})
