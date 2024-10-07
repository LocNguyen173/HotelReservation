require('dotenv').config();
const express = require('express');
const app = express();
//const swaggerUi = require('swagger-ui-express');
// Thay đổi đường dẫn import nếu cần


// Middleware
app.use(express.json());

// Import routes
const hotelRoutes = require('./routes/hotels');
const roomRoutes = require('./routes/rooms');
const customerRoutes = require('./routes/customers');

//app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Use routes
app.use('/api/hotels', hotelRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/customers', customerRoutes);

// Server setup
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
