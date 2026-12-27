import 'dotenv/config'
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from '../models/index.js'

if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is missing');
}
// export const db = drizzle(process.env.DATABASE_URL);
export const db = drizzle({
    connection: process.env.DATABASE_URL, schema
});