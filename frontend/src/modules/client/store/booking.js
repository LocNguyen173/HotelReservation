import { defineStore } from 'pinia'
import axios from '@/shared/utils/axios'
import { useAuthStore } from '@/stores/auth'

// lưu trữ dữ liệu đặt phòng, state booking, getters, actions
export const useBookingStore = defineStore('booking', {
  state: () => ({
    bookings: [],
    loading: false,
    currentBooking: null,
    bookingStatuses: [
      { value: 'all', label: 'Tất cả', icon: 'fas fa-list' },
      { value: 'Pending', label: 'Chờ xác nhận', icon: 'fas fa-clock' },
      { value: 'Confirmed', label: 'Đã xác nhận', icon: 'fas fa-check-circle' },
      { value: 'Completed', label: 'Hoàn thành', icon: 'fas fa-calendar-check' },
      { value: 'Cancelled', label: 'Đã hủy', icon: 'fas fa-times' }
    ],
    pagination: {
      currentPage: 1,
      totalPages: 0,
      totalItems: 0,
      itemsPerPage: 10
    },
    hasAnyBookings: false,
    error: null,
    bookingStats: {
      totalBookings: 0,
      pendingBookings: 0,
      confirmedBookings: 0,
      completedBookings: 0,
      cancelledBookings: 0,
      totalRevenue: 0
    },
    filters: {
      dateRange: null,
      searchQuery: '',
      sortBy: 'created_at',
      sortOrder: 'desc'
    }
  }),

  getters: {
    filteredBookings: (state) => (status) => {
      if (!status || status === 'all') return state.bookings
      return state.bookings.filter(booking => booking.booking_status === status)
    },

    getBookingTypeClass: () => (type) => {
      return type === 'profile' ? 'profile' : 'guest'
    },

    getStatusBadgeClass: () => (status) => {
      return {
        'Pending': 'pending',
        'Confirmed': 'confirmed',
        'Completed': 'completed',
        'Cancelled': 'cancelled'
      }[status] || ''
    },
    // lấy dữ liệu đặt phòng theo trạng thá (getters)
    bookingsByStatus: (state) => (status) => {
      return state.bookings.filter(b => b.booking_status === status)
    },
    
    revenueByMonth: (state) => {
      return state.bookings.reduce((acc, booking) => {
        const month = new Date(booking.created_at).getMonth()
        acc[month] = (acc[month] || 0) + booking.total_price
        return acc
      }, {})
    }
  },


  // actions
  actions: {
    async getMyBookings(params = {}) {
      const authStore = useAuthStore()
      try {
        this.loading = true
        this.error = null

        if (!authStore.token) {
          throw new Error('Vui lòng đăng nhập để xem lịch sử đặt phòng')
        }

        console.log('Sending request with token:', authStore.token)
// gửi request lấy dữ liệu đặt phòng
        const response = await axios.get('/api/customer/bookings', {
          params: {
            page: params.page || this.pagination.currentPage,
            limit: params.limit || this.pagination.itemsPerPage,
            status: params.status,
            sort: params.sort || 'created_at',
            order: params.order || 'desc'
          },
          headers: {
            Authorization: `Bearer ${authStore.token}`
          }
        })

        console.log('Response:', response.data)

        if (!response.data) {
          throw new Error('Không có dữ liệu từ server')
        }

        if (response.data.success) {
          this.bookings = response.data.data.bookings
          this.pagination = response.data.data.pagination
          this.hasAnyBookings = this.bookings.length > 0
          return { success: true }
        }

        throw new Error(response.data.message || 'Lỗi không xác định')

      } catch (error) {
        console.error('Booking error:', error)
        this.error = error.message || 'Không thể tải dữ liệu đặt phòng'
        
        if (error.response?.status === 401) {
          try {
            await authStore.refreshToken()
            return await this.getMyBookings(params)
          } catch (refreshError) {
            authStore.logout()
            throw new Error('Phiên đăng nhập hết hạn, vui lòng đăng nhập lại')
          }
        }

        return { 
          success: false,
          error: this.error
        }
      } finally {
        this.loading = false
      }
    },
    //  hủy đặt phòng
    async cancelBooking(bookingId) {
      try {
        this.loading = true
        await axios.post(`/api/customer/bookings/${bookingId}/cancel`)
        await this.getMyBookings()
        return { success: true }
      } catch (error) {
        return {
          success: false,
          error: error.response?.data?.message
        }
      } finally {
        this.loading = false
      }
    },

    changePage(page) {
      this.pagination.currentPage = page
      return this.getMyBookings()
    },

    filterByStatus(status) {
      this.pagination.currentPage = 1
      return this.getMyBookings({ status })
    }
  }
})