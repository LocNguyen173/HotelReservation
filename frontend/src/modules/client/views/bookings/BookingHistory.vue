<template>
  <div>
    <!-- Error State -->
    <div v-if="bookingStore.error" class="alert alert-danger">
      {{ bookingStore.error }}
    </div>

    <!-- Empty State -->
    <div class="empty-state" v-if="!bookingStore.hasAnyBookings && !bookingStore.loading">
      <div class="text-center">
        <i class="fas fa-calendar-times empty-icon"></i>
        <h3>Chưa có đơn đặt phòng nào</h3>
        <p>Bạn chưa có lịch sử đặt phòng nào.</p>
      </div>
    </div>

    <!-- Booking List -->
    <div v-else class="bookings-container">
      <!-- Status Filter -->
      <div class="status-filter">
        <button 
          v-for="status in bookingStore.bookingStatuses" 
          :key="status.value"
          :class="['status-btn', { active: currentStatus === status.value }]"
          @click="bookingStore.filterByStatus(status.value)"
        >
          <i :class="status.icon"></i>
          {{ status.label }}
        </button>
      </div>

      <!-- Loading State -->
      <div v-if="bookingStore.loading" class="loading-state">
        <i class="fas fa-spinner fa-spin"></i>
        <span>Đang tải dữ liệu...</span>
      </div>

      <!-- Bookings List -->
      <div v-else class="bookings-list">
        <div v-for="booking in bookingStore.bookings" 
             :key="booking.booking_id" 
             class="booking-card"
        >
          <div class="booking-header">
            <h3>Đơn đặt phòng #{{ booking.booking_id }}</h3>
            <span :class="['status-badge', booking.booking_status.toLowerCase()]">
              {{ booking.booking_status }}
            </span>
          </div>

          <div class="booking-details">
            <div class="detail-item">
              <i class="fas fa-bed"></i>
              <span>Phòng {{ booking.room_number }}</span>
            </div>
            
            <div class="detail-item">
              <i class="fas fa-calendar-alt"></i>
              <span>Check-in: {{ new Date(booking.check_in_date).toLocaleDateString('vi-VN') }}</span>
            </div>

            <div class="detail-item">
              <i class="fas fa-calendar-check"></i>
              <span>Check-out: {{ new Date(booking.check_out_date).toLocaleDateString('vi-VN') }}</span>
            </div>

            <div class="detail-item">
              <i class="fas fa-money-bill-wave"></i>
              <span>Tổng tiền: {{ new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(booking.total_price) }}</span>
            </div>
          </div>

          <div class="booking-actions" v-if="booking.booking_status === 'Pending'">
            <button class="btn btn-danger" @click="handleCancel(booking.booking_id)">
              <i class="fas fa-times"></i> Hủy đặt phòng
            </button>
          </div>
        </div>
      </div>

      <!-- Pagination -->
      <div class="pagination" v-if="bookingStore.pagination.totalPages > 1">
        <button 
          v-for="page in bookingStore.pagination.totalPages" 
          :key="page"
          :class="['page-btn', { active: page === bookingStore.pagination.currentPage }]"
          @click="bookingStore.changePage(page)"
        >
          {{ page }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useBookingStore } from '@/modules/client/store/booking'
import { onMounted, ref } from 'vue'
import Swal from 'sweetalert2'

const bookingStore = useBookingStore()
const currentStatus = ref('all')

onMounted(async () => {
  await bookingStore.getMyBookings()
})

const handleCancel = async (bookingId) => {
  try {
    const confirmResult = await Swal.fire({
      title: 'Xác nhận hủy đặt phòng?',
      html: `
        <div class="cancel-confirm-content">
          <i class="fas fa-exclamation-circle warning-icon"></i>
          <p>Bạn có chắc chắn muốn hủy đặt phòng này?</p>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Xác nhận hủy',
      cancelButtonText: 'Đóng',
      confirmButtonColor: '#d33'
    })

    if (confirmResult.isConfirmed) {
      const result = await bookingStore.cancelBooking(bookingId)
      if (result.success) {
        await Swal.fire({
          title: 'Hủy đặt phòng thành công!',
          icon: 'success'
        })
      }
    }
  } catch (error) {
    console.error('Error cancelling booking:', error)
    await Swal.fire({
      title: 'Không thể hủy đặt phòng!',
      icon: 'error'
    })
  }
}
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

.bookings-container {
  padding: 20px;
}

.booking-card {
  background: white;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.booking-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.status-badge {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.9em;
  font-weight: 500;
}

.status-badge.pending {
  background: #fff3e0;
  color: #f57c00;
}

.status-badge.confirmed {
  background: #e3f2fd;
  color: #1976d2;
}

.status-badge.completed {
  background: #e8f5e9;
  color: #388e3c;
}

.status-badge.cancelled {
  background: #ffebee;
  color: #d32f2f;
}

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

.booking-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>