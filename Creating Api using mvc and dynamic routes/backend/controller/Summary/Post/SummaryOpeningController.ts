import { Request, Response } from "express";
import serviceSummaryOpeningitem from "../../../Services/Modules/Summary/serviceSummaryOpeningItem";
export default async function SummaryOpeningController(req: Request, res:Response){

const data = await serviceSummaryOpeningitem(req.body)
console.log(req.body, "req body")
console.log(data, "res");
res.json({
    success: true,
    message: "",
    data: data,
})

}