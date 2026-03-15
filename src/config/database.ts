import { MongoClient,Db } from "mongodb";
import dotenv from 'dotenv';
dotenv.config();

const client = new MongoClient(process.env.MONGO_URI as string);
let db:Db;

export const connectDB = async (): Promise<Db>=>{
    if(db) return db;
    await client.connect();
    db =  client.db("document_retrieval");
    return db;
}
