import { MongoClient, type MongoClientOptions } from "mongodb";
import { attachDatabasePool } from '@vercel/functions';
import { MONGODB_URI } from "$app/env/private";

const options: MongoClientOptions = {
  maxIdleTimeMS: 5000
};

export const client = new MongoClient(MONGODB_URI, options);
attachDatabasePool(client);

export const db = client.db('hw2-db');