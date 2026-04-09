import { dbClient } from "../../../DB_Connection";

export default async function serviceStocksList() {
  const data = await dbClient
    .collection("Transactions")
    .aggregate([
      {
        $group: {
          _id: "$item.id",

          itemName: { $first: "$item.name" },
          itemCode: { $first: "$item.code" },

          inward: {
            $sum: "$qty.inward",
          },

          outward: {
            $sum: "$qty.outward",
          },
        },
      },
      {
        $project: {
          _id: 0,
          itemName: 1,
          itemCode: 1,
          inward: 1,
          outward: 1,
          stock: {
            $subtract: ["$inward", "$outward"],
          },
        },
      },
      { $sort: { itemName: 1 } },
    ])
    .toArray();

  return data;
}
