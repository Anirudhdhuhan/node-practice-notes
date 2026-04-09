import { Request, Response } from "express";
import serviceOutwardlist from "../../../Services/Modules/Outward/serviceOutwardList";

export default async function outwardController(req: Request, res: Response) {
  const outwarddata = await serviceOutwardlist();
  res.json({
    success: true,
    message: "",
    data: outwarddata,
  });
}
