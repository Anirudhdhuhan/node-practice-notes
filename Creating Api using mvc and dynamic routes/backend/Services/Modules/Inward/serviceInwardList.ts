import { dbClient } from "../../../DB_Connection";

export default function serviceInwardList() {
  return dbClient
    .collection("Inward")
    .aggregate([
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
          Item: "$ItemName.itemname",
          Party: "$PartyName.partyname",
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
