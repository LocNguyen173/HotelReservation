const knex = require("../../db/knex");

//Lấy tất cả các đơn hàng do người dùng đặt
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await knex("Bookings")
      .select(
        "Bookings.*",
        "Users.full_name",
        "Users.phone_number",
        "Rooms.room_number",
        "Rooms.status as room_status"
      )
      .leftJoin("Users", "Bookings.user_id", "Users.user_id")
      .leftJoin("Rooms", "Bookings.room_id", "Rooms.room_id");
    res.status(200).json(bookings);
  } catch (error) {
    console.error("Error fetching bookings:", error);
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
