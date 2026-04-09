
import { Request, Response } from "express";
import itemsMapper from "./itemsmapper";
import serviceItemInsert from "../../../Services/Modules/Items/serviceItemInsert";

export default async function itemPostController(req: Request, res: Response) {
    //@ts-ignore
  const data = itemsMapper(req.body,req.user);
  await serviceItemInsert(data)
  res.send("Data Saved");
}
