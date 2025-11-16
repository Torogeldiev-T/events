import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";
import { Event } from "./event.js";

export const Booking = sequelize.define(
    "Booking",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        event_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: "event_id",
            references: {
                model: "events",
                key: "id",
            },
        },
        user_id: {
            type: DataTypes.STRING,
            allowNull: false,
            field: "user_id",
        },
        created_at: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
        },
    },
    {
        tableName: "bookings",
        freezeTableName: true,
        timestamps: false,

        indexes: [
            {
                unique: true,
                fields: ["event_id", "user_id"],
                name: "unique_user_event",
            },
        ],
    }
);

Booking.belongsTo(Event, { foreignKey: "event_id" });
