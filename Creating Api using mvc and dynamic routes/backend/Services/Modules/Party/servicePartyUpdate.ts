import { Request } from "express";
import { ObjectId } from "mongodb";
import { dbClient } from "../../../DB_Connection";

export default async function servicePartyUpdate(req:Request){
    const data = req.body;
    const updatedData = {
      partycode: data.partycode,
      partyname: data.partyname,
      stock: data.stock,
      CreatedAt: new Date(req.body.CreatedAt),
      CreatedBy: new ObjectId(req.body.CreatedBy),
      UpdatedAt: new Date(),
      //@ts-ignore
      UpdatedBy: new ObjectId(req.user),
    };
    const id = new ObjectId(req.params.id);
    const filter = { _id: id };
    const update = { $set: updatedData };
    await dbClient.collection("Party").updateOne(filter, update)
    return updatedData;
}