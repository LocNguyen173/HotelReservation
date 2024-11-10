const knex = require("../../db/knex");

//Lấy tất cả các đơn hàng do người dùng đặt
exports.getAllBookings = async (req, res) => {
  try {
    const { page = 1, perPage = 10, search = '' } = req.query;
    console.log('Controller received params:', { page, perPage, search });
    
    const query = knex("Bookings")
      .select(
        "Bookings.*",
        "Users.full_name",
        "Users.phone_number",
        "Rooms.room_number",
        "Rooms.status as room_status"
      )
      .leftJoin("Users", "Bookings.user_id", "Users.user_id")
      .leftJoin("Rooms", "Bookings.room_id", "Rooms.room_id");
    
    console.log('SQL Query:', query.toString());
    
    const bookings = await query;
    console.log('Raw DB results:', bookings);
    
    if (!bookings) {
      console.log('No bookings found in DB');
      return res.status(200).json({
        bookings: [],
        currentPage: parseInt(page),
        totalPages: 0,
        totalBookings: 0
      });
    }

    const totalBookings = bookings.length;
    const totalPages = Math.ceil(totalBookings / perPage);
    const paginatedBookings = bookings.slice((page - 1) * perPage, page * perPage);

    console.log('Sending response:', {
      bookingsCount: paginatedBookings.length,
      totalBookings,
      totalPages,
      firstBooking: paginatedBookings[0]
    });

    res.status(200).json({
      bookings: paginatedBookings,
      currentPage: parseInt(page),
      totalPages,
      totalBookings
    });
  } catch (error) {
    console.error("Error details:", error);
    console.error("Error stack:", error.stack);
    res
      .status(500)
      .json({ message: "Error fetching bookings", error: error.message });
  }
};

exports.getBookingDetails = async (req, res) => {
  const { booking_id } = req.params;
  try {
    const booking = await knex("Bookings")
      .select("Bookings.*", "Users.full_name", "Rooms.room_number", "Users.phone_number", "Rooms.status as room_status")
      .leftJoin("Users", "Bookings.user_id", "Users.user_id")
      .leftJoin("Rooms", "Bookings.room_id", "Rooms.room_id")
      .where("Bookings.booking_id", booking_id)
      .first();
    if (booking) {
      res.status(200).json(booking);
    } else {
      res.status(404).json({ message: "Booking not found" });
    }
  } catch (error) {
    console.error("Error fetching booking details:", error);
    res
      .status(500)
      .json({
        message: "Error fetching booking details",
        error: error.message,
      });
  }
};

exports.updateBookingStatus = async (req, res) => {
  const { booking_id } = req.params;
  const { status } = req.body;
  try {
    const updated = await knex("Bookings")
      .where("booking_id", booking_id)
      .update({ booking_status: status });
    if (updated) {
      res.status(200).json({ message: "Booking status updated successfully" });
    } else {
      res.status(404).json({ message: "Booking not found" });
    }
  } catch (error) {
    console.error("Error updating booking status:", error);
    res
      .status(500)
      .json({ message: "Error updating booking status", error: error.message });
  }
};

exports.cancelBooking = async (req, res) => {
  const { booking_id } = req.params;
  try {
    const cancelled = await knex("Bookings")
      .where("booking_id", booking_id)
      .update({ booking_status: "Cancelled" });
    if (cancelled) {
      res.status(200).json({ message: "Booking cancelled successfully" });
    } else {
      res.status(404).json({ message: "Booking not found" });
    }
  } catch (error) {
    console.error("Error cancelling booking:", error);
    res
      .status(500)
      .json({ message: "Error cancelling booking", error: error.message });
  }
};
