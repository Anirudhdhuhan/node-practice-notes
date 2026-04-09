import { Request, Response } from "express";
import serviceSummaryList from "../../../Services/Modules/Summary/serviceSummaryList";
export default async function SummaryController(req: Request, res: Response) {
  const data = await serviceSummaryList();

  res.json({
    success: true,
    message: "",
    data: data,
  });
}
