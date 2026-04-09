import { dbClient } from "../../../DB_Connection";

type SelectOptionType = {
  label: string;
  value: string;
  disabled?: boolean;
  description?: string;
  disabledMessage?: string;
  rawValues?: any;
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
export default function serviceConsManfInsert(
  data: Consumptions_ManufacturingType
) {
  return dbClient.collection("Consumptions and Manufacturing").insertOne(data);
}

