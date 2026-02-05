import { MongoClient } from "mongodb";
import { DB_NAME, DB_URI } from "../../config/config.service.js";
export const client = new MongoClient(DB_URI);
export const db = client.db(DB_NAME);

export async function authenticatedDB() {
    try {

        await client.connect()
        console.log(`Connected DB 😎`);
        
        
    } catch (error) {
        console.log(`Fail to connect DB 🤦‍♂️` , {error});
        
    }
}