import { dbClient } from "../../../DB_Connection";

export default function serviceOutwardlist() {
  return dbClient
    .collection("Outward")
    .aggregate([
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
      { $unwind: { path: "$cUser", preserveNullAndEmptyArrays: true } },
      {
        $lookup: {
          from: "Users",
          localField: "UpdatedBy",
          foreignField: "_id",
          as: "uUser",
        },
      },
      { $unwind: { path: "$uUser", preserveNullAndEmptyArrays: true } },
      {
        $project: {
          _id: 1,
          Item: "$ItemDetails.itemname",
          Party: "$PartyDetails.partyname",
          Cost_Center: "$Cost_Center",
          Quantity: 1,
          Transaction_Code: 1,
          CreatedBy: "$cUser.Name",
          CreatedAt: 1,
          UpdatedAt: 1,
          UpdatedBy: "$uUser.Name",
        },
      },
    ])
    .toArray();
}
