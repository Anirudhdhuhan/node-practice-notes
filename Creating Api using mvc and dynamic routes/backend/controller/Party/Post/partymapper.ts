import { ObjectId } from "mongodb";

export type partydatatype = {
  partycode: string;
  partyname: string;
  CreatedAt: Date;
  CreatedBy: ObjectId;
  UpdatedAt: Date;
  UpdatedBy: ObjectId;
};

export default function (data: partydatatype, cookie: string) {
  data.CreatedAt = new Date();
  data.UpdatedAt = new Date();
  data.CreatedBy = new ObjectId(cookie);
  data.UpdatedBy = new ObjectId(cookie)
  return data;
}
