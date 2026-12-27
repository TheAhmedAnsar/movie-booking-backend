import { index, integer, pgTable, timestamp, uuid } from "drizzle-orm/pg-core";
import { movieTable } from "./movieModal.js";
import { theatreTable } from "./theatreModel.js";

export const showTable = pgTable('shows', {
    id: uuid().primaryKey().defaultRandom(),
    movieId: uuid('movie_id').notNull().references(() => movieTable.id, { onDelete: "restrict" }),
    theatreId: uuid('theatre_id').notNull().references(() => theatreTable.id, { onDelete: "restrict" }),
    startsAt: timestamp('starts_at', { withTimezone: true }).notNull(),
    priceInPaise: integer('price_in_paise').notNull()
},
    (t) => [index("shows_movie_id_idx").on(t.movieId), index("shows_starts_at_idx").on(t.startsAt), index("shows_theatre_id_idx").on(t.theatreId)]

)