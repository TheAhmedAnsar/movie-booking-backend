import { userTable } from "./userModel.js";
import { movieTable } from "./movieModal.js";
import { bookingTable } from "./bookingModal.js";
import { relations } from "drizzle-orm";
import { showTable } from "./showsModel.js";
import { showSeatTable } from "./showSeatModel.js";
import { theatreTable } from './theatreModel.js'


export const userRelation = relations(userTable, ({ many }) => ({
    bookings: many(bookingTable)
}))

export const movieRelation = relations(movieTable, ({ many }) => ({
    shows: many(showTable)
}))

export const theatreRelation = relations(theatreTable, ({ many }) => ({
    shows: many(showTable)
}))

export const showRelations = relations(showTable, ({ one, many }) => ({
    movie: one(movieTable, {
        fields: [showTable.movieId],
        references: [movieTable.id],
    }),
    theatre: one(theatreTable, {
        fields: [showTable.theatreId],
        references: [theatreTable.id],
    }),
    booking: many(bookingTable),
    seats: many(showSeatTable),
}));

export const bookingRelations = relations(bookingTable, ({ one, many }) => ({
    user: one(userTable, {
        fields: [bookingTable.userId],
        references: [userTable.id]
    }),
    show: one(showTable, {
        fields: [bookingTable.showId],
        references: [showTable.id]
    }),
    seats: many(showSeatTable)
}))

export const showSeatRelations = relations(showSeatTable, ({ one }) => ({
    show: one(showTable, {
        fields: [showSeatTable.showId],
        references: [showTable.id]
    }),
    bookings: one(bookingTable, {
        fields: [showSeatTable.bookingId],
        references: [bookingTable.id]
    })
}))


