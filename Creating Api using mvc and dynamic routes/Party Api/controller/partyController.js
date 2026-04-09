import { partyData } from "../model/partyData.js";

export default function partyController(req,res){
    res.send(partyData)
}