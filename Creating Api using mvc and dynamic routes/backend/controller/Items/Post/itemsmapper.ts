import { ObjectId } from "mongodb";
export type itemdatatype = {
  itemcode: string;
  itemname: string;
  stock: number;
  CreatedAt: Date;
  CreatedBy: ObjectId;
  UpdatedAt: Date;
  UpdatedBy: ObjectId;
};

export default function itemsMapper(data: itemdatatype, cookie: string) {
  data.CreatedAt = new Date();
  data.CreatedBy = new ObjectId(cookie);
  data.UpdatedAt = new Date();
  data.UpdatedBy = new ObjectId(cookie);
  return data;
}
