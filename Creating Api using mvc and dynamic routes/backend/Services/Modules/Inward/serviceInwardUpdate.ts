import { dbClient } from "../../../DB_Connection";
import { ObjectId } from "mongodb";
import SelectOptionType from "../../../Type/SelectOptionType";

type InwardType = {
  Item: SelectOptionType;
  Party: SelectOptionType;
  Quantity: number;
  Cost_Center: SelectOptionType;
  Transaction_Code: string;
  CreatedAt: Date;
  CreatedBy: ObjectId;
  UpdatedAt: Date;
  UpdatedBy: ObjectId;
};

export default async function serviceInwardUpdate(
  data: InwardType,
  id: string,
  user: string
) {
  const updatedData = {
    Item: new ObjectId(data.Item.value),
    Party: new ObjectId(data.Party.value),
    Quantity: data.Quantity,
    Cost_Center: data.Cost_Center.value,
    UpdatedAt: new Date(),
    //@ts-ignore
    UpdatedBy: new ObjectId(user),
  };

  const filter = { Transaction_Code: id };
  const update = { $set: updatedData };
  await dbClient.collection("Inward").updateOne(filter, update);
  return updatedData;
}
