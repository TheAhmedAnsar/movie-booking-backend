import { pgEnum, pgTable, unique, uuid, varchar } from "drizzle-orm/pg-core";
import { showTable } from "./showsModel.js";
import { bookingTable } from "./bookingModal.js";


export const seatStatus = pgEnum('seat_status', ['available', 'booked']);

export const showSeatTable = pgTable('show_seats', {
    id: uuid().primaryKey().defaultRandom().notNull(),
    showId: uuid('show_id').notNull().references(() => showTable.id, { onDelete: "cascade" }),
    seatLabel: varchar("seat_label", { length: 5 }).notNull(),
    status: seatStatus().default("available").notNull(),
    bookingId: uuid('booking_id').references(() => bookingTable.id, { onDelete: "set null" })
},

    (t) => [unique("show_seat_unique").on(t.showId, t.seatLabel)])