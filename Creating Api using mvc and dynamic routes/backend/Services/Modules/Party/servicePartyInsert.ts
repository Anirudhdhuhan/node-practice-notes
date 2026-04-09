import { ObjectId } from "mongodb";
import { dbClient } from "../../../DB_Connection";

type partydatatype = {
  partycode: string;
  partyname: string;
  CreatedAt: Date;
  CreatedBy: ObjectId;
  UpdatedAt: Date;
  UpdatedBy: ObjectId;
};

export default function servicePartyInsert(data: partydatatype) 
{
  return dbClient.collection("Party").insertOne(data);
}
