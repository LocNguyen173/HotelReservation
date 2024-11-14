import axiosInstance from '@/shared/utils/axios';

const bookingApi = {
  getAllBookings: async ({ page = 1, perPage = 10, search = '' }) => {
    try {
      console.log('Calling API with params:', { page, perPage, search });
      
      const response = await axiosInstance.get('/api/admin/bookings', {
        params: {
          page,
          perPage,
          search
        }
      });
      
      console.log('Raw API response:', response.data);
      
      if (!response.data) {
        throw new Error('No data received from API');
      }

      return {
        bookings: response.data.bookings || [],
        totalPages: response.data.totalPages || 0,
        totalBookings: response.data.totalBookings || 0,
        currentPage: response.data.currentPage || 1
      };
      
    } catch (error) {
      console.error('API Error:', error);
      console.error('Error Response:', error.response?.data);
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
