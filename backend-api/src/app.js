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

// Sửa lại CORS config để chấp nhận cả hai port
app.use(cors({
  origin: ['http://localhost:8080', 'http://localhost:5173'], // Thêm port 5173
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Import routes

const userRoutes = require("./routes/account/user-route");
const bookingRoutes = require("./routes/customer/booking-route");
const roomCustomerRoutes = require("./routes/customer/room-customer-route");

const statRoutes = require("./routes/admin/stat-route");

// admin
const adminRoomRoutes = require("./routes/admin/room-route");

const googleAuthRoutes = require('./routes/auth/google-route');

const serviceRoutes = require('./routes/customer/service-routes');

const bookingAdminRoutes = require("./routes/admin/booking-route");

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Use routes
app.use("/api/admin/bookings", bookingAdminRoutes);

app.use("/api/admin/rooms", adminRoomRoutes);

app.use("/api/users", userRoutes);
//danh cho khach hang
app.use("/api/customer/bookings", bookingRoutes);
//Route de khach hang chon phong
app.use("/api/customer", roomCustomerRoutes);

app.use("/api/admin/dashboard-stats", statRoutes);

app.use('/api/auth', googleAuthRoutes);

app.use('/api/customer/services', serviceRoutes);

// Server setup
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
