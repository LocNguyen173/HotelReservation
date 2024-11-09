<template>
  <div class="room-type-detail">
    <!-- Hero Section với Gallery -->
    <div class="hero-gallery" v-if="roomType">
      <swiper
        :modules="modules"
        :slides-per-view="1"
        :space-between="30"
        :navigation="true"
        :pagination="{ clickable: true }"
        :autoplay="{ delay: 3000, disableOnInteraction: false }"
        class="mySwiper"
      >
        <swiper-slide v-for="(image, index) in roomType.images" :key="index">
          <div class="gallery-image" :style="`background-image: url(${image})`">
            <div class="overlay"></div>
          </div>
        </swiper-slide>
      </swiper>
      
      <div class="hero-content container">
        <h1 class="type-name">{{ roomType.type_name }}</h1>
        <div class="quick-info">
          <span class="info-item">
            <i class="fas fa-user-friends"></i>
            Tối đa {{ roomType.capacity }} khách
          </span>
          <span class="info-item">
            <i class="fas fa-expand"></i>
            {{ roomType.room_size }}m²
          </span>
          <span class="info-item">
            <i class="fas fa-bed"></i>
            {{ roomType.bed_type }}
          </span>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="container main-content">
      <div class="content-grid">
        <!-- Left Column -->
        <div class="left-column">
          <!-- Overview Section -->
          <section class="overview-section">
            <h2>Tổng quan</h2>
            <p class="description">{{ roomType.description }}</p>
            <div class="highlights">
              <div class="highlight-item" v-for="highlight in highlights" :key="highlight.id">
                <i :class="highlight.icon"></i>
                <span>{{ highlight.text }}</span>
              </div>
            </div>
          </section>

          <!-- Amenities Section -->
          <section class="amenities-section">
            <h2>Tiện nghi phòng</h2>
            <div class="amenities-grid">
              <div v-for="(amenities, category) in roomType.amenities" 
                   :key="category" 
                   class="amenity-category">
                <h3>
                  <i :class="getCategoryIcon(category)"></i>
                  {{ category }}
                </h3>
                <ul>
                  <li v-for="amenity in amenities" :key="amenity.amenity_id">
                    <i :class="getAmenityIcon(amenity.amenity_name)"></i>
                    {{ amenity.amenity_name }}
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Room Policy -->
          <section class="policy-section">
            <h2>Chính sách phòng</h2>
            <div class="policy-grid">
              <div class="policy-item">
                <i class="fas fa-clock"></i>
                <div class="policy-content">
                  <h4>Nhận phòng & Trả phòng</h4>
                  <p>Nhận phòng: 14:00</p>
                  <p>Trả phòng: 12:00</p>
                </div>
              </div>
              <div class="policy-item">
                <i class="fas fa-smoking-ban"></i>
                <div class="policy-content">
                  <h4>Không hút thuốc</h4>
                  <p>Phòng không hút thuốc</p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <!-- Right Column - Booking Widget -->
        <div class="right-column">
          <div class="booking-widget" :class="{ 'sticky': isSticky }">
            <div class="price-section">
              <div class="price">
                {{ formatPrice(roomType.base_price) }}
                <span class="per-night">/ đêm</span>
              </div>
              <div class="original-price" v-if="hasDiscount">
                <span>Giá gốc: </span>
                <del>{{ formatPrice(roomType.original_price) }}</del>
              </div>
            </div>

            <div class="booking-form">
              <div class="date-picker">
                <div class="check-in">
                  <label>Nhận phòng</label>
                  <date-picker v-model="checkInDate" :min-date="new Date()" />
                </div>
                <div class="check-out">
                  <label>Trả phòng</label>
                  <date-picker v-model="checkOutDate" :min-date="checkInDate" />
                </div>
              </div>

              <div class="guests">
                <label>Số lượng khách</label>
                <div class="guest-counter">
                  <button @click="decreaseGuests" :disabled="guests <= 1">
                    <i class="fas fa-minus"></i>
                  </button>
                  <span>{{ guests }} khách</span>
                  <button @click="increaseGuests" :disabled="guests >= roomType.capacity">
                    <i class="fas fa-plus"></i>
                  </button>
                </div>
              </div>

              <button 
                class="book-now-btn" 
                @click="showBookingModal = true"
                :disabled="!roomType.hasAvailableRooms"
              >
                {{ roomType.hasAvailableRooms ? 'Đặt phòng ngay' : 'Hết phòng' }}
              </button>

              <div class="room-status" v-if="roomType.hasAvailableRooms">
                <i class="fas fa-info-circle"></i>
                Còn {{ roomType.availableRoomsCount }} phòng trống
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Thêm BookingModal -->
    <booking-modal
      v-if="showBookingModal"
      :room-type="roomType"
      :check-in-date="checkInDate"
      :check-out-date="checkOutDate"
      :guests="guests"
      @close="showBookingModal = false"
      @submit="handleBooking"
    />
  </div>
</template>

<style scoped>
.room-type-detail {
  background: #fff;
}

.hero-gallery {
  position: relative;
  height: 80vh;
}

.hero-gallery .swiper {
  height: 100%;
}

.gallery-image {
  height: 100%;
  background-size: cover;
  background-position: center;
}

.gallery-image .overlay {
  background: linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.5));
  position: absolute;
  inset: 0;
}

.hero-content {
  position: absolute;
  bottom: 10%;
  left: 50%;
  transform: translateX(-50%);
  color: #fff;
  text-align: center;
  z-index: 10;
  width: 100%;
  max-width: 1200px;
  padding: 0 2rem;
}

.type-name {
  font-size: 3.5rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
  font-family: 'Playfair Display', serif;
}

.quick-info {
  display: flex;
  gap: 2rem;
  justify-content: center;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.1rem;
  background: rgba(255,255,255,0.1);
  padding: 0.5rem 1rem;
  border-radius: 50px;
  backdrop-filter: blur(8px);
}

.main-content {
  padding: 4rem 0;
  background: #f8fafc;
}

.content-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 3rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

/* Thêm các styles khác cho sections */
.overview-section,
.amenities-section,
.policy-section {
  background: #fff;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
  margin-bottom: 2rem;
}

/* Booking widget styles */
.booking-widget {
  background: #fff;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  position: sticky;
  top: 2rem;
}

/* Add more styles as needed */

.overview-section {
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
  border-radius: 16px;
  padding: 3rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(229, 231, 235, 0.5);
  position: relative;
  overflow: hidden;
}

.overview-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, #1a4d2e 0%, #2d6a4f 100%);
}

.overview-section h2 {
  font-family: 'Playfair Display', serif;
  font-size: 2.5rem;
  color: #1a1a1a;
  margin-bottom: 1.5rem;
  position: relative;
  display: inline-block;
}

.overview-section h2::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 0;
  width: 60px;
  height: 2px;
  background: #1a4d2e;
}

.overview-section .description {
  font-size: 1.1rem;
  line-height: 1.8;
  color: #4b5563;
  margin-bottom: 2rem;
  font-weight: 300;
  letter-spacing: 0.3px;
}

.highlights {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.highlight-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.03);
  transition: all 0.3s ease;
}

.highlight-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.06);
}

.highlight-item i {
  font-size: 1.5rem;
  color: #1a4d2e;
  background: rgba(26, 77, 46, 0.1);
  padding: 1rem;
  border-radius: 50%;
}

.highlight-item span {
  font-size: 1.1rem;
  color: #374151;
  font-weight: 500;
}
</style>

<script>
// Import Swiper Vue.js components
import { Swiper, SwiperSlide } from 'swiper/vue';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';

// Import required modules
import { Navigation, Pagination, A11y, Autoplay } from 'swiper/modules';
import axios from 'axios';
import BookingModal from '@/components/booking/BookingModal.vue'

export default {
  name: 'RoomTypeDetail',
  
  components: {
    Swiper,
    SwiperSlide,
    BookingModal
  },

  data() {
    return {
      roomType: null,
      loading: false,
      error: null,
      showBookingModal: false,
      checkInDate: null,
      checkOutDate: null,
      guests: 1,
      isSticky: false,
      modules: [Navigation, Pagination, A11y, Autoplay]
    }
  },

  async created() {
    await this.fetchRoomTypeDetail();
  },

  methods: {
    async fetchRoomTypeDetail() {
      try {
        this.loading = true;
        const response = await axios.get(
          `/api/customer/room-types/${this.$route.params.type_id}`
        );
        this.roomType = response.data;
      } catch (error) {
        console.error('Error fetching room type details:', error);
        this.error = error.message;
      } finally {
        this.loading = false;
      }
    },

    formatPrice(price) {
      return new Intl.NumberFormat('vi-VN').format(price);
    },

    bookRoom() {
      if (!this.roomType.hasAvailableRooms) return;
      this.showBookingModal = true;
    },

    async handleBooking(bookingData) {
      if (!await this.checkAvailability()) {
        this.$toast.error('Phòng đã hết trong thời gian bạn chọn');
        return;
      }

      try {
        const response = await axios.post('/api/customer/bookings', {
          room_type_id: this.roomType.room_type_id,
          ...bookingData
        });

        if (response.data) {
          this.$toast.success('Đặt phòng thành công!');
          this.showBookingModal = false;
          this.$router.push(`/bookings/${response.data.booking_id}`);
        }
      } catch (error) {
        console.error('Error booking room:', error);
        this.$toast.error('Có lỗi xảy ra khi đặt phòng');
      }
    },

    getCategoryIcon(category) {
      const icons = {
        'Tiện nghi cơ bản': 'fas fa-concierge-bell',
        'Tiện nghi cao cấp': 'fas fa-star',
        'Giải trí': 'fas fa-tv',
        'An ninh': 'fas fa-shield-alt',
        'Phòng tắm': 'fas fa-bath',
        'Bếp': 'fas fa-utensils',
        'View': 'fas fa-mountain'
      };
      return icons[category] || 'fas fa-check';
    },

    getAmenityIcon(amenityName) {
      const icons = {
        'Wifi': 'fas fa-wifi',
        'TV': 'fas fa-tv',
        'Điều hòa': 'fas fa-snowflake',
        'Két an toàn': 'fas fa-lock',
        'Minibar': 'fas fa-glass-martini',
        'Bồn tắm': 'fas fa-bath'
        // Thêm các icon khác tương ứng với các tiện nghi
      };
      return icons[amenityName] || 'fas fa-check';
    },

    decreaseGuests() {
      if (this.guests > 1) {
        this.guests--;
      }
    },

    increaseGuests() {
      if (this.roomType && this.guests < this.roomType.capacity) {
        this.guests++;
      }
    },

    async checkAvailability() {
      if (!this.checkInDate || !this.checkOutDate) {
        this.$toast.error('Vui lòng chọn ngày nhận và trả phòng');
        return false;
      }

      try {
        const response = await axios.get(`/api/customer/room-types/${this.roomType.room_type_id}/availability`, {
          params: {
            check_in: this.checkInDate,
            check_out: this.checkOutDate
          }
        });
        
        return response.data.available;
      } catch (error) {
        console.error('Error checking availability:', error);
        this.$toast.error('Không thể kiểm tra tình trạng phòng');
        return false;
      }
    }
  },

  computed: {
    hasAvailableRooms() {
      return this.roomType && this.roomType.availableRoomsCount > 0;
    },
    
    hasDiscount() {
      return this.roomType && 
             this.roomType.original_price && 
             this.roomType.original_price > this.roomType.base_price;
    }
  }
}
</script>