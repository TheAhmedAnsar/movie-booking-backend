import { Router } from 'express';
import { db } from '../db/db.js';
import { showTable } from '../models/showsModel.js'
import { asc, eq, gt } from 'drizzle-orm';
import { showSeatTable } from '../models/showSeatModel.js';


const showRoutes = Router();



showRoutes.get('/:id/seats', async (req, res) => {

    console.log(req.params.id);

    try {
        const seats = await db.select({
            id: showSeatTable.id,
            label: showSeatTable.seatLabel,
            status: showSeatTable.status,
        }).from(showSeatTable)
            .where(eq(showSeatTable.showId, req.params.id))
            .orderBy(asc(showSeatTable.seatLabel))
        return res.status(200).json({
            seats
        })

    } catch (error) {

        if (error.cause?.code === '22P02') {
            return res.status(400).json({ message: 'Invalid show id' });
        }

        return res.status(500).json({
            message: error.message
        })
    }


})


showRoutes.get('/', async (req, res) => {

    try {
        const shows = await db.query.showTable.findMany({
            where: gt(showTable.startsAt, new Date()),
            orderBy: asc(showTable.startsAt),
            columns: { id: true, startsAt: true, priceInPaise: true },
            with: {
                movie: {
                    columns: { title: true, durationMins: true },
                },
                theatre: {
                    columns: {
                        name: true, city: true
                    }
                }
            }
        })

        return res.status(200).json({
            shows
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }

})


export default showRoutes;