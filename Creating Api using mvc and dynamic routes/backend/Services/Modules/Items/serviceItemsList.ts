import { dbClient } from "../../../DB_Connection";

export default function serviceItemsList() {
  return dbClient
    .collection("Items")
    .aggregate([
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
          itemcode: 1,
          itemname: 1,
          stock: 1,
          CreatedBy: "$cUser.Name",
          CreatedAt: 1,
          UpdatedAt: 1,
          UpdatedBy: "$uUser.Name",
        },
      },
    ])
    .toArray();
}
