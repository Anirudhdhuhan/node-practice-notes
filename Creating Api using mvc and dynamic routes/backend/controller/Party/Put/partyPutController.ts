import { Request, Response } from "express";
import servicePartyUpdate from "../../../Services/Modules/Party/servicePartyUpdate";

export default async function partyputcontroller(req: Request, res: Response) {
  const result = servicePartyUpdate(req);
  console.log(result);
  res.send({ message: "data updated", success: true, result: result });
}
