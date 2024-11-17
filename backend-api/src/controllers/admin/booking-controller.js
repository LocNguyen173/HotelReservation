const knex = require("../../db/knex");

//Lấy tất cả các đơn hàng do người dùng đặt
exports.getAllBookings = async (req, res) => {
  try {
    const { page = 1, perPage = 10, search = '' } = req.query;
    console.log('\n=== API CALL DETAILS ===');
    console.log('1. Request Parameters:', { page, perPage, search });
    
    let query = knex("Bookings")
      .select(
        "Bookings.*",
        "Users.full_name", 
        "Users.phone_number",
        "Rooms.room_number",
        "Rooms.status as room_status"
      )
      .innerJoin("Users", "Bookings.user_id", "Users.user_id")
      .innerJoin("Rooms", "Bookings.room_id", "Rooms.room_id");

    // In ra câu SQL query
    console.log('\n2. Generated SQL Query:');
    console.log(query.toString());
    
    const bookings = await query;
    
    // In ra kết quả từ database
    console.log('\n3. Raw Database Results:');
    console.log('Total records found:', bookings.length);
    console.log('First record sample:', bookings[0]);
    
    if (!bookings || bookings.length === 0) {
      console.log('\n4. No Data Found');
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

    const response = {
      bookings: paginatedBookings,
      currentPage: parseInt(page),
      totalPages,
      totalBookings
    };

    // In ra response cuối cùng
    console.log('\n4. Final Response Structure:');
    console.log('- Total Bookings:', totalBookings);
    console.log('- Total Pages:', totalPages);
    console.log('- Current Page:', page);
    console.log('- Records in current page:', paginatedBookings.length);
    console.log('\n=== END API CALL ===\n');

    res.status(200).json(response);
    
  } catch (error) {
    console.error("\n=== API ERROR ===");
    console.error("Error details:", error);
    console.error("Stack trace:", error.stack);
    console.error("=== END ERROR ===\n");
    
    res.status(500).json({ 
      message: "Error fetching bookings", 
      error: error.message 
    });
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

// Thêm hàm mới
exports.cleanupCancelledBookings = async () => {
  try {
    const yesterday = new Date();
    yesterday.setHours(yesterday.getHours() - 24);

    const deleted = await knex("Bookings")
      .where("booking_status", "Cancelled")
      .where("updated_at", "<=", yesterday)
      .delete();

    console.log(`Cleaned up ${deleted} cancelled bookings`);
    return deleted;
  } catch (error) {
    console.error("Error cleaning up cancelled bookings:", error);
    throw error;
  }
};
