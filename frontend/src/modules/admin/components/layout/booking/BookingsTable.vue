<template>
  <div class="bookings-table">
    <div class="table-controls d-flex justify-content-between align-items-center">
      <SearchLayout 
        placeholder="Tìm kiếm đặt phòng..." 
        @search="handleSearch"
      />
      <RecordsPerPage v-model="perPage" />
    </div>

    <div class="table-responsive">
      <table class="table table-hover">
        <thead>
          <tr>
            <th>STT</th>
            <th>Tên khách hàng</th>
            <th>Số điện thoại</th>
            <th>Số phòng</th>
            <th>Giá (VNĐ)</th>
            <th>Trạng thái</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(booking, index) in paginatedBookings" :key="booking.booking_id">
            <td>{{ calculateIndex(index) }}</td>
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
              <div class="action-buttons">
                <button class="btn btn-info btn-sm me-2" @click="viewDetails(booking.booking_id)">
                  <i class="fas fa-eye"></i>
                </button>
                <button class="btn btn-warning btn-sm" @click="editBooking(booking.booking_id)">
                  <i class="fas fa-edit"></i>
                </button>
              </div>
            </td>
          </tr>
          <tr v-if="!paginatedBookings.length">
            <td colspan="7" class="text-center">Không có dữ liệu</td>
          </tr>
        </tbody>
      </table>
    </div>

    <Pagination 
      :current-page="currentPage"
      :total-pages="totalPages"
      @update:current-page="handlePageChange"
    />
  </div>
</template>

<script>
import RecordsPerPage from '@/modules/admin/components/shared/RecordsPerPage.vue'
import SearchLayout from '@/modules/admin/components/shared/SearchLayout.vue'
import Pagination from '@/modules/admin/components/shared/Pagination.vue'
import bookingApi from '../../../api/booking.api'

export default {
  name: 'BookingsTable',
  components: {
    RecordsPerPage,
    SearchLayout,
    Pagination
  },
  data() {
    return {
      bookings: [],
      perPage: 10,
      currentPage: 1,
      searchQuery: '',
      loading: false,
      totalPages: 0,
      totalBookings: 0
    }
  },
  computed: {
    paginatedBookings() {
      return this.bookings;
    }
  },
  methods: {
    calculateIndex(index) {
      return (this.currentPage - 1) * this.perPage + index + 1;
    },
    formatPrice(price) {
      return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
      }).format(price)
    },
    getStatusBadgeClass(status) {
      const classes = {
        'Pending': 'bg-warning',
        'Confirmed': 'bg-success',
        'Cancelled': 'bg-danger',
        'Completed': 'bg-info'
      }
      return classes[status] || 'bg-secondary'
    },
    handleSearch(query) {
      this.searchQuery = query
      this.currentPage = 1
    },
    handlePageChange(page) {
      this.currentPage = page
    },
    viewDetails(bookingId) {
      this.$router.push(`/admin/bookings/${bookingId}`)
    },
    editBooking(bookingId) {
      this.$router.push(`/admin/bookings/${bookingId}/edit`)
    },
    async fetchData() {
      try {
        this.loading = true;
        console.log('Fetching data with params:', {
          page: this.currentPage,
          perPage: this.perPage,
          search: this.searchQuery
        });

        const response = await bookingApi.getAllBookings({
          page: this.currentPage,
          perPage: this.perPage,
          search: this.searchQuery
        });
        
        console.log('API Response:', response); // Debug log

        if (response && Array.isArray(response.bookings)) {
          this.bookings = response.bookings;
          this.totalPages = response.totalPages || 0;
          this.totalBookings = response.totalBookings || 0;
        } else {
          console.error('Invalid response structure:', response);
          this.bookings = [];
          this.totalPages = 0;
          this.totalBookings = 0;
        }
        
      } catch (error) {
        console.error('Component error:', error);
        this.$toast?.error('Không thể tải danh sách đặt phòng');
        this.bookings = [];
      } finally {
        this.loading = false;
      }
    }
  },
  created() {
    this.fetchData()
  },
  watch: {
    currentPage() {
      this.fetchData()
    },
    perPage() {
      this.currentPage = 1
      this.fetchData()
    }
  }
}
</script>

<style scoped>
.bookings-table {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.table-controls {
  margin-bottom: 1rem;
}

.action-buttons {
  white-space: nowrap;
}

.action-buttons button {
  padding: 0.25rem 0.5rem;
}

.action-buttons i {
  font-size: 14px;
}

.badge {
  padding: 0.5em 0.8em;
}
</style>