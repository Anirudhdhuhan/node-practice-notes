import { itemdatatype } from "../../../controller/Items/Post/itemsmapper";
import { dbClient } from "../../../DB_Connection";
import { ObjectId } from "mongodb";
export default async function serviceItemDetails(id: ObjectId) {
  // const collection = dbClient.collection("Items").findOne({ _id: id });
  const collection = await dbClient
    .collection("Items")
    .aggregate([
      {
        $match: { _id: id },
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
          _id: 1,
          itemcode: 1,
          itemname: 1,
          stock: 1,
          CreatedBy: "$cUser.Name",
          CreatedAt: 1,
          UpdatedBy: "$uUser.Name",
          UpdatedAt: 1,
          cuser: 1,
        },
      },
    ])
    .toArray();

  const item = collection[0] as itemdatatype;
  return item;
}