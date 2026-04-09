
import { Request, Response } from "express";
import serviceInwardList from "../../../Services/Modules/Inward/serviceInwardList";

export default async function inwardController(req: Request, res: Response) {
  const inwarddata = await serviceInwardList();
  console.log("inward data", inwarddata);
  res.json({
    success: true,
    message: "",
    data: inwarddata,
  });
}
