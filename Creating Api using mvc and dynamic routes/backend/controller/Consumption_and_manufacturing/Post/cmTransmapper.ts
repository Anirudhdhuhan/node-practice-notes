import { ObjectId } from "mongodb";
import SelectOptionType from "../../../Type/SelectOptionType";
import { transactionEnum } from "../../Enum/Enum";
import serviceItemDetails from "../../../Services/Modules/Items/serviceItemDetails";

type insert = {
  acknowledged: boolean;
  insertedId: ObjectId;
};

type detailtype = {
  Cons_Item_Name: SelectOptionType;
  Cons_item_Quantity: number;
};

type Consumptions_ManufacturingType = {
  Mfg_Item: SelectOptionType;
  Mfg_Quantity: number;
  Cost_Center: SelectOptionType;
  Date: Date;
  Cons_Item_Detail: detailtype[];
  Sequence: number;
  Transaction_Code: string;
};

export default async function cmTransmapper(
  data: Consumptions_ManufacturingType,
  variable: insert,
  user: string
) {
  const id1 = new ObjectId(data.Mfg_Item.value);
  const foundcode1 = await serviceItemDetails(id1);
  const transactionArr = [];
  // inward transaction
  const fgObj = {
    item: {
      id: id1,
      name: data.Mfg_Item.label,
      code: foundcode1.itemcode,
    },
    qty: {
      inward: +data.Mfg_Quantity,
      outward: 0,
    },
    transaction: {
      id: variable.insertedId,
      code: data.Transaction_Code,
      Transaction_Type: transactionEnum.MFG,
      date: new Date(),
    },
    CreatedAt: new Date(),
    CreatedBy: new ObjectId(user) ,
  };

  transactionArr.push(fgObj);

  // outward transaction
  for (let i = 0; i < data.Cons_Item_Detail.length; i++) {
    const item = data.Cons_Item_Detail[i];
    const id2 = new ObjectId(item.Cons_Item_Name.value);
    const foundcode2 = await serviceItemDetails(id2);
    const obj = {
      item: {
        id: id2,
        name: item.Cons_Item_Name.label,
        code: foundcode2.itemcode,
      },
      qty: {
        inward: 0,
        outward: +item.Cons_item_Quantity,
      },
      transaction: {
        id: variable.insertedId,
        code: data.Transaction_Code,
        Transaction_Type: transactionEnum.CONS,
        date: new Date(),
      },
      CreatedAt: new Date(),
      CreatedBy: new ObjectId(user),
    };
    transactionArr.push(obj);
  }
  return transactionArr;
}
