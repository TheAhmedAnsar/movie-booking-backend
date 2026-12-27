import { desc, eq, isNull } from "drizzle-orm";
import { db } from "../db/db.js";
// import { bookingTable, movieTable, userTable } from "../models/index.js";
// import { userTable } from '../models/userModel.js'
// import { movieTable } from '../models/movieModal.js'
// import { bookingTable, bookingStatus } from '../models/bookingModal.js'
import {
    userTable,
    movieTable,
    theatreTable,
    showTable,
    bookingTable,
    showSeatTable,
} from "../models/index.js";
// import { showTable } from "../models/showsModel.js";


// const [m1, m2] = await db.insert(movieTable).values([
//     { title: "Golmaal", durationMins: 148 },
//     { title: "Golmaal returns", durationMins: 169 },
// ]).returning();

// const [user] = await db.select().from(userTable).where(eq(userTable.email, "ahmed@gmail.com"));

// console.log(`${m1.id}, ${m2.id}, ${user.id}`);

// try {
//     await db.insert(bookingTable).values([
//         {
//             userId: user.id,
//             movieId: m1.id,
//             status: 'confirmed'
//         },
//         {
//             userId: user.id,
//             movieId: m2.id
//         }
//     ])
// } catch (error) {
//     console.log(error.message)
// }


// USED TO DELETE data
// try {
//     const [results] = await db.delete(movieTable).where(eq(movieTable.id, '6f33d5fe-0f6b-4b82-ae75-30ecd1ad2c12')).returning();
//     console.log(results);

// } catch (error) {
//     console.log("message:", error.message);
//     console.log("code:", error.cause?.code);       // expect 23503
//     console.log("detail:", error.cause?.detail);   // which table still references it
//     console.log("constraint:", error.cause?.constraint);
// }



// JOIN using drizzle

// const inner = await db.select({
//     user: userTable.firstName,
//     email: userTable.email,
//     title: movieTable.title,
//     // duration: movieTable.duration,
//     status: bookingTable.status,
//     bookedAt: bookingTable.createdAt,

// }).from(bookingTable)
//     .innerJoin(userTable, eq(bookingTable.userId, userTable.id))
//     .innerJoin(movieTable, eq(bookingTable.movieId, movieTable.id))
//     .orderBy(desc(bookingTable.createdAt));

// console.log(inner)

// // 2. LEFT JOIN: ALL users, even those with no bookings
// const left = await db
//     .select({
//         user: userTable.firstName,
//         bookingId: bookingTable.id, // null for users with no bookings
//     })
//     .from(userTable)
//     .leftJoin(bookingTable, eq(bookingTable.userId, userTable.id));

// console.log("LEFT JOIN:", left);


// const noBooking = await db.select().from(userTable)
//     .leftJoin(bookingTable, eq(bookingTable.userId, userTable.id))
//     .where(isNull(bookingTable.id));

// console.log(noBooking)



// const users = await db.query.userTable.findMany({
//     with: { bookings: true }
// });

// const movies = await db.query.movieTable.findMany({
//     with: {
//         bookings: true
//     }
// })

// const ahmed = await db.query.userTable.findFirst({
//     where: eq(userTable.email, "ahmed@gmail.com"),
//     with: {
//         bookings: {
//             with: { movie: true }
//         }
//     }
// })


// const trimmed = await db.query.userTable.findMany({
//     columns: { id: true, firstName: true, email: true },
//     with: {
//         bookings: {
//             columns: { status: true },
//             where: eq(bookingTable.status, "confirmed"),
//             orderBy: desc(bookingTable.createdAt),
//             with: {
//                 movie: {
//                     columns: { title: true, durationMins: true }
//                 }
//             }
//         }
//     }
// })




// console.log(users)
// console.log(movies)
// console.log(JSON.stringify(trimmed))
// console.log(JSON.stringify(users))
// console.log(JSON.stringify(ahmed))


// const [movie] = await db.insert(movieTable).values({
//     title: "Inception",
//     durationMins: 148
// }).returning();

// const [result] = await db.select({
//     id: userTable.id,
//     firstName: userTable.firstName,
//     email: userTable.email
// }).from(userTable).where(
//     eq(userTable.email, 'ahmed@gmail.com')
// );
// const movies = await db.query.movieTable.findMany({
//     with: {
//         bookings: true
//     }
// })

// const booking_result = await db.query.userTable.findMany({
//     where: eq(userTable.email, "ahmed@gmail.com"),
//     with: {
//         bookings: true
//     }
// })

// const showInserting

// const showsData = await db.select().from(showTable);


const shows = await db.query.showTable.findFirst({
    with: {
        movie: true,
        theatre: true
    }
})


const booking_result = await db.query.bookingTable.findFirst({
    with: {
        show: {
            with: {
                movie: true,
                theatre: true
            }
        }
    }
})

const booking_seats = await db.query.bookingTable.findMany({
    with: {
        seats: true
    }
})

console.log(JSON.stringify(booking_seats, null, 2));




console.log(`Seed`);
process.exit(0);