import axiosInstance from '@/shared/utils/axios';

const bookingApi = {
  // Lấy tất cả bookings
  getAllBookings: async ({ page = 1, perPage = 10, search = '' }) => {
    try {
      console.log('API Request params:', { page, perPage, search });
      const response = await axiosInstance.get('/api/bookings', {
        params: {
          page,
          perPage,
          search
        }
      });
      console.log('Raw API Response:', response);
      console.log('API Response data:', response.data);
      return response.data.bookings || [];
    } catch (error) {
      console.error('API Error Details:', error.response?.data);
      throw error;
    }
  },

  // Lấy chi tiết một booking
  getBookingDetails: async (bookingId) => {
    try {
      const response = await axiosInstance.get(`/api/bookings/admin/bookings/${bookingId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Cập nhật trạng thái booking
  updateBookingStatus: async (bookingId, status) => {
    try {
      const response = await axiosInstance.put(
        `/api/bookings/admin/bookings/${bookingId}/status`,
        { status }
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Hủy booking
  cancelBooking: async (bookingId) => {
    try {
      const response = await axiosInstance.delete(
        `/api/bookings/admin/bookings/${bookingId}`
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default bookingApi;
