import { dbClient } from "../../../DB_Connection";
import { ObjectId } from "mongodb";

type inserting = {
  Item: ObjectId | null;
  Party: ObjectId | null;
  Quantity: number;
  Cost_Center: string;
  Sequence: number;
  Transaction_Code: string;
  CreatedAt: Date;
  CreatedBy: ObjectId;
  UpdatedAt: Date;
  UpdatedBy: ObjectId;
};

export default function serviceOutwardInsert(data:inserting){
    return dbClient.collection("Outward").insertOne(data);
}