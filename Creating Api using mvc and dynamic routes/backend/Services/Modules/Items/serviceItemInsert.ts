import { dbClient } from "../../../DB_Connection";
import { ObjectId } from "mongodb";

type itemdatatype = {
  itemcode: string;
  itemname: string;
  stock: number;
  CreatedAt: Date;
  CreatedBy: ObjectId;
  UpdatedAt: Date;
  UpdatedBy: ObjectId;
};

export default function serviceItemInsert(data: itemdatatype) {
  return dbClient.collection("Items").insertOne(data);
}
