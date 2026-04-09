import { dbClient } from "../../../DB_Connection";

export default async function serviceItemsDropdown(search: string) {
  console.log(search, "search");
  const data = await dbClient
    .collection("Items")
    .aggregate([
      {
        $match: {
          $or: [
            { itemname: { $regex: search, $options: "i" } },
            { itemcode: { $regex: search, $options: "i" } },
          ],
        },
      },
      {
        $project: {
          label: { $concat: ["$itemcode", "-", "$itemname"] },
          value: "$_id",
        },
      },
    ])
    .toArray();
  return data;
}
