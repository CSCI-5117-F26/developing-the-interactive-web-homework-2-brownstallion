import { MongoClient, type MongoClientOptions } from 'mongodb';
import { attachDatabasePool } from '@vercel/functions';
import { env } from '$env/dynamic/private';

if (!env.MONGODB_URI) throw new Error('MONGODB_URI is not set');

const options: MongoClientOptions = {
  maxIdleTimeMS: 5000
};

export const client = new MongoClient(env.MONGODB_URI, options);
attachDatabasePool(client);

export const db = client.db('todoapp');