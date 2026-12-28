import e, { Router } from "express";
import { db } from "../db/db.js";
import { bookingTable } from "../models/bookingModal.js";
import { showSeatTable } from "../models/showSeatModel.js";
import { showTable } from "../models/showsModel.js";
import { eq, inArray, and } from "drizzle-orm";
import { verifyAuthToken } from "../middleware/auth.js";


const bookingRoutes = Router();

class BookingError extends Error {
    constructor(status, message) {
        super(message)
        this.status = status

    }
}

bookingRoutes.post('/', verifyAuthToken, async (req, res) => {
    const userId = req.user.id;
    const { showId } = req.body;
    const seatLabels = [...new Set(req.body.seatLabels ?? [])];

    if (!userId || !showId || seatLabels.length === 0 || seatLabels.length > 6) {
        return res.status(400).json({
            message: 'userId, showId and 1-6 seatLabels are required'
        })
    }


    try {
        const result = await db.transaction(async (tx) => {
            // 1. The show must exist (we need its price)
            const [show] = await tx.select().from(showTable)
                .where(eq(showTable.id, showId));
            if (!show) {
                // return res.status(400).json({
                //     message: 'This show doesnt exist'
                // })
                throw new BookingError(404, 'Show not found');
            }

            const [booking] = await tx
                .insert(bookingTable)
                .values({
                    userId,
                    showId,
                    totalInPaise: show.priceInPaise * seatLabels.length
                }).returning();


            // 3. Claim the seats, only if they're still available
            // const claimed = await tx
            //     .update(showSeatTable)
            //     .set({ status: 'booked', bookingId: booking.id })
            //     .where(and(
            //         eq(showSeatTable.showId, showId),
            //         inArray(showSeatTable.seatLabel, seatLabels),
            //         eq(showSeatTable.status, 'available'),
            //     ))
            //     .returning({ label: showSeatTable.seatLabel });

            // // 4. Got fewer seats than asked for? Throwing rolls back everything.
            // if (claimed.length !== seatLabels.length) {
            //     throw new BookingError(409, 'One or more seats are not available');
            // }

            // return { booking, seats: claimed.map((s) => s.label) };

            const claimed = await tx
                .update(showSeatTable)
                .set({
                    status: 'booked', bookingId: booking.id
                })
                .where(and(
                    eq(showSeatTable.showId, showId),
                    inArray(showSeatTable.seatLabel, seatLabels),
                    eq(showSeatTable.status, 'available')
                )).returning({
                    label: showSeatTable.seatLabel
                })

            if (claimed.length !== seatLabels.length) {
                throw new BookingError(409, 'One or more seats are not available');
            }

            return {
                booking, seats: claimed.map((s) => s.label)
            }

        })

        return res.status(201).json(result);

    } catch (error) {

        if (error instanceof BookingError) {
            return res.status(error.status).json({ message: error.message });
        }
        const code = error.cause?.code ?? error.code;
        if (code === '22P02') return res.status(400).json({ message: 'Invalid id format' });
        if (code === '23503') return res.status(404).json({ message: 'User or show not found' });
        console.error(error);
        return res.status(500).json({ message: 'Something went wrong' });

    }


})

export default bookingRoutes;