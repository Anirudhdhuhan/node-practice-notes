import { Request, Response } from "express";
import serviceInwardDetails from "../../../Services/Modules/Inward/serviceInwardDetails";

export default async function populateinwardcontroller(
  req: Request,
  res: Response
) {
  const id = req.params.id;
  const data = await serviceInwardDetails(id);

  res.json({
    success: true,
    message: "",
    data: data,
  });
}
