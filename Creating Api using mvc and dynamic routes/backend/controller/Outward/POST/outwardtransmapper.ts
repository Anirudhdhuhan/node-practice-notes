import { ObjectId } from "mongodb";
import { transactionEnum } from "../../Enum/Enum";
import serviceItemDetails from "../../../Services/Modules/Items/serviceItemDetails";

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
    outward: number;
    inward: number;
  };
  Created_At: Date;
  Created_By: ObjectId;
};

type insert = {
  acknowledged: boolean;
  insertedId: ObjectId;
};

export default async function outwardtransmapper(
  data: inserting,
  variable: insert,
  user: string
) {
  const id = data.Item;
  if (!id) return;
  console.log("id", id);
  const foundItem = await serviceItemDetails(id);
  console.log("foundItewm", foundItem);
  if (!foundItem) throw new Error("Item not found!");
  const foundName: string = foundItem.itemname;
  console.log("foundName", foundName);
  const foundCode: string = foundItem.itemcode;
  console.log("foundCode", foundCode);
  if (!data.Item) return;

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
      Transaction_Type: transactionEnum.OUTWARD,
    },
    qty: {
      outward: data.Quantity,
      inward: 0
    },
    Created_At: new Date(),
    Created_By: new ObjectId(user),
  };
  return object;
}
