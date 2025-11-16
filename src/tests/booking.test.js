import request from "supertest";
import app from "../app.js";
import { sequelize } from "../config/db.js";
import { Event } from "../models/event.js";
import { Booking } from "../models/booking.js";

beforeAll(async () => {
    await sequelize.sync({ force: true });

    await Event.bulkCreate([
        { name: "Tech Conference 2025", total_seats: 2 },
        { name: "Music Festival", total_seats: 1 },
    ]);
});

afterAll(async () => {
    await sequelize.close();
});

describe("Booking API", () => {
    test("should reserve a seat successfully", async () => {
        const res = await request(app)
            .post("/api/bookings/reserve")
            .send({ event_id: 1, user_id: "user1" });

        expect(res.statusCode).toBe(201);
        expect(res.body.message).toBe("Booking successful");
    });

    test("should prevent double booking for the same user", async () => {
        const freshEvent = await Event.create({ name: "Duplicate Test Event", total_seats: 5 });
        await Booking.create({ event_id: freshEvent.id, user_id: "user2" });

        const res = await request(app)
            .post("/api/bookings/reserve")
            .send({ event_id: freshEvent.id, user_id: "user2" });

        expect(res.statusCode).toBe(409);
        expect(res.body.message).toBe("User already booked this event");
    });

    test("should prevent booking if no seats available", async () => {
        await Booking.create({ event_id: 2, user_id: "userA" });

        const res = await request(app)
            .post("/api/bookings/reserve")
            .send({ event_id: 2, user_id: "userB" });

        expect(res.statusCode).toBe(400);
        expect(res.body.message).toBe("No available seats");
    });

    test("should return 404 for non-existent event", async () => {
        const res = await request(app)
            .post("/api/bookings/reserve")
            .send({ event_id: 999, user_id: "userX" });

        expect(res.statusCode).toBe(404);
        expect(res.body.message).toBe("Event not found");
    });
});
