// import { timestamp } from "drizzle-orm/gel-core";
// import { varchar } from "drizzle-orm/mysql-core";
import { pgTable, uuid, timestamp, varchar } from "drizzle-orm/pg-core";




export const userTable = pgTable('users', {
    id: uuid().primaryKey().defaultRandom(),
    firstName: varchar('first_name', { length: 100 }).notNull(),
    lastName: varchar('last_name', { length: 100 }).notNull(),
    email: varchar({ length: 255 }).notNull().unique(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull().$onUpdate(() => new Date()),
    passwordHash: varchar('password_hash', { length: 255 })
})