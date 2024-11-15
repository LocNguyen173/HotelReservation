<template>
  <div v-if="isDataLoaded" class="room-type-detail">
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
                  <p>Check-in</p>
                  <p>Check-out</p>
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
            <!-- Price Section với Animation -->
            <div class="price-section">
              <div class="current-price">
                <div class="price-tag">
                  <span class="currency">₫</span>
                  <span class="amount">{{ formatPriceDisplay(roomType.base_price) }}</span>
                  <span class="per-night">/đêm</span>
                </div>
              </div>
              <div class="discount-badge" v-if="hasDiscount">
                <span class="save-text">Tiết kiệm</span>
                <span class="save-amount">{{ calculateDiscount }}%</span>
              </div>
            </div>

            <div class="booking-form">
              <!-- Date Range Picker -->
              <div class="date-time-picker">
                <!-- Check-in Section -->
                <div class="picker-section check-in">
                  <div class="picker-header">
                    <i class="far fa-calendar-alt"></i>
                    <div class="header-content">
                      <label>Check-in</label>
                      <!-- <span class="sublabel">Từ 14:00</span> -->
                    </div>
                  </div>
                  
                  <div class="picker-content">
                    <date-picker 
                      v-model="checkInDate"
                      :min-date="new Date()"
                      :format="'dd/MM/yyyy'"
                      :enable-time-picker="false"
                      :auto-apply="true"
                      :clearable="false"
                      :teleport="true"
                      placeholder="Chọn ngày"
                      locale="vi"
                      class="modern-datepicker"
                      @focus="isCheckInFocused = true"
                      @blur="isCheckInFocused = false"
                      @update:model-value="(val) => {
                        checkInDate = val;
                        closeCalendar();
                      }"
                    />
                  </div>
                </div>

                <div class="picker-separator">
                  <div class="separator-line"></div>
                </div>

                <!-- Check-out Section -->
                <div class="picker-section check-out">
                  <div class="picker-header">
                    <i class="far fa-calendar-alt"></i>
                    <div class="header-content">
                      <label>Check-out</label>
                      <!-- <span class="sublabel">Trước 12:00</span> -->
                    </div>
                  </div>
                  
                  <div class="picker-content">
                    <date-picker 
                      v-model="checkOutDate"
                      :min-date="checkInDate || new Date()"
                      :format="'dd/MM/yyyy'"
                      :enable-time-picker="false"
                      :auto-apply="true"
                      :clearable="false"
                      :teleport="true"
                      placeholder="Chọn ngày"
                      locale="vi"
                      class="modern-datepicker"
                      @focus="isCheckOutFocused = true"
                      @blur="isCheckOutFocused = false"
                      @update:model-value="(val) => {
                        checkOutDate = val;
                        closeCalendar();
                      }"
                    />
                  </div>
                </div>
              </div>

              <!-- Guest Selector với Animation -->
              <div class="guest-selector">
                <div class="guest-selector-header">
                  <div class="guest-icon">
                    <i class="fas fa-user-friends"></i>
                  </div>
                  <div class="guest-label">
                    <span class="label-text">Số lượng khách</span>
                    <span class="max-guests">Tối đa {{ roomType.capacity }} khách</span>
                  </div>
                </div>
                
                <div class="guest-counter">
                  <button 
                    class="counter-btn" 
                    @click="decreaseGuests"
                    :disabled="guests <= 1"
                  >
                    <i class="fas fa-minus"></i>
                  </button>
                  
                  <div class="guest-number">
                    <span class="number">{{ guests }}</span>
                    <span class="text">khách</span>
                  </div>
                  
                  <button 
                    class="counter-btn" 
                    @click="increaseGuests"
                    :disabled="guests >= roomType.capacity"
                  >
                    <i class="fas fa-plus"></i>
                  </button>
                </div>
              </div>

              <!-- Booking Summary -->
              <div class="booking-summary" v-if="checkInDate && checkOutDate">
                <div class="summary-item">
                  <div class="summary-label">
                    <span class="nights">{{ calculateNights }} đêm</span>
                    <span class="date-range">{{ formatDateRange }}</span>
                  </div>
                  <div class="summary-price">
                    {{ formattedFinalPrice }}
                  </div>
                </div>
                <div class="summary-item discount" v-if="hasDiscount">
                  <span>Giảm giá</span>
                  <span>-{{ formatPriceVND(calculateDiscountAmount) }}</span>
                </div>
                <div class="summary-total">
                  <span>Tổng tiền</span>
                  <span>{{ formatPriceVND(calculateFinalPrice) }}</span>
                </div>
              </div>

              <!-- Thêm phần Services Selection -->
              <div class="services-section" v-if="availableServices.length">
                <h3>Dịch vụ thêm</h3>
                <div class="services-list">
                  <div v-for="service in availableServices" 
                       :key="service.service_id" 
                       class="service-item">
                    <div class="service-info">
                      <span class="service-name">{{ service.service_name }}</span>
                      <span class="service-price">{{ formatPriceVND(service.price) }}</span>
                    </div>
                    <div class="service-quantity">
                      <button @click="decreaseService(service)" 
                              :disabled="!getServiceQuantity(service.service_id)"
                              class="quantity-btn">
                        <i class="fas fa-minus"></i>
                      </button>
                      <span>{{ getServiceQuantity(service.service_id) }}</span>
                      <button @click="increaseService(service)" 
                              class="quantity-btn">
                        <i class="fas fa-plus"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Thay thế nút Book Now bằng form submit -->
              <form @submit.prevent="handleDirectBooking" class="booking-form">
                <!-- Form cho người dùng đã đăng nhập -->
                <div class="form-group" v-if="isLoggedIn">
                  <div class="profile-selection">
                    <h4>Thông tin đặt phòng</h4>
                    <div class="profile-options">
                      <label class="option-item">
                        <input 
                          type="radio" 
                          v-model="useProfileInfo" 
                          :value="true"
                          name="profile-choice"
                        >
                        <span>Sử dụng thông tin cá nhân</span>
                      </label>
                      <label class="option-item">
                        <input 
                          type="radio" 
                          v-model="useProfileInfo" 
                          :value="false"
                          name="profile-choice"
                        >
                        <span>Nhập thông tin mới</span>
                      </label>
                    </div>

                    <!-- Hiển thị thông tin profile nếu được chọn -->
                    <div v-if="useProfileInfo && userProfile" class="user-profile-info">
                      <div class="info-preview">
                        <div class="info-item">
                          <i class="fas fa-user"></i>
                          <span>{{ userProfile.full_name }}</span>
                        </div>
                        <div class="info-item">
                          <i class="fas fa-phone"></i>
                          <span>{{ userProfile.phone_number }}</span>
                        </div>
                        <div class="info-item">
                          <i class="fas fa-envelope"></i>
                          <span>{{ userProfile.email || 'Chưa có email' }}</span>
                        </div>
                      </div>
                    </div>

                    <!-- Form nhập thông tin mới -->
                    <div v-else class="new-info-form">
                      <div class="input-group">
                        <label>Họ và tên *</label>
                        <input 
                          type="text" 
                          v-model="bookingForm.fullName" 
                          placeholder="Nhập họ và tên"
                          required
                          class="form-input"
                        >
                      </div>

                      <div class="input-group">
                        <label>Số điện thoại *</label>
                        <input 
                          type="tel" 
                          v-model="bookingForm.phoneNumber"
                          placeholder="Nhập số điện thoại"
                          required
                          class="form-input"
                        >
                      </div>

                      <div class="input-group">
                        <label>Email</label>
                        <input 
                          type="email"
                          v-model="bookingForm.email"
                          placeholder="Nhập email"
                          class="form-input"
                        >
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Form cho khách chưa đăng nhập - giữ nguyên code cũ -->
                <div class="form-group" v-else>
                  <div class="input-group">
                    <label>Họ và tên *</label>
                    <input 
                      type="text" 
                      v-model="bookingForm.fullName" 
                      placeholder="Nhập họ và tên"
                      required
                      class="form-input"
                    >
                  </div>

                  <div class="input-group">
                    <label>Số điện thoại *</label>
                    <input 
                      type="tel" 
                      v-model="bookingForm.phoneNumber"
                      placeholder="Nhập số điện thoại"
                      required
                      class="form-input"
                    >
                  </div>

                  <div class="input-group">
                    <label>Email (không bắt buộc)</label>
                    <input 
                      type="email"
                      v-model="bookingForm.email"
                      placeholder="Nhập email nếu có"
                      class="form-input"
                    >
                    <span class="input-hint">Nhập email để nhận thông tin đặt phòng</span>
                  </div>
                </div>

                <button 
                  type="submit" 
                  class="book-now-btn" 
                  :disabled="!isValidBooking || isLoading"
                >
                  <div class="btn-content">
                    <span v-if="!isLoading">Đặt phòng ngay</span>
                    <div v-else class="spinner"></div>
                  </div>
                </button>
              </form>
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

  <!-- Loading state -->
  <div v-else class="loading-container">
    <div class="loading-spinner"></div>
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
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 24px;
  padding: 2rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.18);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  width: 100%;
  max-width: 450px;
  min-height: 200px; /* Chiều cao tối thiểu */
  height: auto; /* Cho phép co giãn theo nội dung */
  overflow: hidden; /* Đảm bảo border-radius hoạt động với animation */
}

.booking-widget.sticky {
  position: sticky;
  top: 2rem;
}

.price-section {
  margin-bottom: 1.5rem;
  padding: 1rem;
  background: linear-gradient(145deg, #1a4d2e08, #1a4d2e15);
  border-radius: 12px;
}

.current-price {
  display: flex;
  justify-content: center;
  align-items: center;
}

.price-tag {
  display: flex;
  align-items: baseline;
  gap: 0.25rem;
  font-family: 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif;
}

.currency {
  font-size: 1.5rem;
  font-weight: 500;
  color: #1a4d2e;
}

.amount {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1a4d2e;
  letter-spacing: -0.5px;
}

.per-night {
  font-size: 1rem;
  color: #6b7280;
  font-weight: 400;
  margin-left: 0.25rem;
}

/* Animation khi giá thay đổi */
.price-tag {
  transition: all 0.3s ease;
}

.price-tag:hover {
  transform: scale(1.02);
}

@media (max-width: 768px) {
  .amount {
    font-size: 2rem;
  }
  
  .currency {
    font-size: 1.25rem;
  }
  
  .per-night {
    font-size: 0.9rem;
  }
}

.rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.5rem;
  
  i {
    color: #fbbf24;
  }
}

.discount-badge {
  background: linear-gradient(135deg, #1a4d2e 0%, #2d8a4e 100%);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  color: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  animation: pulse 2s infinite;
}

.date-time-picker {
  background: #f8fafc;
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  gap: 1rem;
}

.picker-section {
  flex: 1;
  background: white;
  border-radius: 8px;
  padding: 1rem;
  border: 1px solid rgba(229, 231, 235, 0.8);
  transition: all 0.2s ease;
}

.picker-section:hover {
  border-color: #1a4d2e;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.picker-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.picker-header i {
  color: #1a4d2e;
  font-size: 1.2rem;
}

.header-content {
  display: flex;
  flex-direction: column;
  width: 100px;
}

.header-content label {
  font-weight: 600;
  color: #1a1a1a;
}

.sublabel {
  font-size: 0.75rem;
  color: #6b7280;
}

.picker-content {
  width: 100%;
}

.date-input {
  flex: 2;
}

.time-input {
  flex: 1;
}

.time-select {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid rgba(229, 231, 235, 0.8);
  border-radius: 6px;
  color: #1a1a1a;
  font-size: 0.9rem;
  background: #f8fafc;
  cursor: pointer;
  transition: all 0.2s ease;
}

.time-select:hover {
  border-color: #1a4d2e;
}

.picker-separator {
  display: flex;
  align-items: center;
  padding: 0 0.5rem;
}

.separator-line {
  width: 1px;
  height: 100%;
  background: rgba(229, 231, 235, 0.8);
}

@media (max-width: 768px) {
  .date-time-picker {
    flex-direction: column;
  }
  
  .picker-content {
    flex-direction: column;
  }
}

.guest-selector {
  background: #fff;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  margin: 1rem 0;
}

.guest-selector-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.guest-icon {
  width: 40px;
  height: 40px;
  background: #1a4d2e;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.guest-icon i {
  color: white;
  font-size: 1.2rem;
}

.guest-label {
  display: flex;
  flex-direction: column;
}

.label-text {
  font-weight: 600;
  color: #1a1a1a;
  font-size: 1rem;
}

.max-guests {
  color: #6b7280;
  font-size: 0.875rem;
}

.guest-counter {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #f8fafc;
  border-radius: 8px;
  padding: 0.75rem 1rem;
}

.counter-btn {
  width: 32px;
  height: 32px;
  border: none;
  background: white;
  border-radius: 6px;
  color: #1a4d2e;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  transition: all 0.2s ease;
}

.counter-btn:hover:not(:disabled) {
  background: #1a4d2e;
  color: white;
}

.counter-btn:disabled {
  background: #e5e7eb;
  color: #9ca3af;
  cursor: not-allowed;
}

.guest-number {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.guest-number .number {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1a1a1a;
}

.guest-number .text {
  font-size: 0.875rem;
  color: #6b7280;
}

.book-now-btn {
  width: 100%;
  padding: 1rem;
  background: #1a4d2e;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
}

.book-now-btn:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

.btn-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.spinner {
  width: 20px;
  height: 20px;
  border: 2px solid transparent;
  border-top-color: white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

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

.modern-datepicker {
  width: 100%;
}

:deep(.dp__input) {
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid rgba(229, 231, 235, 0.8);
  font-size: 0.95rem;
  width: 100%;
  background: white;
}

:deep(.dp__input:hover) {
  border-color: #1a4d2e;
}

:deep(.dp__calendar_header) {
  padding: 10px;
}

:deep(.dp__active_date) {
  background: #1a4d2e !important;
  color: white;
}

:deep(.dp__today) {
  border: 1px solid #1a4d2e;
}

:deep(.dp__outer_menu_wrap) {
  position: fixed !important;
  top: 50% !important;
  left: 50% !important;
  transform: translate(-50%, -50%) !important;
  z-index: 9999 !important;
}

:deep(.dp__overlay) {
  z-index: 9998 !important;
}

/* Thêm style cho date-picker container */
.picker-content {
  position: relative;
  z-index: 1;
}

/* Style cho input */
:deep(.dp__input) {
  position: relative;
  z-index: 1;
  background: white;
}

.summary-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
  border-bottom: 1px solid rgba(229, 231, 235, 0.5);
}

.summary-label {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.nights {
  font-weight: 500;
  color: #1a1a1a;
  font-size: 1.1rem;
}

.date-range {
  color: #6b7280;
  font-size: 0.9rem;
}

.summary-price {
  font-weight: 600;
  color: #1a4d2e;
  font-size: 1.15rem;
  font-feature-settings: "tnum";
  font-variant-numeric: tabular-nums;
}

/* Animation khi có nội dung mới */
.booking-summary {
  opacity: 0;
  transform: translateY(20px);
  animation: slideIn 0.3s ease forwards;
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(229, 231, 235, 0.5);
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Style cho summary items */
.summary-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  transition: all 0.3s ease;
}

.summary-item:not(:last-child) {
  border-bottom: 1px solid rgba(229, 231, 235, 0.5);
}

.summary-label {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.summary-date {
  color: #6b7280;
  font-size: 0.875rem;
}

.summary-price {
  font-weight: 600;
  color: #1a4d2e;
  font-size: 1.15rem;
}

/* Style cho total */
.summary-total {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 2px solid #1a4d2e;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 700;
  font-size: 1.25rem;
  color: #1a4d2e;
}

/* Animation cho price changes */
.price-change-enter-active,
.price-change-leave-active {
  transition: all 0.3s ease;
}

.price-change-enter-from,
.price-change-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .booking-widget {
    max-width: 100%;
    margin: 1rem;
    padding: 1.5rem;
  }
}

/* Style cho discount item */
.summary-item.discount {
  background: rgba(26, 77, 46, 0.05);
  margin: 0.5rem 0;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  color: #1a4d2e;
}

.summary-item.discount .price {
  color: #1a4d2e;
  font-weight: 600;
}

/* Thêm transition cho height change */
.booking-form {
  transition: max-height 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

/* Style cho loading state */
.loading-state {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 200px;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #1a4d2e;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.services-section {
  margin: 1.5rem 0;
  padding: 1rem;
  background: #f8fafc;
  border-radius: 12px;
}

.service-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  border-bottom: 1px solid rgba(229, 231, 235, 0.5);
}

.service-quantity {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.quantity-btn {
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  border: 1px solid #1a4d2e;
  background: white;
  color: #1a4d2e;
  cursor: pointer;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.form-input {
  padding: 0.75rem;
  border-radius: 8px;
  border: 1px solid rgba(229, 231, 235, 0.8);
  font-size: 0.95rem;
}

/* Thêm style cho loading state */
.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
}

.loading-spinner {
  width: 50px;
  height: 50px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #1a4d2e;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.price-details {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(229, 231, 235, 0.5);
}

.price-item {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  color: #6b7280;
  font-size: 0.9rem;
}

.price-total {
  display: flex;
  justify-content: space-between;
  padding-top: 0.5rem;
  margin-top: 0.5rem;
  border-top: 1px dashed rgba(229, 231, 235, 0.8);
  font-weight: 600;
  color: #1a4d2e;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.input-group label {
  font-weight: 500;
  color: #374151;
}

.input-group label::after {
  content: " *";
  color: #ef4444;
}

.input-group label:not([required])::after {
  content: "";
}

.form-input {
  padding: 0.75rem;
  border-radius: 8px;
  border: 1px solid rgba(229, 231, 235, 0.8);
  font-size: 0.95rem;
  transition: all 0.3s ease;
}

.form-input:focus {
  outline: none;
  border-color: #1a4d2e;
  box-shadow: 0 0 0 2px rgba(26, 77, 46, 0.1);
}

.input-hint {
  font-size: 0.875rem;
  color: #6b7280;
  margin-top: 0.25rem;
}

.book-now-btn {
  width: 100%;
  padding: 1rem;
  background: #1a4d2e;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.book-now-btn:hover:not(:disabled) {
  background: #15392a;
}

.book-now-btn:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

.input-with-action {
  position: relative;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.use-profile-btn {
  padding: 0.5rem 1rem;
  background: #1a4d2e;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  white-space: nowrap;
  transition: all 0.3s ease;
}

.use-profile-btn:hover {
  background: #15392a;
}

.user-booking-info {
  background: #f8fafc;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
}

/* Thêm styles mới */
.profile-selection {
  background: #f8fafc;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
}

.profile-options {
  display: flex;
  gap: 2rem;
  margin-bottom: 1.5rem;
}

.option-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}

.option-item input[type="radio"] {
  accent-color: #1a4d2e;
}

.user-profile-info {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  border: 1px solid rgba(26, 77, 46, 0.2);
}

.info-preview {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.info-item i {
  color: #1a4d2e;
  width: 20px;
}

.new-info-form {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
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
import VueDatePicker from '@vuepic/vue-datepicker';
import '@vuepic/vue-datepicker/dist/main.css';
import Swal from 'sweetalert2';

export default {
  name: 'RoomTypeDetail',
  
  components: {
    Swiper,
    SwiperSlide,
    BookingModal,
    'date-picker': VueDatePicker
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
      modules: [Navigation, Pagination, A11y, Autoplay],
      selectedServices: {},
      bookingForm: {
        fullName: '',
        phoneNumber: '',
        email: ''
      },
      availableServices: [],
      isLoading: false,
      hasUsedProfile: false,
      useProfileInfo: true,
      userProfile: null
    }
  },

  async created() {
    try {
      await this.fetchRoomTypeDetail();
      await this.fetchAvailableServices();
      if (this.isLoggedIn) {
        await this.fetchUserProfile();
      }
    } catch (error) {
      console.error('Error initializing component:', error);
      this.$toast.error('Có lỗi xảy ra khi tải dữ liệu');
    }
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
      if (this.guests < this.roomType.capacity) {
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
    },

    closeCalendar() {
      setTimeout(() => {
        const calendars = document.querySelectorAll('.dp__outer_menu_wrap');
        calendars.forEach(calendar => {
          if (calendar) {
            calendar.style.display = 'none';
          }
        });
      }, 100); // Thêm một chút delay để đảm bảo calendar đã được render
    },

    formatPriceVND(price) {
      if (!price || isNaN(price)) return '0 ₫';
      
      return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }).format(price);
    },

    async fetchAvailableServices() {
      try {
        const response = await axios.get('/api/customer/services');
        this.availableServices = response.data;
      } catch (error) {
        console.error('Error fetching services:', error);
        this.$toast.error('Không thể tải danh sách dịch vụ');
      }
    },

    getServiceQuantity(serviceId) {
      return this.selectedServices[serviceId] || 0;
    },

    increaseService(service) {
      this.selectedServices = {
        ...this.selectedServices,
        [service.service_id]: (this.selectedServices[service.service_id] || 0) + 1
      };
    },

    decreaseService(service) {
      if (this.selectedServices[service.service_id] > 0) {
        this.selectedServices = {
          ...this.selectedServices,
          [service.service_id]: this.selectedServices[service.service_id] - 1
        };
      }
    },

    async handleDirectBooking() {
      if (!this.isValidBooking) return;

      try {
        this.isLoading = true;
        
        // Kiểm tra availability trước
        const response = await axios.get(`/api/customer/room-types/${this.roomType.room_type_id}/availability`, {
          params: {
            check_in: this.checkInDate,
            check_out: this.checkOutDate
          }
        });

        if (!response.data.available) {
          await Swal.fire({
            title: 'Không có phòng trống!',
            html: `
              <div class="text-left">
                <p>Rất tiếc, tất cả các phòng loại "${this.roomType.type_name}" đã được đặt trong khoảng thời gian bạn chọn.</p>
                <p class="mt-2">Vui lòng:</p>
                <ul class="text-left">
                  <li>Chọn ngày khác</li>
                  <li>Hoặc xem các loại phòng khác</li>
                </ul>
              </div>
            `,
            icon: 'warning',
            confirmButtonText: 'Đã hiểu',
            confirmButtonColor: '#2E7D32'
          });
          return;
        }

        // Nếu có phòng trống, tiếp tục đặt phòng
        const bookingData = {
          room_type_id: this.roomType.room_type_id,
          check_in_date: this.checkInDate,
          check_out_date: this.checkOutDate,
          number_of_guests: this.guests,
          services: Object.entries(this.selectedServices)
            .filter(([_, quantity]) => quantity > 0)
            .map(([service_id, quantity]) => ({
              service_id: parseInt(service_id),
              quantity
            })),
          use_profile_info: this.isLoggedIn && this.useProfileInfo,
          guest_info: !this.useProfileInfo ? {
            full_name: this.bookingForm.fullName,
            phone_number: this.bookingForm.phoneNumber,
            email: this.bookingForm.email
          } : null
        };

        // Thêm thông tin khách không đăng nhập
        if (!this.isLoggedIn) {
          bookingData.guest_info = {
            full_name: this.bookingForm.fullName,
            phone_number: this.bookingForm.phoneNumber,
            ...(this.bookingForm.email && { email: this.bookingForm.email })
          };
        }

        const bookingResponse = await axios.post('/api/bookings', bookingData);

        if (bookingResponse.data) {
          await Swal.fire({
            title: 'Đặt phòng thành công!',
            text: 'Cảm ơn bạn đã đặt phòng. Chúng tôi sẽ xử lý yêu cầu của bạn sớm nhất.',
            icon: 'success',
            confirmButtonText: 'Xem chi tiết đặt phòng',
            confirmButtonColor: '#2E7D32'
          });
          
          this.$router.push(`/bookings/${bookingResponse.data.booking_id}`);
        }

      } catch (error) {
        console.error('Error booking room:', error);
        let errorMessage = 'Có lỗi xảy ra khi đặt phòng';
        
        if (error?.response?.data?.message) {
          errorMessage = error.response.data.message;
        } else if (error?.message) {
          errorMessage = error.message;
        }
        
        await Swal.fire({
          title: 'Lỗi!',
          text: errorMessage,
          icon: 'error',
          confirmButtonText: 'Đóng',
          confirmButtonColor: '#D32F2F'
        });
      } finally {
        this.isLoading = false;
      }
    },

    async useUserInfo() {
      try {
        const response = await axios.get('/api/customer/user-booking-info');
        const userInfo = response.data;
        
        this.bookingForm = {
          fullName: userInfo.full_name,
          phoneNumber: userInfo.phone_number,
          email: userInfo.email || ''
        };
        
        this.hasUsedProfile = true;
        this.$toast.success('Đã điền thông tin từ hồ sơ');
      } catch (error) {
        console.error('Error fetching user info:', error);
        this.$toast.error('Không thể lấy thông tin cá nhân');
      }
    },

    formatPriceDisplay(price) {
      return new Intl.NumberFormat('vi-VN', {
        maximumFractionDigits: 0,
        minimumFractionDigits: 0
      }).format(price);
    },

    async fetchUserProfile() {
      try {
        const response = await axios.get('/api/customer/bookings/user-info');
        this.userProfile = response.data;
        if (this.useProfileInfo) {
          this.bookingForm = {
            fullName: this.userProfile.full_name,
            phoneNumber: this.userProfile.phone_number,
            email: this.userProfile.email || ''
          };
        }
      } catch (error) {
        console.error('Error fetching user profile:', error);
        this.$toast.error('Không thể tải thông tin cá nhân');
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
    },

    formatDateRange() {
      if (!this.checkInDate || !this.checkOutDate) return '';
      
      const formatDate = (date) => {
        return new Date(date).toLocaleDateString('vi-VN', {
          day: '2-digit',
          month: '2-digit'
        });
      };
      
      return `${formatDate(this.checkInDate)} - ${formatDate(this.checkOutDate)}`;
    },

    isValidBooking() {
      return this.checkInDate && 
             this.checkOutDate && 
             this.guests > 0 &&
             (this.isLoggedIn || (
               this.bookingForm.fullName &&
               this.bookingForm.phoneNumber
             ));
    },

    calculateNights() {
      if (!this.checkInDate || !this.checkOutDate) return 0;
      
      const checkIn = new Date(this.checkInDate);
      const checkOut = new Date(this.checkOutDate);
      const diffTime = Math.abs(checkOut - checkIn);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      return diffDays;
    },

    calculateTotalPrice() {
      if (!this.roomType || !this.calculateNights) return 0;
      
      const basePrice = parseFloat(this.roomType.base_price) || 0;
      const nights = this.calculateNights;
      
      return basePrice * nights;
    },

    totalServicesPrice() {
      if (!this.availableServices || !this.selectedServices) return 0;
      
      return Object.entries(this.selectedServices).reduce((total, [serviceId, quantity]) => {
        const service = this.availableServices.find(s => s.service_id === parseInt(serviceId));
        return total + (service ? parseFloat(service.price) * quantity : 0);
      }, 0);
    },

    calculateFinalPrice() {
      const roomPrice = this.calculateTotalPrice || 0;
      const servicesPrice = this.totalServicesPrice || 0;
      return roomPrice + servicesPrice;
    },

    formattedFinalPrice() {
      return this.formatPriceVND(this.calculateFinalPrice);
    },

    isDataLoaded() {
      return !!this.roomType;
    }
  }
}
</script>
