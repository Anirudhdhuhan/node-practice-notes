import { Request, Response } from "express";
import serviceSummaryItem from "../../../Services/Modules/Summary/serviceSummaryItem";

export default async function SummaryPostController(
  req: Request,
  res: Response
) {
  const data = await serviceSummaryItem(req.body);
  console.log(data);
  res.json({
    success: true,
    message: "",
    data: data,
  });
}
