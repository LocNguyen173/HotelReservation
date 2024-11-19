<template>
  <ModalLayout
    :title="`Chi tiết đặt phòng ${bookingId ? '#' + bookingId : ''}`"
    @close="$emit('close')"
  >
    <div
      v-if="loading"
      class="text-center py-4"
    >
      <div class="spinner-border text-primary"></div>
    </div>

    <div
      v-else-if="booking"
      class="booking-details"
    >
      <div class="row g-4">
        <!-- Thông tin khách hàng -->
        <div class="col-md-6">
          <div class="detail-card">
            <h6 class="card-title"><i class="fas fa-user me-2"></i>Thông tin khách hàng</h6>
            <div class="detail-item">
              <span class="label">Họ tên:</span>
              <span class="value">{{ booking.full_name }}</span>
            </div>
            <div class="detail-item">
              <span class="label">Số điện thoại:</span>
              <span class="value">{{ booking.phone_number }}</span>
            </div>
            <div class="detail-item">
              <span class="label">Số khách:</span>
              <span class="value">{{ booking.number_of_guests }} người</span>
            </div>
          </div>
        </div>

        <!-- Thông tin phòng -->
        <div class="col-md-6">
          <div class="detail-card">
            <h6 class="card-title"><i class="fas fa-bed me-2"></i>Thông tin phòng</h6>
            <div class="detail-item">
              <span class="label">Số phòng:</span>
              <span class="value">{{ booking.room_number }}</span>
            </div>
            <div class="detail-item">
              <span class="label">Loại phòng:</span>
              <span class="value">{{ booking.room_type }}</span>
            </div>
          </div>
        </div>

        <!-- Thông tin đặt phòng -->
        <div class="col-md-6">
          <div class="detail-card">
            <h6 class="card-title"><i class="fas fa-calendar-alt me-2"></i>Thời gian</h6>
            <div class="detail-item">
              <span class="label">Nhận phòng:</span>
              <span class="value">{{ formatDate(booking.check_in_date) }}</span>
            </div>
            <div class="detail-item">
              <span class="label">Trả phòng:</span>
              <span class="value">{{ formatDate(booking.check_out_date) }}</span>
            </div>
          </div>
        </div>

        <!-- Thông tin thanh toán -->
        <div class="col-md-6">
          <div class="detail-card">
            <h6 class="card-title"><i class="fas fa-money-bill-wave me-2"></i>Thanh toán</h6>
            <div class="detail-item">
              <span class="label">Tổng tiền:</span>
              <span class="value fw-bold text-primary">{{ formatPrice(booking.total_price) }}</span>
            </div>
            <div class="detail-item">
              <span class="label">Trạng thái:</span>
              <span
                class="badge"
                :class="getStatusBadgeClass(booking.booking_status)"
              >
                {{ booking.booking_status }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      v-else
      class="text-center py-4"
    >
      <p class="text-muted">Không tìm thấy thông tin đặt phòng</p>
    </div>

    <!-- Custom footer -->
    <template #footer>
      <button
        class="btn btn-secondary"
        @click="$emit('close')"
      >
        Đóng
      </button>
    </template>
  </ModalLayout>
</template>

<script>
import ModalLayout from '@/modules/admin/components/shared/ModalLayout.vue';
import bookingApi from '../../../api/booking.api';

export default {
  name: 'BookingDetail',
  components: {
    ModalLayout
  },
  props: {
    bookingId: {
      type: [Number, String],
      required: true
    }
  },
  data() {
    return {
      booking: null,
      loading: false
    };
  },
  async created() {
    await this.fetchBookingDetails();
  },
  methods: {
    async fetchBookingDetails() {
      try {
        this.loading = true;
        const response = await bookingApi.getBookingDetails(this.bookingId);
        this.booking = response;
      } catch (error) {
        console.error('Error fetching booking details:', error);
        this.$toast?.error('Không thể tải thông tin đặt phòng');
      } finally {
        this.loading = false;
      }
    },
    formatDate(date) {
      if (!date) return '';
      return new Date(date).toLocaleDateString('vi-VN');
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
    }
  }
};
</script>

<style scoped>
:deep(.modal-container) {
  width: 800px;
  max-width: 95%;
}

.booking-details {
  padding: 0.5rem;
}

.detail-card {
  background: var(--card-bg);
  padding: 1.25rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px var(--shadow-light);
}

.card-title {
  color: var(--heading-color);
  margin-bottom: 1rem;
  font-weight: 600;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.75rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--border-light);
}

.detail-item:last-child {
  border-bottom: none;
}

.label {
  color: var(--text-secondary);
  font-weight: 500;
}

.value {
  color: var(--text-primary);
  font-weight: 500;
}

.badge {
  padding: 0.5rem 1rem;
  border-radius: 4px;
  font-weight: 500;
}
</style>
