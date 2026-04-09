import { dbClient } from "../../../DB_Connection";

export default function serviceConsManfList(){
   return dbClient
    .collection("Consumptions and Manufacturing")
    .find()
    .toArray();
}