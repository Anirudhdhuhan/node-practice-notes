import { dbClient } from "../../../DB_Connection";

export default function servicePartyList(){
    return dbClient.collection("Party").aggregate([
        {
          $lookup: {
            from: "Users",
            localField: "CreatedBy",
            foreignField: "_id",
            as: "cUser"
          }
        },
        { $unwind: { path: "$cUser", preserveNullAndEmptyArrays: true } },
        {
          $lookup: {
            from: "Users",
            localField: "UpdatedBy",
            foreignField: "_id",
            as: "uUser"
          }
        },
        { $unwind: { path: "$uUser", preserveNullAndEmptyArrays: true }},
        {
          $project: {
            partycode: 1,
            partyname: 1,
            CreatedBy: "$cUser.Name",
            CreatedAt: 1,
            UpdatedAt: 1,
            UpdatedBy: "$uUser.Name"
          }
        }
      ])
      .toArray();
}