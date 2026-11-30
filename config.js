const { MongoClient } = require('mongodb');
require('dotenv').config();

const port = process.env.PORT;
const host = process.env.HOST;

const MONGO_USER = process.env.MONGO_USER;
const MONGO_PASS = process.env.MONGO_PASS;
const MONGO_DB = process.env.MONGO_DB || 'test';

const index = process.env.MONGO_COLLECTION || 'test';

let client = null;

async function getConn(){
    try {
        if (!client){
            const uri = `mongodb+srv://${MONGO_USER}:${MONGO_PASS}@api-example.bx3ji.mongodb.net/${MONGO_DB}?retryWrites=true&w=majority`;
            client = new MongoClient(uri);
            await client.connect();
            console.log("Connected to MongoDB");
        }
        return client;
    } catch (error) {
        console.log(error);
    }
}

module.exports = {
    port,
    host,
    index,
    getConn
}