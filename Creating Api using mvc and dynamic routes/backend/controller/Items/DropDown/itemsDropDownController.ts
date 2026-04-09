import { Request, Response } from "express";
import serviceItemsDropdown from "../../../Services/Modules/Items/serviceItemsDropdown";
export default async function itemsDropDownController(
  req: Request,
  res: Response
) {
  const val = req.params.id;
  const data = await serviceItemsDropdown(val);

  res.json({
    success: true,
    message: "",
    data: data,
  });
}
