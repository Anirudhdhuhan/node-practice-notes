import { ObjectId } from "mongodb";
import { dbClient } from "../../../DB_Connection";

export default async function serviceOutwardDetails(id: string) {
  const data = await dbClient
    .collection("Outward")
    .aggregate([
      {
        $match: { _id: new ObjectId(id) },
      },
      {
        $limit: 1,
      },
      {
        $lookup: {
          from: "Items",
          localField: "Item",
          foreignField: "_id",
          as: "ItemDetails",
        },
      },
      {
        $unwind: "$ItemDetails",
      },
      {
        $lookup: {
          from: "Party",
          localField: "Party",
          foreignField: "_id",
          as: "PartyDetails",
        },
      },
      {
        $unwind: "$PartyDetails",
      },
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
          _id:1,
          Item: { label: "$ItemDetails.itemname", value: "$ItemDetails._id" },
          Party: {
            label: "$PartyDetails.partyname",
            value: "$PartyDetails._id",
          },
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
    const finalData = data[0];
    return finalData;
}
