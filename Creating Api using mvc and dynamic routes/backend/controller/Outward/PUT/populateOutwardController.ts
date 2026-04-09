import { Request, Response } from "express";
import serviceOutwardDetails from "../../../Services/Modules/Outward/ServiceOutwardDetails";

export default async function populateoutwardcontroller(
  req: Request,
  res: Response
) {
  const id = req.params.id;
  console.log(id,"id")
  const data = await serviceOutwardDetails(id);
  console.log(data, "data outward");
  res.json({
    success: true,
    message: "",
    data: data,
  });
}
