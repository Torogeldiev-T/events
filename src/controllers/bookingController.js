import { Booking } from '../models/booking.js';
import { Event } from '../models/event.js';
import { sequelize } from '../config/db.js';

export const reserveSeat = async (req, res, next) => {
    const { event_id, user_id } = req.body;

    const transaction = await sequelize.transaction();
    try {
        const event = await Event.findByPk(event_id, {
            transaction,
            lock: transaction.LOCK.UPDATE,
        });

        if (!event) {
            await transaction.rollback();
            return res.status(404).json({ message: "Event not found" });
        }

        const bookingsCount = await Booking.count({
            where: { event_id },
            transaction,
        });

        if (bookingsCount >= event.total_seats) {
            await transaction.rollback();
            return res.status(400).json({ message: "No available seats" });
        }

        const booking = await Booking.create({ event_id, user_id }, { transaction });

        await transaction.commit();
        return res.status(201).json({
            message: "Booking successful",
            booking
        });
    } catch (err) {
        await transaction.rollback();

        if (err.name === "SequelizeUniqueConstraintError") {
            return res.status(409).json({ message: "User already booked this event" });
        }

        next(err);
    }
};
