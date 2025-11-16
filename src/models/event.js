import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

export const Event = sequelize.define(
    "Event",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        total_seats: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
    },
    {
        tableName: "events",
        freezeTableName: true,
        timestamps: false,
    }
);
