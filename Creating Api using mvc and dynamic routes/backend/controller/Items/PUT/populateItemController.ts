import { Request, Response } from "express";
import serviceItemDetails from "../../../Services/Modules/Items/serviceItemDetails";
import { ObjectId } from "mongodb";

export default async function populateItemController(
  req: Request,
  res: Response,
) {
  const id = new ObjectId(req.params.id) ;
  const result = await serviceItemDetails(id)
  console.log("Selected Item",result)
  res.send(result);
}
