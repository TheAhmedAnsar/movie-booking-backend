import { integer, varchar, pgTable, timestamp, uuid, primaryKey } from "drizzle-orm/pg-core";

export const movieTable = pgTable("movies", {
    id: uuid().primaryKey().defaultRandom(),
    title: varchar({ length: 300 }).notNull(),
    durationMins: integer("duration_mins").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
})





