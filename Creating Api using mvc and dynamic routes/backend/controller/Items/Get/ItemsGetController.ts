import { Request, Response } from "express";
import serviceItemsList from "../../../Services/Modules/Items/serviceItemsList";

export default async function itemGetController(req: Request, res: Response) {
  const items = await serviceItemsList();

  console.log("items", items);
  res.json({
    success: true,
    message: "",
    data: items,
  });
}