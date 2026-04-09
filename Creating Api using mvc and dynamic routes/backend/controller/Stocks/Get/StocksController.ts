import { Request, Response } from "express";
import serviceStocksList from "../../../Services/Modules/Stocks/serviceStocksList";

export default async function StocksController(req: Request, res: Response) {
  const data = await serviceStocksList();

  res.json({
    success: true,
    message: "",
    data: data,
  });
}
