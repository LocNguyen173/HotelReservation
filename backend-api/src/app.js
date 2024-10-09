require('dotenv').config();
const express = require('express');
const app = express();
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');

const Knex = require('knex');
const knexConfig = require('../knexfile');

const db = Knex(knexConfig.development);
// Middleware
app.use(express.json());

// Import routes

const userRoutes = require('./routes/account/user-route');


app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Use routes

app.use('/api/users', userRoutes);


// Server setup
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
