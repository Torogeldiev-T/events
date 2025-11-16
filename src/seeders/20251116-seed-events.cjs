'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface) {
        await queryInterface.bulkInsert('events', [
            { name: 'Tech Conference 2025', total_seats: 3 },
            { name: 'Music Festival', total_seats: 5 },
            { name: 'Startup Pitch Night', total_seats: 2 },
        ]);
    },

    async down(queryInterface) {
        await queryInterface.bulkDelete('events', {
            name: ['Tech Conference 2025', 'Music Festival', 'Startup Pitch Night'],
        });
    },
};


