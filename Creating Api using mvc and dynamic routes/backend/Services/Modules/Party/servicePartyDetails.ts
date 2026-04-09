import { partydatatype } from "../../../controller/Party/Post/partymapper";
import { dbClient } from "../../../DB_Connection";
import { ObjectId } from "mongodb";

export default async function servicePartyDetails(id: ObjectId) {
  const collection = await dbClient
    .collection("Party")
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
          partycode: 1,
          partyname: 1,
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

  const party = collection[0] as partydatatype;
  return party;
}
