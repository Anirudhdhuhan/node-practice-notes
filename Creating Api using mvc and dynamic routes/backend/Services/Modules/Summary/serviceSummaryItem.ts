import { ObjectId } from "mongodb";
import { dbClient } from "../../../DB_Connection";

type props = {
  DateRange: { from: string; to: string };
  Item: {
    _id: string;
    label: string;
    value: string;
  };
};

export default async function serviceSummaryItem(value: props) {
  const data = await dbClient
    .collection("Transactions")
    .aggregate([
      {
        $facet: {
          Transactions: [
            {
              $match: {
                "transaction.date": {
                  $gte: new Date(value.DateRange.from),
                  $lte: new Date(value.DateRange.to),
                },
                "item.id": new ObjectId(value.Item._id),
              },
            },
            {
              $project: {
                Item_Name: "$item.name",
                Item_id: "$item.id",
                Date: "$transaction.date",
                In_Qty: "$qty.inward",
                Out_Qty: "$qty.outward",
                Transaction_Code: "$transaction.code",
                Trans_Type: "$transaction.Transaction_Type",
              },
            },
          ],
          Opening: [
            {
              $match: {
                "transaction.date": {
                  $lte: new Date(value.DateRange.from),
                },
                "item.id": new ObjectId(value.Item._id),
              },
            },
            {
              $group: {
                _id: null,
                Total_In: { $sum: "$qty.inward" },
                Total_Out: { $sum: "$qty.outward" },
              },
            },
            {
              $project: {
                _id: 0,
                Total_Net: { $subtract: ["$Total_In", "$Total_Out"] },
              },
            },
          ],
        },
      },

      //   {
      //     $match: {
      //       "transaction.date": {
      //         $gte: new Date(value.DateRange.from),
      //         $lte: new Date(value.DateRange.to),
      //       },
      //       "item.id": new ObjectId(value.Item._id),
      //     },
      //   },
      //   {
      //     $project: {
      //       Item_Name: "$item.name",
      //       Item_id: "$item.id",
      //       Date: "$transaction.date",
      //       In_Qty: "$qty.inward",
      //       Out_Qty: "$qty.outward",
      //       Transaction_Code: "$transaction.code",
      //       Trans_Type: "$transaction.Transaction_Type",
      //     },
      //   },
    ])
    .toArray();

  return data;
}
