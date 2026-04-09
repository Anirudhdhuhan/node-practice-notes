import { Request, Response } from "express";
import partymapper from "./partymapper";
import servicePartyInsert from "../../../Services/Modules/Party/servicePartyInsert";

export default async function partypostController(req: Request, res: Response) {
  console.log("Party Data", req.body);
  //@ts-ignore
  const data = partymapper(req.body, req.user);
  await servicePartyInsert(data);
  res.send("data saved");
}
