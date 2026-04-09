import { dbClient } from "../../../DB_Connection";
import { ObjectId } from "mongodb";

export default async function serviceConsManfDetails(id: string) {
  const data = await dbClient
    .collection("Consumptions and Manufacturing")
    .aggregate([
      { $match: { _id: new ObjectId(id) } },
      {
        $project: {
          _id: 1,
          Mfg_Item: "$Mfg_Item.label",
          Mfg_Quantity: 1,
          Cost_Center: "$Cost_Center.label",
          Date: 1,
          Transaction_Code: 1,
          Cons_Item_Detail: 1,
        },
      },
    ])
    .toArray();
  //@ts-ignore
  const finalData = data[0];
  console.log("finalData", finalData);
  return finalData;
}
