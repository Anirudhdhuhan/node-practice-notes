import { dbClient } from "../../../DB_Connection";
import { Request, Response } from "express";
import servicePartyList from "../../../Services/Modules/Party/servicePartyList";

export default async function partyController(req: Request, res: Response) {
  const partydata = await servicePartyList()
  console.log("partydata", partydata);
  res.json({
    success: true,
    message: "",
    data: partydata,
  });
}
