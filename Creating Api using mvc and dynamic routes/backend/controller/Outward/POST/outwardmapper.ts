import { dbClient } from "../../../DB_Connection";
import { ObjectId } from "mongodb";

type OutwardDataType = {
  Item: { label: string; value: string };
  Party: { label: string; value: string };
  Quantity: number;
  Cost_Center: { label: string; value: string };
  Date: Date;
  Sequence: number;
  Transaction_Code: string;
};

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

async function getNextSequence() {
  const odata = await dbClient.collection("Outward").find().toArray();
  let lastseq = 0;
  if (odata.length > 0) {
    lastseq = odata[odata.length - 1].Sequence;
  }
  let seq = lastseq + 1;
  return seq;
}

export default async function outwardMapper(data: OutwardDataType, cookie:string) {
  let insertingData: inserting = {
    Item: null,
    Party: null,
    Quantity: 0,
    Cost_Center: "",
    Sequence: 0,
    Transaction_Code: "",
    CreatedAt: new Date(),
    CreatedBy: new ObjectId(cookie),
    UpdatedAt: new Date(),
    UpdatedBy: new ObjectId(cookie)
  };
  let seq = await getNextSequence();
  insertingData.Item = new ObjectId(data.Item.value);
  insertingData.Party = new ObjectId(data.Party.value);
  insertingData.Quantity = data.Quantity;
  insertingData.Cost_Center = data.Cost_Center.value;
  insertingData.Sequence = seq;
  insertingData.Transaction_Code = "TR" + seq;
  return insertingData;
}
