import { dbClient } from "../../../DB_Connection";
import { ObjectId } from "mongodb";
import { Request } from "express";

export default function serviceItemUpdate(req: Request) {
  const data = {
    itemcode: req.body.itemcode,
    itemname: req.body.itemname,
    stock: req.body.stock,
    CreatedBy: new ObjectId(req.body.CreatedBy),
    CreatedAt: new Date(req.body.CreatedAt),
    UpdatedAt: new Date(),
    //@ts-ignore
    UpdatedBy: new ObjectId(req.user),
  };

  const id = req.params.id;
  const filter = { _id: new ObjectId(id) };
  const update = { $set: data };
  return dbClient.collection("Items").updateOne(filter, update);
}
