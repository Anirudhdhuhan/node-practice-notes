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

async function getNextSequence() {
  const cmData = await dbClient
    .collection("Consumptions and Manufacturing")
    .find()
    .toArray();
  let lastseq = 0;
  if (cmData.length > 0) {
    lastseq = cmData[cmData.length - 1].Sequence;
  }
  let seq = lastseq + 1;
  return seq;
}

export default async function cmMapper(data: Consumptions_ManufacturingType) {
  let seq = await getNextSequence();
  data.Date = new Date();
  data.Sequence = seq;
  data.Transaction_Code = "TR" + seq;
  return data;
}
