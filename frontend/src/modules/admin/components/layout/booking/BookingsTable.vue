<template>
  <div class="card">
    <div class="card-header d-flex justify-content-between align-items-center">
      <h5 class="mb-0">Danh sách đặt phòng</h5>
      <div class="d-flex align-items-center">
        <div class="search-box me-3">
          <input 
            type="text" 
            class="form-control"
            v-model="search"
            placeholder="Tìm kiếm..."
          >
        </div>
      </div>
    </div>

    <div class="card-body">
      <div class="table-responsive">
        <table class="table table-hover">
          <thead>
            <tr>
              <th>ID</th>
              <th>Tên khách hàng</th>
              <th>Số điện thoại</th>
              <th>Số phòng</th>
              <th>Giá (VNĐ)</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody v-if="!loading">
            <tr v-for="booking in filteredBookings" :key="booking.booking_id">
              <td>{{ booking.booking_id }}</td>
              <td>{{ booking.full_name }}</td>
              <td>{{ booking.phone_number }}</td>
              <td>{{ booking.room_number }}</td>
              <td>{{ formatPrice(booking.total_price) }}</td>
              <td>
                <span 
                  class="badge" 
                  :class="getStatusBadgeClass(booking.booking_status)"
                >
                  {{ booking.booking_status }}
                </span>
              </td>
              <td>
                <button 
                  class="btn btn-sm btn-info me-2" 
                  title="Xem chi tiết"
                  @click="viewDetails(booking.booking_id)"
                >
                  <i class="fas fa-eye"></i>
                </button>
                <button 
                  class="btn btn-sm btn-primary" 
                  title="Chỉnh sửa"
                  @click="editBooking(booking.booking_id)"
                >
                  <i class="fas fa-pencil-alt"></i>
                </button>
              </td>
            </tr>
          </tbody>
          <tbody v-else>
            <tr>
              <td colspan="7" class="text-center">
                <div class="spinner-border text-primary" role="status">
                  <span class="visually-hidden">Đang tải...</span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import bookingApi from '@/modules/admin/api/booking.api';

export default {
  name: 'BookingsTable',
  
  props: {
    loading: {
      type: Boolean,
      default: false
    },
    currentPage: {
      type: Number,
      required: true
    },
    itemsPerPage: {
      type: Number,
      required: true
    },
    searchQuery: {
      type: String,
      default: ''
    }
  },

  data() {
    return {
      search: '',
      bookings: [],
    };
  },

  computed: {
    filteredBookings() {
      if (!Array.isArray(this.bookings)) {
        return [];
      }
      return this.bookings.filter(booking => {
        const searchTerm = this.search.toLowerCase();
        return (
          booking.booking_id.toString().includes(searchTerm) ||
          booking.full_name.toLowerCase().includes(searchTerm) ||
          booking.phone_number.includes(searchTerm) ||
          booking.room_number.toString().includes(searchTerm)
        );
      });
    }
  },

  methods: {
    async fetchBookings({ page, perPage, search }) {
      try {
        console.log('Calling API with params:', { page, perPage, search });
        const response = await bookingApi.getAllBookings({
          page,
          perPage,
          search
        });
        console.log('API Response:', response);
        
        // Lấy dữ liệu bookings từ response
        const bookingsData = response.bookings || [];
        console.log('Bookings data:', bookingsData);
        console.log('Total pages:', response.totalPages);
        
        this.bookings = Array.isArray(bookingsData) ? bookingsData : [];
        this.$emit('update:total-pages', response.totalPages || 0);
      } catch (error) {
        console.error('API Error:', error);
        console.error('Error response:', error.response);
        this.bookings = [];
        throw error;
      }
    },

    getStatusBadgeClass(status) {
      const classes = {
        'Pending': 'bg-warning',
        'Confirmed': 'bg-success',
        'Cancelled': 'bg-danger',
        'Completed': 'bg-info'
      };
      return classes[status] || 'bg-secondary';
    },

    formatPrice(price) {
      return new Intl.NumberFormat('vi-VN').format(price);
    },

    viewDetails(bookingId) {
      this.$router.push(`/admin/bookings/${bookingId}`);
    },

    editBooking(bookingId) {
      this.$router.push(`/admin/bookings/${bookingId}/edit`);
    },
  },

  created() {
    this.fetchBookings({
      page: this.currentPage,
      perPage: this.itemsPerPage,
      search: this.searchQuery
    });
  },

  watch: {
    currentPage() {
      this.fetchBookings({
        page: this.currentPage,
        perPage: this.itemsPerPage,
        search: this.searchQuery
      });
    },
    itemsPerPage() {
      this.fetchBookings({
        page: 1, // Reset về trang 1 khi thay đổi số lượng item
        perPage: this.itemsPerPage,
        search: this.searchQuery
      });
    },
    searchQuery() {
      this.search = this.searchQuery; // Đồng bộ với local search
      this.fetchBookings({
        page: 1,
        perPage: this.itemsPerPage,
        search: this.searchQuery
      });
    }
  },
};
</script>

<style scoped>
.search-box {
  width: 300px;
}

.badge {
  padding: 0.5em 0.8em;
}

.btn i {
  font-size: 0.875rem;
}
</style>
