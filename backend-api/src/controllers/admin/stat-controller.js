const db = require("../../db/knex");

// Lấy thống kê tổng quan cho dashboard
exports.getDashboardStats = async (req, res) => {
  try {
    // Lấy tổng số phòng
    const [totalRooms] = await db.raw('SELECT COUNT(*) as totalRooms FROM Rooms');

    // Lấy số đặt phòng hôm nay
    const [todayBookings] = await db.raw(`
      SELECT COUNT(*) as todayBookings 
      FROM Bookings 
      WHERE DATE(created_at) = CURDATE() 
      AND booking_status = 'Confirmed'
    `);

    // Lấy tổng số khách hàng
    const [totalCustomers] = await db.raw(`
      SELECT COUNT(*) as totalCustomers 
      FROM Users 
      WHERE role_id = 1
    `);

    // Lấy doanh thu tháng trước
    const [lastMonthRevenue] = await db.raw(`
      SELECT COALESCE(SUM(amount), 0) as lastMonthRevenue
      FROM Payments
      WHERE payment_status = 'Completed'
      AND YEAR(payment_date) = YEAR(CURRENT_DATE - INTERVAL 1 MONTH)
      AND MONTH(payment_date) = MONTH(CURRENT_DATE - INTERVAL 1 MONTH)
    `);

    // Gộp kết quả
    const stats = {
      totalRooms: totalRooms[0].totalRooms,
      todayBookings: todayBookings[0].todayBookings,
      totalCustomers: totalCustomers[0].totalCustomers,
      lastMonthRevenue: lastMonthRevenue[0].lastMonthRevenue
    };

    res.status(200).json(stats);
  } catch (error) {
    console.error("Lỗi khi lấy thống kê:", error);
    res.status(500).json({ 
      message: "Lỗi khi lấy dữ liệu thống kê",
      error: error.message 
    });
  }
};
