<template>
  <div class="table-container">
    <div class="table-controls d-flex justify-content-between align-items-center">
      <SearchLayout
        placeholder="Tìm kiếm đặt phòng..."
        @search="handleSearch"
      />
      <RecordsPerPage v-model="perPage" />
    </div>

    <div class="TableStyles">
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
          <tr
            v-for="(booking, index) in paginatedBookings"
            :key="booking.booking_id"
          >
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
                <button
                  class="btn btn-view"
                  @click="viewDetails(booking.booking_id)"
                >
                  <i class="fas fa-eye"></i>
                </button>
                <button
                  class="btn btn-edit"
                  @click="editBooking(booking.booking_id)"
                >
                  <i class="fas fa-edit"></i>
                </button>
              </div>
            </td>
          </tr>
          <tr v-if="!paginatedBookings.length">
            <td
              colspan="7"
              class="text-center"
            >
              Không có dữ liệu
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <Pagination
      :current-page="currentPage"
      :total-pages="totalPages"
      @update:current-page="handlePageChange"
    />

    <BookingDetail
      v-if="showDetailModal"
      :booking-id="selectedBookingId"
      @close="showDetailModal = false"
    />
    <BookingEditForm
      v-if="showEditModal"
      :booking-id="selectedBookingId"
      @close="showEditModal = false"
      @booking-updated="handleBookingUpdated"
    />
  </div>
</template>

<script>
import RecordsPerPage from '@/modules/admin/components/shared/RecordsPerPage.vue';
import SearchLayout from '@/modules/admin/components/shared/SearchLayout.vue';
import Pagination from '@/modules/admin/components/shared/Pagination.vue';
import bookingApi from '../../../api/booking.api';
import '@/modules/admin/components/shared/TableStyles.vue';
import BookingDetail from './BookingDetail.vue';
import BookingEditForm from './BookingEditForm.vue';

export default {
  name: 'BookingsTable',
  components: {
    RecordsPerPage,
    SearchLayout,
    Pagination,
    BookingDetail,
    BookingEditForm
  },
  data() {
    return {
      bookings: [],
      perPage: 10,
      currentPage: 1,
      searchQuery: '',
      loading: false,
      totalPages: 0,
      totalBookings: 0,
      showDetailModal: false,
      selectedBookingId: null,
      showEditModal: false
    };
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
      }).format(price);
    },
    getStatusBadgeClass(status) {
      const classes = {
        Pending: 'bg-warning',
        Confirmed: 'bg-success',
        Cancelled: 'bg-danger',
        Completed: 'bg-info'
      };
      return classes[status] || 'bg-secondary';
    },
    handleSearch(query) {
      this.searchQuery = query;
      this.currentPage = 1;
    },
    handlePageChange(page) {
      this.currentPage = page;
    },
    async viewDetails(bookingId) {
      this.selectedBookingId = bookingId;
      this.showDetailModal = true;
    },
    async editBooking(bookingId) {
      this.selectedBookingId = bookingId;
      this.showEditModal = true;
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
    },
    handleBookingUpdated() {
      this.fetchData();
    }
  },
  created() {
    this.fetchData();
  },
  watch: {
    currentPage() {
      this.fetchData();
    },
    perPage() {
      this.currentPage = 1;
      this.fetchData();
    }
  }
};
</script>

<style scoped>
.action-buttons button {
  padding: 0.25rem 0.5rem;
}

.action-buttons i {
  font-size: 14px;
}
</style>
