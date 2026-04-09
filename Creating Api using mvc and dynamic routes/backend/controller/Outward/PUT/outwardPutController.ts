import { Request, Response } from "express";
import serviceOutwardUpdate from "../../../Services/Modules/Outward/serviceOutwardUpdate";

export default async function outwardputcontroller(
  req: Request,
  res: Response
) {
  const updatedData = await serviceOutwardUpdate(req);

  res.json({
    success: true,
    message: "",
    data: updatedData,
  });
}
