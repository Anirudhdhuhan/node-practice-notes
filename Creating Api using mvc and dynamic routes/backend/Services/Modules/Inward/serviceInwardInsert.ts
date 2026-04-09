import { ObjectId } from "mongodb";
import { dbClient } from "../../../DB_Connection";

type InsertingType = {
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

export function serviceInwardInsert(newData:InsertingType)
{
return dbClient.collection("Inward").insertOne(newData);
}
