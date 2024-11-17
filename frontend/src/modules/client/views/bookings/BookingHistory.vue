<template>
  <!-- Empty State -->
  <div class="empty-state" v-if="!bookings.length && !isLoading">
    <div class="empty-illustration">
      <div class="icon-container">
        <div class="icon-circle"></div>
        <i :class="getEmptyStateIcon()" class="main-icon"></i>
        <div class="floating-elements">
          <i class="fas fa-star star-1"></i>
          <i class="fas fa-star star-2"></i>
          <i class="fas fa-star star-3"></i>
        </div>
      </div>
    </div>
    <h3>{{ getEmptyStateMessage() }}</h3>
    <p>{{ getEmptyStateDescription() }}</p>
    <router-link v-if="!hasAnyBookings" to="/rooms" class="browse-button">
      <span>Xem phòng ngay</span>
      <i class="fas fa-arrow-right"></i>
    </router-link>
  </div>

  <!-- Booking List -->
  <div v-else class="bookings-container">
    <h2 class="page-title">Lịch sử đặt phòng</h2>
    
    <!-- Status Filter -->
    <div class="status-filter">
      <button 
        v-for="status in bookingStatuses" 
        :key="status.value"
        :class="['status-btn', { active: currentStatus === status.value }]"
        @click="filterByStatus(status.value)"
      >
        <i :class="status.icon"></i>
        {{ status.label }}
      </button>
    </div>

    <!-- Loading State -->
    <div v-if="isLoading" class="loading-state">
      <i class="fas fa-spinner fa-spin"></i>
      <span>Đang tải dữ liệu...</span>
    </div>

    <!-- Bookings List -->
    <div v-else class="bookings-list">
      <div v-for="booking in bookings" :key="booking.booking_id" class="booking-card">
        <div class="booking-header">
          <div class="room-info">
            <span class="room-type">{{ booking.room_type }}</span>
            <span :class="['booking-type-badge', booking.booking_type]">
              {{ booking.booking_type === 'profile' ? 'Đặt qua hồ sơ' : 'Đặt trực tiếp' }}
            </span>
          </div>
          <span :class="['booking-status', booking.booking_status.toLowerCase()]">
            {{ getStatusLabel(booking.booking_status) }}
          </span>
        </div>

        <div class="booking-details">
          <div class="detail-item">
            <i class="fas fa-door-open"></i>
            <span>Phòng {{ booking.room_number }}</span>
          </div>
          <div class="detail-item">
            <i class="fas fa-calendar-alt"></i>
            <span>{{ formatDate(booking.check_in_date) }} - {{ formatDate(booking.check_out_date) }}</span>
          </div>
          <div class="detail-item">
            <i class="fas fa-money-bill-wave"></i>
            <span>{{ booking.total_price }}</span>
          </div>

          <div v-if="booking.guest_info" class="guest-info">
            <div class="detail-item">
              <i class="fas fa-user"></i>
              <span>{{ booking.guest_info.name }}</span>
            </div>
            <div class="detail-item">
              <i class="fas fa-envelope"></i>
              <span>{{ booking.guest_info.email }}</span>
            </div>
            <div class="detail-item">
              <i class="fas fa-phone"></i>
              <span>{{ booking.guest_info.phone }}</span>
            </div>
          </div>
        </div>

        <div class="booking-services" v-if="booking.services && booking.services.length">
          <h4>Dịch vụ đã đặt:</h4>
          <div class="services-list">
            <span v-for="(service, index) in booking.services" :key="index" class="service-tag">
              {{ service }}
            </span>
          </div>
        </div>

        <div class="booking-actions">
          <button 
            class="action-btn view"
            @click="viewBookingDetails(booking.booking_id)"
          >
            <i class="fas fa-eye"></i>
            Chi tiết
          </button>
          <button 
            v-if="booking.can_cancel"
            class="action-btn cancel"
            @click="cancelBooking(booking.booking_id)"
          >
            <i class="fas fa-times"></i>
            Hủy đặt phòng
          </button>
        </div>
      </div>
    </div>

    <!-- Pagination -->
    <div class="pagination" v-if="totalPages > 1">
      <button 
        :disabled="currentPage === 1"
        @click="changePage(currentPage - 1)"
        class="page-btn"
      >
        <i class="fas fa-chevron-left"></i>
      </button>
      <span class="page-info">Trang {{ currentPage }}/{{ totalPages }}</span>
      <button 
        :disabled="currentPage === totalPages"
        @click="changePage(currentPage + 1)"
        class="page-btn"
      >
        <i class="fas fa-chevron-right"></i>
      </button>
    </div>
  </div>
</template>

<script>
import axios from '@/shared/utils/axios';
import Swal from 'sweetalert2';

export default {
  name: 'BookingHistory',
  data() {
    return {
      bookings: [],
      isLoading: true,
      currentPage: 1,
      totalPages: 1,
      currentStatus: 'all',
      bookingStatuses: [
        { value: 'all', label: 'Tất cả', icon: 'fas fa-list' },
        { value: 'Pending', label: 'Chờ xác nhận', icon: 'fas fa-clock' },
        { value: 'Confirmed', label: 'Đã xác nhận', icon: 'fas fa-check' },
        { value: 'Completed', label: 'Đã trả phòng', icon: 'fas fa-check-double' },
        { value: 'Cancelled', label: 'Đã hủy', icon: 'fas fa-times' }
      ],
      hasAnyBookings: false
    };
  },
  methods: {
    async fetchBookings() {
      try {
        this.isLoading = true;
        const response = await axios.get('/api/customer/bookings', {
          params: {
            page: this.currentPage,
            limit: this.itemsPerPage,
            status: this.currentStatus
          }
        });
        
        if (response.data.success) {
          this.bookings = response.data.data.bookings;
          this.totalPages = response.data.data.pagination.total_pages;
        }
      } catch (error) {
        console.error('Lỗi khi lấy danh sách booking:', error);
      } finally {
        this.isLoading = false;
      }
    },

    formatDate(dateString) {
      return new Date(dateString).toLocaleDateString('vi-VN');
    },

    getStatusLabel(status) {
      const statusMap = {
        'Pending': 'Chờ xác nhận',
        'Confirmed': 'Đã xác nhận',
        'Completed': 'Hoàn thành',
        'Cancelled': 'Đã hủy'
      };
      return statusMap[status] || status;
    },

    async cancelBooking(bookingId) {
      try {
        // Hiện dialog xác nhận hủy
        const confirmResult = await Swal.fire({
          title: 'Xác nhận hủy đặt phòng?',
          html: `
            <div class="cancel-confirm-content">
              <i class="fas fa-exclamation-circle warning-icon"></i>
              <p>Bạn có chắc chắn muốn hủy đặt phòng này?</p>
              <small>Lưu ý: Hành động này không thể hoàn tác</small>
            </div>
          `,
          icon: 'warning',
          showCancelButton: true,
          confirmButtonText: 'Đồng ý hủy',
          cancelButtonText: 'Không, giữ lại',
          confirmButtonColor: '#d33',
          cancelButtonColor: '#3085d6',
          reverseButtons: true,
          customClass: {
            popup: 'cancel-booking-popup',
            confirmButton: 'cancel-confirm-btn',
            cancelButton: 'cancel-reject-btn'
          }
        });

        if (confirmResult.isConfirmed) {
          // Hiện loading state
          Swal.fire({
            title: 'Đang xử lý...',
            html: 'Vui lòng chờ trong giây lát',
            allowOutsideClick: false,
            didOpen: () => {
              Swal.showLoading();
            }
          });

          // Gọi API hủy đặt phòng
          const response = await axios.post(`/api/customer/bookings/${bookingId}/cancel`);
          
          if (response.data.success) {
            // Hiện thông báo thành công với animation
            await Swal.fire({
              title: 'Hủy đặt phòng thành công!',
              html: `
                <div class="cancel-success-content">
                  <div class="success-animation">
                    <i class="fas fa-check-circle success-icon"></i>
                  </div>
                  <p>Đơn đặt phòng đã được hủy thành công</p>
                  <div class="refund-info">
                    <i class="fas fa-info-circle"></i>
                    <span>Tiền hoàn trả (nếu có) sẽ được xử lý trong vòng 3-5 ngày làm việc</span>
                  </div>
                </div>
              `, 
              icon: 'success',
              confirmButtonText: 'Đóng',
              confirmButtonColor: '#28a745',
              customClass: {
                popup: 'cancel-success-popup'
              }
            });

            // Refresh lại danh sách booking
            await this.fetchBookings();
            
            // Hoặc xóa booking đó khỏi danh sách local
            this.bookings = this.bookings.filter(b => b.booking_id !== bookingId);
          }
        }
      } catch (error) {
        // Hiện thông báo lỗi
        await Swal.fire({
          title: 'Không thể hủy đặt phòng!',
          html: `
            <div class="cancel-error-content">
              <i class="fas fa-times-circle error-icon"></i>
              <p>${error.response?.data?.message || 'Đã có lỗi xảy ra, vui lòng thử lại sau'}</p>
            </div>
          `,
          icon: 'error',
          confirmButtonText: 'Đóng',
          confirmButtonColor: '#d33'
        });
      }
    },

    viewBookingDetails(bookingId) {
      this.$router.push(`/bookings/${bookingId}`);
    },

    changePage(page) {
      this.currentPage = page;
      this.fetchBookings();
    },

    filterByStatus(status) {
      this.currentStatus = status;
      this.currentPage = 1;
      this.fetchBookings();
    },

    getEmptyStateIcon() {
      const icons = {
        'Pending': 'fas fa-clock',
        'Confirmed': 'fas fa-check-circle',
        'Completed': 'fas fa-calendar-check',
        'Cancelled': 'fas fa-times'
      };
      return icons[this.currentStatus] || 'fas fa-list';
    },

    getEmptyStateMessage() {
      const messages = {
        'Pending': 'Chưa có đơn đặt phòng nào',
        'Confirmed': 'Chưa có đơn đặt phòng nào',
        'Completed': 'Chưa có đơn đặt phòng nào',
        'Cancelled': 'Chưa có đơn đặt phòng nào'
      };
      return messages[this.currentStatus] || 'Chưa có đơn đặt phòng nào';
    },

    getEmptyStateDescription() {
      const descriptions = {
        'Pending': 'Hãy đặt phòng ngay để trải nghiệm dịch vụ đẳng cấp của chúng tôi!',
        'Confirmed': 'Hãy đặt phòng ngay để trải nghiệm dịch vụ đẳng cấp của chúng tôi!',
        'Completed': 'Hãy đặt phòng ngay để trải nghiệm dịch vụ đẳng cấp của chúng tôi!',
        'Cancelled': 'Hãy đặt phòng ngay để trải nghiệm dịch vụ đẳng cấp của chúng tôi!'
      };
      return descriptions[this.currentStatus] || 'Hãy đặt phòng ngay để trải nghiệm dịch vụ đẳng cấp của chúng tôi!';
    }
  },
  mounted() {
    this.fetchBookings();
  }
};
</script>

<style scoped>
.empty-state {
  text-align: center;
  padding: 60px 20px;
  max-width: 500px;
  margin: 40px auto;
}

.icon-container {
  position: relative;
  width: 160px;
  height: 160px;
  margin: 0 auto 40px;
}

.icon-circle {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 120px;
  height: 120px;
  background: linear-gradient(145deg, #1e3c7220, #2a529820);
  border-radius: 50%;
  animation: pulse 2s infinite;
}

.main-icon {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 48px;
  color: #1e3c72;
  animation: float 3s infinite ease-in-out;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.floating-elements i {
  position: absolute;
}

.star-1, .star-2, .star-3 {
  color: #ffd700;
  animation: twinkle 2s infinite;
}

.star-1 {
  top: 20%;
  left: 20%;
  font-size: 16px;
}

.star-2 {
  top: 30%;
  right: 20%;
  font-size: 14px;
  animation-delay: 0.3s;
}

.star-3 {
  bottom: 25%;
  left: 30%;
  font-size: 12px;
  animation-delay: 0.6s;
}

.circle-1, .circle-2 {
  color: #2a5298;
  opacity: 0.3;
}

.circle-1 {
  top: 15%;
  right: 25%;
  font-size: 8px;
  animation: twinkle 2s infinite 1s;
}

.circle-2 {
  bottom: 20%;
  right: 30%;
  font-size: 10px;
  animation: twinkle 2s infinite 1.5s;
}

h3 {
  font-size: 1.8rem;
  color: #1e3c72;
  margin-bottom: 16px;
  font-weight: 600;
}

p {
  color: #666;
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 30px;
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
}

.browse-button {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 14px 32px;
  background: linear-gradient(145deg, #1e3c72, #2a5298);
  color: white;
  border-radius: 12px;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
}

.browse-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(30, 60, 114, 0.2);
}

.browse-button i {
  transition: transform 0.3s ease;
}

.browse-button:hover i {
  transform: translateX(5px);
}

@keyframes pulse {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.2; }
  50% { transform: translate(-50%, -50%) scale(1.1); opacity: 0.3; }
  100% { transform: translate(-50%, -50%) scale(1); opacity: 0.2; }
}

@keyframes float {
  0%, 100% { 
    transform: translate(-50%, -50%);
  }
  50% { 
    transform: translate(-50%, -60%);
  }
}

@keyframes twinkle {
  0%, 100% { opacity: 0.3; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.3); }
}

@media (max-width: 768px) {
  .icon-container {
    width: 120px;
    height: 120px;
  }

  .icon-circle {
    width: 90px;
    height: 90px;
  }

  .main-icon {
    font-size: 36px;
  }

  h3 {
    font-size: 1.5rem;
  }

  p {
    font-size: 1rem;
  }

  .browse-button {
    padding: 12px 24px;
  }
}

.bookings-container {
  max-width: 1200px;
  margin: 40px auto;
  padding: 0 20px;
}

.page-title {
  font-size: 2rem;
  color: #1e3c72;
  margin-bottom: 30px;
  text-align: center;
}

.status-filter {
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
  flex-wrap: wrap;
  justify-content: center;
}

.status-btn {
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  background: #f5f5f5;
  color: #666;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
}

.status-btn.active {
  background: #1e3c72;
  color: white;
}

.status-btn:hover {
  transform: translateY(-2px);
}

.booking-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
  border-left: 4px solid transparent;
}

.booking-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}

.booking-card.pending { border-left-color: #856404; }
.booking-card.confirmed { border-left-color: #155724; }
.booking-card.completed { border-left-color: #004085; }
.booking-card.cancelled { border-left-color: #721c24; }

.booking-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.room-type {
  font-size: 1.2rem;
  font-weight: 600;
  color: #1e3c72;
}

.booking-status {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.9rem;
}

.booking-status.pending { background: #fff3cd; color: #856404; }
.booking-status.confirmed { background: #d4edda; color: #155724; }
.booking-status.completed { background: #cce5ff; color: #004085; }
.booking-status.cancelled { background: #f8d7da; color: #721c24; }

.booking-details {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
  margin-bottom: 15px;
}

.detail-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.detail-item i {
  color: #1e3c72;
}

.booking-services {
  margin-top: 15px;
  padding-top: 15px;
  border-top: 1px solid #eee;
}

.services-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}

.service-tag {
  background: #e9ecef;
  padding: 4px 10px;
  border-radius: 15px;
  font-size: 0.9rem;
}

.booking-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.action-btn {
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.3s ease;
}

.action-btn.view {
  background: #1e3c72;
  color: white;
}

.action-btn.cancel {
  background: #dc3545;
  color: white;
}

.action-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
  margin-top: 30px;
}

.page-btn {
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  background: #1e3c72;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
}

.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-info {
  font-size: 0.9rem;
  color: #666;
}

.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 40px;
  color: #1e3c72;
}

.loading-state i {
  font-size: 2rem;
}

@media (max-width: 768px) {
  .booking-details {
    grid-template-columns: 1fr;
  }
  
  .status-filter {
    justify-content: flex-start;
    overflow-x: auto;
    padding-bottom: 10px;
  }
  
  .status-btn {
    white-space: nowrap;
  }
}

/* Cancel Booking Dialog Styles */
:deep(.cancel-booking-popup) {
  border-radius: 20px;
  padding: 20px;
}

.guest-info {
  margin-top: 15px;
  padding-top: 15px;
  border-top: 1px dashed #eee;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 10px;
}

.guest-info .detail-item i {
  color: #2a5298;
}

/* Responsive */
@media (max-width: 768px) {
  .guest-info {
    grid-template-columns: 1fr;
  }
}

.room-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.booking-type-badge {
  font-size: 0.8rem;
  padding: 4px 8px;
  border-radius: 12px;
  font-weight: 500;
}

.booking-type-badge.profile {
  background: #e3f2fd;
  color: #1976d2;
}

.booking-type-badge.guest {
  background: #f3e5f5;
  color: #7b1fa2;
}
</style>