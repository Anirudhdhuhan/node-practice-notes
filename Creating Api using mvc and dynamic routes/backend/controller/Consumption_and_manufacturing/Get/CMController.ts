import { Request, Response } from "express";
import serviceConsManfList from "../../../Services/Modules/Cons_Manf/serviceConsManfList";

export default async function cmController(req: Request, res: Response) {
  const cmdata = await serviceConsManfList();
  res.json({
    success: true,
    message: "",
    data: cmdata,
  });
}
