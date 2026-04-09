import { Request, Response } from "express";
import serviceItemUpdate from "../../../Services/Modules/Items/serviceItemUpdate";

export default async function itemputcontroller(req: Request, res: Response) {
  const result = await serviceItemUpdate(req);
  console.log(result,"result")
  res.send({ message: "data updated", success: true, result: result });
}
