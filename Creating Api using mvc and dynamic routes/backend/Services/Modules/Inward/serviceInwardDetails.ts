import { ObjectId } from "mongodb";
import { dbClient } from "../../../DB_Connection";

export default async function serviceInwardDetails(id: string) {
  console.log("fetching id", id);
  const data = await dbClient
    .collection("Inward")
    .aggregate([
      {
        $match: { _id: new ObjectId(id) },
      },
      {
        $lookup: {
          from: "Items",
          localField: "Item",
          foreignField: "_id",
          as: "ItemName",
        },
      },
      { $unwind: "$ItemName" },
      {
        $lookup: {
          from: "Party",
          localField: "Party",
          foreignField: "_id",
          as: "PartyName",
        },
      },
      { $unwind: "$PartyName" },
      {
        $lookup: {
          from: "Users",
          localField: "CreatedBy",
          foreignField: "_id",
          as: "cUser",
        },
      },
      {
        $unwind: "$cUser",
      },

      {
        $lookup: {
          from: "Users",
          localField: "UpdatedBy",
          foreignField: "_id",
          as: "uUser",
        },
      },
      {
        $unwind: "$uUser",
      },
      {
        $project: {
          _id: 1,
          Item: { label: "$ItemName.itemname", value: "$ItemName._id" },
          Party: { label: "$PartyName.partyname", value: "$PartyName._id" },
          Quantity: 1,
          Cost_Center: { label: "$Cost_Center", value: "$Cost_Center" },
          Date: 1,
          CreatedAt: 1,
          UpdatedAt: 1,
          CreatedBy: "$cUser.Name",
          UpdatedBy: "$uUser.Name",
        },
      },
    ])
    .toArray();
  //@ts-ignore
  const finalData = data[0];
  return finalData;
}
