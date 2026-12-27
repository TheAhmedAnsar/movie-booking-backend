import express from 'express';
import 'dotenv/config';
import userRoutes from './routes/userRoutes.js';
import showRoutes from './routes/showRoutes.js'
import bookingRoutes from './routes/bookingRoutes.js';


const app = express();
const port = process.env.PORT || 3000;



app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/shows', showRoutes);
app.use('/users', userRoutes);
app.use('/bookings', bookingRoutes);

app.get('/', (req, res) => {
    return res.status(200).json({
        message: "Server is up"
    })
})


app.listen(port, () => {
    console.log(`Server running at port:${port}`)
})