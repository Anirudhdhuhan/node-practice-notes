import { Request } from "express";
import { dbClient } from "../../../DB_Connection";
import SelectOptionType from "../../../Type/SelectOptionType";
import { ObjectId } from "mongodb";

type OutwardType = {
  Item: SelectOptionType;
  Party: SelectOptionType;
  Quantity: number;
  Cost_Center: SelectOptionType;
  UpdatedAt: Date;
  UpdatedBy: ObjectId;
};

export default async function serviceOutwardUpdate(req: Request) {
  const id = req.params.id;
  const data: OutwardType = req.body;
  console.log(data);
  const updatedData = {
    Item: new ObjectId(data.Item.value),
    Party: new ObjectId(data.Party.value),
    Quantity: +data.Quantity,
    Cost_Center: data.Cost_Center.value,
    UpdatedAt: new Date(),
    //@ts-ignore
    UpdatedBy: new ObjectId(req.user),
  };

  const filter = { Transaction_Code: id };
  const update = { $set: updatedData };
  await dbClient.collection("Outward").updateOne(filter, update);
  return updatedData;
}
