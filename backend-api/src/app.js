require("dotenv").config();
const express = require("express");
const app = express();
const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./swagger.json");

const Knex = require("knex");
const knexConfig = require("../knexfile");

const db = Knex(knexConfig.development);
// Middleware
app.use(express.json());

const passport = require('passport');
require('./config/passport');

// Thêm vào sau app.use(express.json());
app.use(passport.initialize());

const cors = require('cors');

// Thêm vào sau dòng 12
app.use(cors());

// Thêm vào sau các middleware khác
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Credentials', true);
  res.header('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  next();
});

// Import routes

const userRoutes = require("./routes/account/user-route");
const bookingRoutes = require("./routes/customer/booking-route");
const roomCustomerRoutes = require("./routes/customer/room-customer-route");
const bookingAdminRoutes = require("./routes/admin/booking-route");

// admin
const adminRoomRoutes = require("./routes/admin/room-route");

const googleAuthRoutes = require('./routes/auth/google-route');

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Use routes
app.use('/api', bookingAdminRoutes);

app.use("/api/admin/rooms", adminRoomRoutes);

app.use("/api/users", userRoutes);
//danh cho khach hang
app.use("/api/bookings", bookingRoutes);
//Route de khach hang chon phong
app.use("/api/customer", roomCustomerRoutes);

app.use('/api/auth', googleAuthRoutes);

// Server setup
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
