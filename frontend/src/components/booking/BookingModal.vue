<template>
  <modal name="booking-modal" height="auto" :scrollable="true">
    <div class="booking-form p-6">
      <h2 class="text-2xl font-bold mb-4">Đặt phòng {{ roomType.type_name }}</h2>
      
      <!-- Chọn ngày -->
      <div class="mb-4">
        <label class="block mb-2">Ngày check-in</label>
        <date-picker 
          v-model="checkInDate"
          :min-date="new Date()"
          @input="updateTotalPrice"
        />
      </div>

      <div class="mb-4">
        <label class="block mb-2">Ngày check-out</label>
        <date-picker 
          v-model="checkOutDate"
          :min-date="checkInDate"
          @input="updateTotalPrice"
        />
      </div>

      <!-- Số lượng khách -->
      <div class="mb-4">
        <label class="block mb-2">Số lượng khách</label>
        <input 
          type="number" 
          v-model="guests"
          :max="roomType.capacity"
          min="1"
          class="form-input"
        />
      </div>

      <!-- Dịch vụ đi kèm -->
      <div class="mb-4">
        <h3 class="font-semibold mb-2">Dịch vụ thêm</h3>
        <div class="services-grid">
          <div 
            v-for="service in availableServices" 
            :key="service.service_id"
            class="service-item"
          >
            <input 
              type="checkbox"
              v-model="selectedServices"
              :value="service"
              @change="updateTotalPrice"
            />
            <span>{{ service.service_name }}</span>
            <span class="text-gray-600">
              {{ formatPrice(service.price) }}đ
            </span>
          </div>
        </div>
      </div>

      <!-- Tổng tiền -->
      <div class="total-price mb-4">
        <div class="flex justify-between">
          <span>Giá phòng ({{ numberOfNights }} đêm):</span>
          <span>{{ formatPrice(roomPrice) }}đ</span>
        </div>
        <div class="flex justify-between" v-if="servicesTotal > 0">
          <span>Dịch vụ:</span>
          <span>{{ formatPrice(servicesTotal) }}đ</span>
        </div>
        <div class="flex justify-between font-bold">
          <span>Tổng cộng:</span>
          <span>{{ formatPrice(totalPrice) }}đ</span>
        </div>
      </div>

      <div class="flex justify-end gap-4">
        <button 
          class="btn-secondary"
          @click="$modal.hide('booking-modal')"
        >
          Hủy
        </button>
        <button 
          class="btn-primary"
          @click="submitBooking"
          :disabled="!isValid"
        >
          Xác nhận đặt phòng
        </button>
      </div>
    </div>
  </modal>
</template>

<script>
export default {
  props: {
    roomType: {
      type: Object,
      required: true
    },
    onSubmit: {
      type: Function,
      required: true
    }
  },

  data() {
    return {
      checkInDate: null,
      checkOutDate: null,
      guests: 1,
      selectedServices: [],
      availableServices: [],
      loading: false
    }
  },

  async created() {
    // Lấy danh sách dịch vụ có sẵn
    const response = await axiosInstance.get('/api/customer/services');
    this.availableServices = response.data;
  },

  computed: {
    numberOfNights() {
      if (!this.checkInDate || !this.checkOutDate) return 0;
      return Math.ceil(
        (new Date(this.checkOutDate) - new Date(this.checkInDate)) / 
        (1000 * 60 * 60 * 24)
      );
    },

    roomPrice() {
      return this.numberOfNights * this.roomType.base_price;
    },

    servicesTotal() {
      return this.selectedServices.reduce((total, service) => {
        return total + service.price;
      }, 0);
    },

    totalPrice() {
      return this.roomPrice + this.servicesTotal;
    },

    isValid() {
      return this.checkInDate && 
             this.checkOutDate && 
             this.guests > 0 &&
             this.guests <= this.roomType.capacity;
    }
  },

  methods: {
    formatPrice(price) {
      return new Intl.NumberFormat('vi-VN').format(price);
    },

    updateTotalPrice() {
      // Tự động cập nhật khi thay đổi ngày hoặc dịch vụ
    },

    async submitBooking() {
      if (!this.isValid) return;

      this.loading = true;
      try {
        await this.onSubmit({
          checkInDate: this.checkInDate,
          checkOutDate: this.checkOutDate,
          guests: this.guests,
          selectedServices: this.selectedServices.map(s => ({
            service_id: s.service_id,
            quantity: 1 // Có thể thêm số lượng cho mỗi dịch vụ
          }))
        });
        this.$modal.hide('booking-modal');
      } catch (error) {
        console.error('Error:', error);
      } finally {
        this.loading = false;
      }
    }
  }
}
</script> 