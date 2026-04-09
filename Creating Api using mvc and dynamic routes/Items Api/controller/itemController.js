import { itemdata } from "../models/itemData.js"
// import ItemPage from "../views/itemData"

export default function itemDataPage(req,res){
    res.send(itemdata)
}