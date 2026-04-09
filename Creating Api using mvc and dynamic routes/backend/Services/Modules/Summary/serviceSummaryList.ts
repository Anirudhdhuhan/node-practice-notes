import { dbClient } from "../../../DB_Connection";

export default async function serviceSummaryList() {
  const data = dbClient
    .collection("Transactions")
    .aggregate([
      {
        $project: {
          item_name: "$item.name",
          item_id: "$item.id",
          in_qty: "$qty.inward",
          out_qty: "$qty.outward",
          Date: "$transaction.date",
          Trans_Code: "$transaction.code",
          Trans_Type: "$transaction.Transaction_Type",
        },
      },
    ])
    .toArray();
  return data;
}
