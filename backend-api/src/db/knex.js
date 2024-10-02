const knex = require('knex');
const config = require('../../knexfile');

const db = knex(config.development);

db.raw('Select(1)').then(() => {
    console.log('Connected to the database');
}).catch((err) => {
    console.error('Error connecting to the database', err);
});

module.exports = db;
