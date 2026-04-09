import { dbClient } from "../../../DB_Connection";
import { ObjectId } from "mongodb";

type props = {
  DateRange: { from: string; to: string };
  Item: {
    _id: string;
    label: string;
    value: string;
  };
};

export default async function serviceSummaryOpeningitem(value: props) {
  const data = await dbClient
    .collection("Transactions")
    .aggregate([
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
    ])
    .toArray();

  return data;
}
