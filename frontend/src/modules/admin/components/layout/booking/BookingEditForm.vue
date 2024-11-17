<template>
  <ModalLayout 
    :title="`Cập nhật đặt phòng ${bookingId ? '#' + bookingId : ''}`"
    @close="handleClose"
    @save="handleSubmit"
  >
    <div v-if="loading" class="text-center py-4">
      <div class="spinner-border text-primary"></div>
    </div>

    <div v-else class="booking-edit-form">
      <!-- Thông tin cơ bản - Chỉ đọc -->
      <div class="mb-4">
        <h6 class="form-label">Thông tin đặt phòng</h6>
        <div class="row">
          <div class="col-md-6">
            <p class="mb-2">
              <strong>Khách hàng:</strong> {{ booking?.full_name }}
            </p>
            <p class="mb-2">
              <strong>Số phòng:</strong> {{ booking?.room_number }}
            </p>
          </div>
          <div class="col-md-6">
            <p class="mb-2">
              <strong>Check-in:</strong> {{ formatDate(booking?.check_in_date) }}
            </p>
            <p class="mb-2">
              <strong>Check-out:</strong> {{ formatDate(booking?.check_out_date) }}
            </p>
          </div>
        </div>
      </div>

      <!-- Cập nhật trạng thái -->
      <div class="mb-3">
        <label class="form-label">Trạng thái đặt phòng</label>
        <select 
          v-model="selectedStatus" 
          class="form-select"
          :class="{'is-invalid': validationError}"
        >
          <option value="Pending">Chờ xác nhận</option>
          <option value="Confirmed">Đã xác nhận</option>
          <option value="Cancelled">Đã hủy</option>
          <option value="Completed">Hoàn thành</option>
        </select>
        <div class="invalid-feedback">{{ validationError }}</div>
      </div>
    </div>

    <!-- Custom footer -->
    <template #footer>
      <button 
        type="button" 
        class="btn btn-secondary" 
        @click="handleClose"
      >
        Đóng
      </button>
      <button 
        type="button" 
        class="btn btn-danger" 
        @click="handleCancel"
        :disabled="loading"
      >
        Hủy đặt phòng
      </button>
      <button 
        type="button" 
        class="btn btn-primary" 
        @click="handleSubmit"
        :disabled="loading"
      >
        Cập nhật
      </button>
    </template>
  </ModalLayout>
</template>

<script>
import ModalLayout from '@/modules/admin/components/shared/ModalLayout.vue'
import bookingApi from '../../../api/booking.api'

export default {
  name: 'BookingEditForm',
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
      selectedStatus: '',
      loading: false,
      validationError: ''
    }
  },
  async created() {
    if (this.bookingId) {
      await this.fetchBookingDetails(this.bookingId)
    }
  },
  methods: {
    async fetchBookingDetails(bookingId) {
      try {
        this.loading = true
        const data = await bookingApi.getBookingDetails(bookingId)
        this.booking = data
        this.selectedStatus = data.booking_status
      } catch (error) {
        console.error('Error fetching booking details:', error)
        this.$toast?.error('Không thể tải thông tin đặt phòng')
      } finally {
        this.loading = false
      }
    },
    formatDate(date) {
      return new Date(date).toLocaleDateString('vi-VN')
    },
    async handleSubmit() {
      try {
        this.loading = true
        this.validationError = ''

        if (!this.bookingId) {
          throw new Error('Không tìm thấy mã đặt phòng')
        }

        await bookingApi.updateBookingStatus(this.bookingId, this.selectedStatus)
        
        this.$toast?.success('Cập nhật trạng thái thành công')
        this.$emit('booking-updated')
        this.$emit('close')
      } catch (error) {
        console.error('Error updating booking:', error)
        this.validationError = 'Không thể cập nhật trạng thái đặt phòng'
      } finally {
        this.loading = false
      }
    },
    async handleCancel() {
      if (!confirm('Bạn có chắc chắn muốn hủy đặt phòng này?')) return

      try {
        this.loading = true
        if (!this.bookingId) {
          throw new Error('Không tìm thấy mã đặt phòng')
        }

        await bookingApi.cancelBooking(this.bookingId)
        
        this.$toast?.success('Hủy đặt phòng thành công')
        this.$emit('booking-updated')
        this.$emit('close')
      } catch (error) {
        console.error('Error cancelling booking:', error)
        this.$toast?.error('Không thể hủy đặt phòng')
      } finally {
        this.loading = false
      }
    },
    handleClose() {
      this.$emit('close')
    }
  }
}
</script>

<style scoped>
.booking-edit-form {
  padding: 1rem;
}
</style>
