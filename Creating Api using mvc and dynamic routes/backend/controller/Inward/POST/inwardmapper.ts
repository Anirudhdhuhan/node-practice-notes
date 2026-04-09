import { dbClient } from "../../../DB_Connection";
import { ObjectId } from "mongodb";

type SelectOptionType = {
  label: string;
  value: string;
  disabled?: boolean;
  description?: string;
  disabledMessage?: string;
  rawValues?: any;
};

type InwardType = {
  Item: SelectOptionType;
  Party: SelectOptionType;
  Quantity: number;
  Cost_Center: SelectOptionType;
  Sequence: number;
  Transaction_Code: string;
};

type InsertingType = {
  Item: ObjectId;
  Party: ObjectId;
  Quantity: number;
  Cost_Center: string;
  Sequence: number;
  Transaction_Code: string;
  CreatedAt: Date;
  CreatedBy: ObjectId;
  UpdatedAt: Date;
  UpdatedBy: ObjectId;
};

async function getNextSequence() 
{
  const idata = await dbClient.collection("Inward").find().toArray();
  let lastseq = 0;
  if (idata.length > 0) {
    lastseq = idata[idata.length - 1].Sequence;
  }
  let seq = lastseq + 1;
  return seq;
}

export default async function inwardMapper(data: InwardType, cookie: string) {
  const ItemidObject = new ObjectId(data.Item.value);
  const PartyidObject = new ObjectId(data.Party.value);
  
  let insertingData: InsertingType = {
    Item: ItemidObject,
    Party: PartyidObject,
    Quantity: 0,
    Cost_Center: "",
    Sequence: 0,
    Transaction_Code: "",
    CreatedAt: new Date(),
    CreatedBy: new ObjectId(cookie),
    UpdatedAt: new Date(),
    UpdatedBy: new ObjectId(cookie),
  };
  let seq = await getNextSequence();

  insertingData.Quantity = data.Quantity;
  insertingData.Cost_Center = data.Cost_Center.value;
  (insertingData.Sequence = seq), (insertingData.Transaction_Code = "TR" + seq);
  return insertingData;
}
