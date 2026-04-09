import { Request, Response } from "express";
import serviceConsManfDetails from "../../../Services/Modules/Cons_Manf/serviceConsManfDetails";

export default async function populatecmcontroller(
  req: Request,
  res: Response
) {
  const id = req.params.id;
  console.log(id, "id");
  const data = await serviceConsManfDetails(id);

  res.json({
    success: true,
    message: "",
    data: data,
  });
}
