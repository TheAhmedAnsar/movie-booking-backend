import { index, pgEnum, pgTable, timestamp, uuid, integer } from "drizzle-orm/pg-core";
import { userTable } from "./userModel.js";
import { showTable } from "./showsModel.js";

export const bookingStatus = pgEnum('booking_status', ['pending', 'confirmed', 'cancelled']);
export const bookingTable = pgTable("bookings", {
    id: uuid().primaryKey().notNull().defaultRandom(),
    userId: uuid('user_id').notNull().references(() => userTable.id, { onDelete: 'cascade' }),
    // movieId: uuid('movie_id').notNull().references(() => movieTable.id, { onDelete: 'restrict' }),
    showId: uuid('show_id').notNull().references(() => showTable.id, { onDelete: "restrict" }),
    totalInPaise: integer('total_in_paise').notNull(),
    status: bookingStatus().default('pending').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull()
},
    (t) => [index('bookings_user_id_idx').on(t.userId)]
);