const dotenv = require('dotenv');
dotenv.config({ path: __dirname + '/.env' });

module.exports = {
    development: {
      client: 'mysql2',
      connection: {
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DB_NAME,
      },
      pool: {
        min: 2,
        max: 10,
      },
      seeds: {
        directory: './seeds',
      },
    },
  };
