'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('events', {
            id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                primaryKey: true,
                autoIncrement: true,
            },
            name: {
                type: Sequelize.STRING,
                allowNull: false,
            },
            total_seats: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },
        }, {
            schema: undefined, // default schema
        });
    },

    async down(queryInterface) {
        await queryInterface.dropTable('events');
    },
};


