import { pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

export const theatreTable = pgTable('theatres', {
    id: uuid().primaryKey().defaultRandom(),
    name: varchar({ length: 200 }).notNull(),
    city: varchar({ length: 200 }).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull()
})