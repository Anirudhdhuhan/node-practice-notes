import { MongoClient } from 'mongodb'

const dbname = "ReactProjectDB"
const url = "mongodb+srv://dummy-user:F2UXybhNYiaOcrnc@cluster1.fvn4w6g.mongodb.net/";
const client = new MongoClient(url);

export async function dbConnection() 
{
    await client.connect();
}

export const dbClient = client.db(dbname);