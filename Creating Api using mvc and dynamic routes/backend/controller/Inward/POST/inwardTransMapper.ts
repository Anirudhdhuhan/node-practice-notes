import { ObjectId } from "mongodb";
import serviceItemDetails from "../../../Services/Modules/Items/serviceItemDetails";
import { transactionEnum } from "../../Enum/Enum";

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

type insert = {
  acknowledged: boolean;
  insertedId: ObjectId;
};

type ObjectType = {
  item: {
    id: ObjectId;
    name: string;
    code: string;
  };
  transaction: {
    id: ObjectId;
    code: string;
    date: Date;
    Transaction_Type: transactionEnum;
  };
  qty: {
    inward: number;
    outward: number;
  };
  Created_At: Date;
  Created_By: ObjectId;
};

export default async function inwardTransMapper(
  data: InsertingType,
  variable: insert,
  user: string
) {
  const id = data.Item;
  console.log("id", id);
  const foundItem = await serviceItemDetails(id);
  console.log("foundItewm", foundItem);
  if (!foundItem) throw new Error("Item not found!");
  const foundName: string = foundItem.itemname;
  console.log("foundName", foundName);
  const foundCode: string = foundItem.itemcode;
  console.log("foundCode", foundCode);

  const object: ObjectType = {
    item: {
      id: data.Item,
      name: foundName,
      code: foundCode,
    },
    transaction: {
      id: variable.insertedId,
      code: data.Transaction_Code,
      date: new Date(),
      Transaction_Type: transactionEnum.INWARD,
    },
    qty: {
      inward: data.Quantity,
        outward: 0,
    },
    Created_At: new Date(),
    Created_By: new ObjectId(user),
  };
  return object;
}