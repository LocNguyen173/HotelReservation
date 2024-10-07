require('dotenv').config();
const knex = require('knex');
const config = require('../../knexfile');


const db = knex(config.development);
if (db) {
    console.log('Connected to the database');
} else {
    console.log('Failed to connect to the database');
}

module.exports = db;
