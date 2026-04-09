import { Request, Response } from "express";
import servicePartyDetails from "../../../Services/Modules/Party/servicePartyDetails";
import { ObjectId } from "mongodb";

export default async function populatePartyController(
  req: Request,
  res: Response
) {
  const id = new ObjectId(req.params.id);
  const data = await servicePartyDetails(id);
  res.send(data);
}
