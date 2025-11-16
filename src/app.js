import express from 'express';
import bookingRoutes from './routes/bookings.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();

app.use(express.json());
app.use('/api/bookings', bookingRoutes);
app.use(errorHandler);

export default app;
