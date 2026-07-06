<template>
  <div
    v-if="isDataLoaded"
    class="room-type-detail"
  >
    <!-- Hero Section với Gallery -->
    <div
      class="hero-gallery"
      v-if="roomType"
    >
      <swiper
        :modules="modules"
        :slides-per-view="1"
        :space-between="30"
        :navigation="true"
        :pagination="{ clickable: true }"
        :autoplay="{ delay: 3000, disableOnInteraction: false }"
        class="mySwiper"
      >
        <swiper-slide
          v-for="(image, index) in roomType.images"
          :key="index"
        >
          <div
            class="gallery-image"
            :style="`background-image: url(${image})`"
          >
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
          <section
            class="overview-section"
            v-scroll-reveal
          >
            <div class="section-header">
              <h2>
                <span class="header-icon"><i class="fas fa-hotel"></i></span>
                Tổng quan
              </h2>
              <div class="header-line"></div>
            </div>
            <p
              class="description"
              v-scroll-reveal="{ delay: 200 }"
            >
              Phòng tiêu chuẩn với đầy đủ tiện nghi cơ bản
            </p>
            <div class="highlights"></div>
          </section>

          <!-- Amenities Section -->
          <section
            class="amenities-section"
            v-scroll-reveal="{ delay: 300 }"
          >
            <div class="section-header">
              <h2>
                <span class="header-icon"><i class="fas fa-concierge-bell"></i></span>
                Tiện nghi phòng
              </h2>
              <div class="header-line"></div>
            </div>
            <div class="amenities-grid">
              <div
                class="amenity-category"
                v-scroll-reveal="{ delay: 400 }"
              >
                <div class="category-header">
                  <i class="fas fa-star"></i>
                  <h3>Tiện nghi cơ bản</h3>
                </div>
                <ul>
                  <li v-scroll-reveal="{ delay: 100 }"><i class="fas fa-wifi"></i> Wifi</li>
                  <li v-scroll-reveal="{ delay: 200 }"><i class="fas fa-tv"></i> TV</li>
                  <li v-scroll-reveal="{ delay: 300 }">
                    <i class="fas fa-snowflake"></i> Air Conditioning
                  </li>
                  <li v-scroll-reveal="{ delay: 400 }">
                    <i class="fas fa-bath"></i> Basic Toiletries
                  </li>
                  <li v-scroll-reveal="{ delay: 500 }"><i class="fas fa-desk"></i> Work Desk</li>
                  <li v-scroll-reveal="{ delay: 600 }"><i class="fas fa-cube"></i> Mini Fridge</li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Room Policy -->
          <section
            class="policy-section"
            v-scroll-reveal="{ delay: 500 }"
          >
            <div class="section-header">
              <h2>
                <span class="header-icon"><i class="fas fa-clipboard-list"></i></span>
                Chính sách phòng
              </h2>
              <div class="header-line"></div>
            </div>
            <div class="policy-grid">
              <div
                class="policy-card"
                v-scroll-reveal="{ delay: 600 }"
              >
                <div class="policy-icon">
                  <i class="fas fa-clock"></i>
                </div>
                <div class="policy-content">
                  <h4>Nhận phòng & Trả phòng</h4>
                  <div class="time-info">
                    <p><span>Check-in:</span> 14:00</p>
                    <p><span>Check-out:</span> 12:00</p>
                  </div>
                </div>
              </div>

              <div
                class="policy-card"
                v-scroll-reveal="{ delay: 700 }"
              >
                <div class="policy-icon">
                  <i class="fas fa-smoking-ban"></i>
                </div>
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
          <div
            class="booking-widget"
            :class="{ sticky: isSticky }"
          >
            <!-- Price Section với Animation -->
            <div class="price-section">
              <div class="current-price">
                <div class="price-tag">
                  <span class="currency">₫</span>
                  <span class="amount">{{ formatPriceDisplay(roomType.base_price) }}</span>
                  <span class="per-night">/đêm</span>
                </div>
              </div>
              <div
                class="discount-badge"
                v-if="hasDiscount"
              >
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
                      @update:model-value="
                        (val) => {
                          checkInDate = val;
                          closeCalendar();
                        }
                      "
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
                      @update:model-value="
                        (val) => {
                          checkOutDate = val;
                          closeCalendar();
                        }
                      "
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
              <div
                class="booking-summary"
                v-if="checkInDate && checkOutDate"
              >
                <div class="summary-item">
                  <div class="summary-label">
                    <span class="nights">{{ calculateNights }} đêm</span>
                    <span class="date-range">{{ formatDateRange }}</span>
                  </div>
                  <div class="summary-price">
                    {{ formattedFinalPrice }}
                  </div>
                </div>
                <div
                  class="summary-item discount"
                  v-if="hasDiscount"
                >
                  <span>Giảm giá</span>
                  <span>-{{ formatPriceVND(calculateDiscountAmount) }}</span>
                </div>
                <div class="summary-total">
                  <span>Tổng tiền</span>
                  <span>{{ formatPriceVND(calculateFinalPrice) }}</span>
                </div>
              </div>

              <!-- Thêm nút để mở modal dịch vụ -->
              <div class="services-button-container">
                <button
                  class="add-services-btn"
                  @click="showServicesModal = true"
                >
                  <i class="fas fa-concierge-bell"></i>
                  Thêm dịch vụ
                  <span
                    v-if="selectedServicesCount"
                    class="services-badge"
                  >
                    {{ selectedServicesCount }}
                  </span>
                </button>
              </div>

              <!-- Hiển thị tổng quan dịch vụ đã chọn nếu có -->
              <div
                v-if="selectedServicesCount"
                class="selected-services-summary"
              >
                <h4>Dịch vụ đã chọn</h4>
                <div class="selected-services-list">
                  <div
                    v-for="(quantity, serviceId) in selectedServices"
                    :key="serviceId"
                    class="selected-service-item"
                    v-if="quantity > 0"
                  >
                    <span>{{ getServiceName(serviceId) }} x {{ quantity }}</span>
                    <span>{{ formatPriceVND(getServiceTotal(serviceId)) }}</span>
                  </div>
                </div>
              </div>

              <!-- Modal chọn dịch vụ -->
              <div
                v-if="showServicesModal"
                class="services-modal"
              >
                <div
                  class="modal-overlay"
                  @click="showServicesModal = false"
                ></div>
                <div class="modal-content">
                  <div class="modal-header">
                    <h3>Chọn dịch vụ</h3>
                    <button
                      class="close-btn"
                      @click="showServicesModal = false"
                    >
                      <i class="fas fa-times"></i>
                    </button>
                  </div>

                  <div class="modal-body">
                    <div class="services-grid">
                      <div
                        v-for="service in availableServices"
                        :key="service.service_id"
                        class="service-card"
                        :class="{ selected: selectedServices.includes(service.service_id) }"
                        @click="toggleService(service)"
                      >
                        <div class="service-info">
                          <h4>{{ service.service_name }}</h4>
                          <p class="service-description">{{ service.description }}</p>
                          <p class="service-price">{{ formatPriceVND(service.price) }}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="modal-footer">
                    <div class="services-total">
                      <span>Tổng cộng:</span>
                      <span>{{ formatPriceVND(totalServicesPrice) }}</span>
                    </div>
                    <button
                      class="confirm-services-btn"
                      @click="confirmServices"
                    >
                      Xác nhận
                    </button>
                  </div>
                </div>
              </div>

              <!-- Thay thế nút Book Now b���ng form submit -->
              <form
                @submit.prevent="handleBookingClick"
                class="booking-form"
              >
                <!-- Form cho người dùng đã đăng nhập -->
                <div
                  class="form-group"
                  v-if="isLoggedIn"
                >
                  <div
                    v-if="isLoggedIn"
                    class="profile-selection"
                  >
                    <div class="profile-options">
                      <label class="option-item">
                        <input
                          type="radio"
                          v-model="useProfileInfo"
                          :value="true"
                          name="profile-choice"
                        />
                        <span>Sử dụng thông tin từ tài khoản</span>
                      </label>
                      <label class="option-item">
                        <input
                          type="radio"
                          v-model="useProfileInfo"
                          :value="false"
                          name="profile-choice"
                        />
                        <span>Nhập thông tin mới</span>
                      </label>
                    </div>
                  </div>

                  <!-- Hiển thị thông tin profile nếu chọn sử dụng -->
                  <div
                    v-if="useProfileInfo && userProfile"
                    class="user-profile-info"
                  >
                    <div class="info-preview">
                      <div class="info-item">
                        <i class="fas fa-user"></i>
                        <span>{{ userProfile.full_name }}</span>
                      </div>
                      <div class="info-item">
                        <i class="fas fa-phone"></i>
                        <span>{{ userProfile.phone_number }}</span>
                      </div>
                      <div
                        class="info-item"
                        v-if="userProfile.email"
                      >
                        <i class="fas fa-envelope"></i>
                        <span>{{ userProfile.email }}</span>
                      </div>
                    </div>
                  </div>

                  <!-- Form nhập thông tin -->
                  <div v-if="!isLoggedIn || !useProfileInfo">
                    <div class="input-group">
                      <label>Họ và tên *</label>
                      <input
                        type="text"
                        v-model="bookingForm.fullName"
                        placeholder="Nhập họ và tên"
                        :required="!useProfileInfo"
                        class="form-input"
                      />
                    </div>

                    <div class="input-group">
                      <label>Số điện thoại *</label>
                      <input
                        type="tel"
                        v-model="bookingForm.phoneNumber"
                        placeholder="Nhập số điện thoại"
                        :required="!useProfileInfo"
                        class="form-input"
                      />
                    </div>

                    <div class="input-group">
                      <label>Email</label>
                      <input
                        type="email"
                        v-model="bookingForm.email"
                        placeholder="Nhập email nếu có"
                        class="form-input"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  class="booking-button"
                  :class="{ disabled: !isValidBooking }"
                  :disabled="!isValidBooking || isLoading"
                >
                  <span v-if="!isLoading">Đặt phòng ngay</span>
                  <span v-else> <i class="fas fa-spinner fa-spin"></i> Đang xử lý... </span>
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
  <div
    v-else
    class="loading-container"
  >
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
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.5));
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
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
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
  background: rgba(255, 255, 255, 0.1);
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
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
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
  background: linear-gradient(145deg, #1e379908, #1e379915);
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
  font-family:
    'SF Pro Display',
    -apple-system,
    BlinkMacSystemFont,
    sans-serif;
}

.currency {
  font-size: 1.5rem;
  font-weight: 500;
  color: #1e3799;
}

.amount {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1e3799;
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
  background: linear-gradient(135deg, #1e3799 0%, #2d8a4e 100%);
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
  border-color: #1e3799;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.picker-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.picker-header i {
  color: #1e3799;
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
  border-color: #1e3799;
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
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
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
  background: #1e3799;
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
  color: #1e3799;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  transition: all 0.2s ease;
}

.counter-btn:hover:not(:disabled) {
  background: #1e3799;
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

.booking-button {
  width: 100%;
  padding: 1rem;
  background: #1e3799;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.booking-button:hover {
  background: #152c70;
}

.booking-button.disabled {
  opacity: 0.7;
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
  background: linear-gradient(90deg, #1e3799 0%, #2d6a4f 100%);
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
  background: #1e3799;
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
  color: #1e3799;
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
  border-color: #1e3799;
}

:deep(.dp__calendar_header) {
  padding: 10px;
}

:deep(.dp__active_date) {
  background: #1e3799 !important;
  color: white;
}

:deep(.dp__today) {
  border: 1px solid #1e3799;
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
  color: #1e3799;
  font-size: 1.15rem;
  font-feature-settings: 'tnum';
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
  color: #1e3799;
  font-size: 1.15rem;
}

/* Style cho total */
.summary-total {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 2px solid #1e3799;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 700;
  font-size: 1.25rem;
  color: #1e3799;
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
  color: #1e3799;
}

.summary-item.discount .price {
  color: #1e3799;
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
  border-top: 3px solid #1e3799;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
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
  border: 1px solid #1e3799;
  background: white;
  color: #1e3799;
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
  border-top: 3px solid #1e3799;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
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
  color: #1e3799;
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
  content: ' *';
  color: #ef4444;
}

.input-group label:not([required])::after {
  content: '';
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
  border-color: #1e3799;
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
  background: #1e3799;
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
  background: #1e3799;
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
  border: 1px solid rgba(0, 0, 0, 0.1);
}

.profile-options {
  display: flex;
  gap: 2rem;
  margin-bottom: 1rem;
}

.option-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}

.option-item input[type='radio'] {
  accent-color: #1e3799;
}

.option-item span {
  color: #374151;
  font-size: 0.95rem;
}

.user-profile-info {
  background: white;
  border-radius: 8px;
  padding: 1rem;
  margin-top: 1rem;
}

.info-preview {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.info-item i {
  color: #1e3799;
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

.left-column {
  padding: 2rem;
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
}

.section-header {
  position: relative;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
}

.section-header h2 {
  font-size: 2rem;
  color: #1e3799 !important;
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 0;
}

.header-icon {
  background: linear-gradient(135deg, #1e3799, #2e7d32);
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
  transform: rotate(-10deg);
  transition: transform 0.3s ease;
}

.section-header:hover .header-icon {
  transform: rotate(0deg);
}

.header-line {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 60px;
  height: 4px;
  background: linear-gradient(90deg, #1e3799, #2e7d32);
  border-radius: 2px;
}

.description {
  color: #64748b;
  line-height: 1.6;
  margin: 1rem 0;
}

/* Amenities Section */
.amenities-grid {
  margin-top: 2rem;
}

.category-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.category-header i {
  color: #1e3799;
  font-size: 1.5rem;
}

.category-header h3 {
  margin: 0;
  color: #1e3799;
}

.amenity-category ul {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  list-style: none;
  padding: 0;
}

.amenity-category li {
  position: relative;
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  overflow: hidden;
}

.amenity-category li:hover {
  transform: translateX(5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.amenity-category li i {
  color: #1e3799;
  font-size: 1.2rem;
  width: 24px;
}

/* Policy Section */
.policy-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.policy-card {
  background: white;
  border-radius: 16px;
  padding: 2rem;
  display: flex;
  align-items: flex-start;
  gap: 1.5rem;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.policy-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.policy-icon {
  background: linear-gradient(135deg, #1e3799, #2e7d32);
  width: 50px;
  height: 50px;
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
  transition: transform 0.3s ease;
}

.policy-card:hover .policy-icon {
  transform: rotate(360deg);
}

.policy-content h4 {
  margin: 0 0 0.5rem 0;
  color: #1e3799;
}

.policy-content p {
  margin: 0;
  color: #64748b;
}

.time-info {
  margin-top: 1rem;
}

.time-info p {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0.5rem 0;
}

.time-info span {
  font-weight: 500;
  color: #1e3799;
}

/* Animation */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

[v-scroll-reveal] {
  opacity: 0;
  animation: fadeInUp 0.6s ease forwards;
}

/* Responsive */
@media (max-width: 768px) {
  .left-column {
    padding: 1rem;
  }

  .section-header h2 {
    font-size: 1.5rem;
  }

  .policy-grid {
    grid-template-columns: 1fr;
  }

  .amenity-category ul {
    grid-template-columns: 1fr;
  }
}

/* Responsive Styles */
@media (max-width: 1024px) {
  .left-column {
    padding: 1.5rem;
  }

  .section-header h2 {
    font-size: 1.8rem;
  }

  .policy-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
}

@media (max-width: 768px) {
  .left-column {
    padding: 1rem;
    margin: 0;
    border-radius: 0;
    box-shadow: none;
  }

  .section-header {
    margin-bottom: 1.5rem;
  }

  .section-header h2 {
    font-size: 1.5rem;
  }

  .header-icon {
    width: 35px;
    height: 35px;
    font-size: 1rem;
  }

  /* Overview Section */
  .description {
    font-size: 0.95rem;
    line-height: 1.5;
  }

  /* Amenities Section */
  .amenities-grid {
    gap: 1rem;
  }

  .amenity-category {
    padding: 1rem;
  }

  .category-header {
    margin-bottom: 1rem;
  }

  .category-header h3 {
    font-size: 1.2rem;
  }

  .amenity-category ul {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.8rem;
  }

  .amenity-category li {
    padding: 0.8rem;
    font-size: 0.9rem;
  }

  .amenity-category li i {
    font-size: 1rem;
    width: 20px;
  }

  /* Policy Section */
  .policy-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .policy-card {
    padding: 1rem;
    gap: 1rem;
  }

  .policy-icon {
    width: 40px;
    height: 40px;
    font-size: 1.2rem;
  }

  .policy-content h4 {
    font-size: 1.1rem;
  }

  .policy-content p,
  .time-info p {
    font-size: 0.9rem;
  }
}

@media (max-width: 480px) {
  .left-column {
    padding: 1rem 0.5rem;
  }

  .section-header h2 {
    font-size: 1.3rem;
  }

  .amenity-category ul {
    grid-template-columns: 1fr;
  }

  .amenity-category li {
    padding: 0.7rem;
    margin-bottom: 0.5rem;
  }

  /* Tối ưu cho màn hình nhỏ */
  .policy-card {
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 1.5rem 1rem;
  }

  .policy-icon {
    margin-bottom: 0.5rem;
  }

  .time-info {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
  }

  /* Animation ti ưu cho mobile */
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  [v-scroll-reveal] {
    animation-duration: 0.4s;
  }
}

/* Thêm styles cho dark mode */
@media (prefers-color-scheme: dark) {
  .left-column {
    background: #1a1a1a;
    color: #fff;
  }

  .section-header h2 {
    color: #fff;
  }

  .description {
    color: #e0e0e0;
  }

  .amenity-category {
    background: #2a2a2a;
  }

  .amenity-category li {
    background: #333;
    color: #fff;
  }

  .policy-card {
    background: #2a2a2a;
  }

  .policy-content h4 {
    color: #fff;
  }

  .policy-content p,
  .time-info p {
    color: #e0e0e0;
  }
}

/* Thêm styles cho better touch interactions */
@media (hover: none) {
  .amenity-category li:hover,
  .policy-card:hover {
    transform: none;
  }

  .policy-card:active {
    transform: scale(0.98);
  }

  .amenity-category li:active {
    background: rgba(30, 55, 153, 0.1);
  }
}

/* Thêm styles cho landscape mode */
@media (max-width: 900px) and (orientation: landscape) {
  .left-column {
    max-height: 85vh;
    overflow-y: auto;
    padding: 1rem;
  }

  .policy-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Thêm styles mới cho phần dịch vụ */
.services-button-container {
  margin: 1rem 0;
}

.add-services-btn {
  width: 100%;
  padding: 1rem;
  background: #fff;
  border: 2px dashed #1e3799;
  border-radius: 8px;
  color: #1e3799;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
}

.add-services-btn:hover {
  background: #f0f7ff;
}

.services-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background: #1e3799;
  color: white;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
}

.services-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
}

.modal-content {
  position: relative;
  width: 90%;
  max-width: 600px;
  max-height: 80vh;
  background: white;
  border-radius: 16px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  animation: modalSlideIn 0.3s ease;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e5e7eb;
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: #6b7280;
  cursor: pointer;
  padding: 0.5rem;
}

.modal-body {
  overflow-y: auto;
  padding: 1rem 0;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}

.service-card {
  background: #f8fafc;
  border-radius: 12px;
  padding: 1.25rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 2px solid transparent;
}

.service-card:hover {
  background: #f1f5f9;
}

.service-card.selected {
  border-color: #1e3799;
  background: #f0f7ff;
}

.service-info {
  flex: 1;
}

.service-info h4 {
  margin: 0 0 0.5rem 0;
  color: #1e3799;
  font-size: 1.1rem;
}

.service-description {
  color: #64748b;
  font-size: 0.9rem;
  margin: 0.25rem 0;
}

.service-price {
  color: #1e3799;
  font-weight: 600;
  margin: 0.5rem 0 0 0;
}

/* Thêm icon check khi được chọn */
.service-card.selected::after {
  content: '\f00c';
  font-family: 'Font Awesome 5 Free';
  font-weight: 900;
  color: #1e3799;
  margin-left: 1rem;
}

.service-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
  justify-content: center;
}

.quantity-btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid #1e3799;
  background: white;
  color: #1e3799;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.quantity-btn:hover:not(:disabled) {
  background: #1e3799;
  color: white;
}

.quantity-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.modal-footer {
  border-top: 1px solid #e5e7eb;
  padding-top: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.services-total {
  font-weight: 600;
  color: #1e3799;
}

.confirm-services-btn {
  padding: 0.75rem 1.5rem;
  background: #1e3799;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.confirm-services-btn:hover {
  background: #152c70;
}

.selected-services-summary {
  margin: 1rem 0;
  padding: 1rem;
  background: #f8fafc;
  border-radius: 8px;
}

.selected-services-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.selected-service-item {
  display: flex;
  justify-content: space-between;
  color: #1e3799;
  font-size: 0.9rem;
}

@keyframes modalSlideIn {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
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
import BookingModal from '@/components/booking/BookingModal.vue';
import VueDatePicker from '@vuepic/vue-datepicker';
import '@vuepic/vue-datepicker/dist/main.css';
import Swal from 'sweetalert2';
import ScrollReveal from 'scrollreveal';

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
      selectedServices: [],
      bookingForm: {
        fullName: '',
        phoneNumber: '',
        email: ''
      },
      availableServices: [],
      isLoading: false,
      hasUsedProfile: false,
      useProfileInfo: true,
      userProfile: null,
      showServicesModal: false
    };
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
        const response = await axios.get(`/api/customer/room-types/${this.$route.params.type_id}`);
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
      if (!(await this.checkAvailability())) {
        this.$toast.error('Phòng đ hết trong thi gian bạn chọn');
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
        Bếp: 'fas fa-utensils',
        View: 'fas fa-mountain'
      };
      return icons[category] || 'fas fa-check';
    },

    getAmenityIcon(amenityName) {
      const icons = {
        Wifi: 'fas fa-wifi',
        TV: 'fas fa-tv',
        'Điều hòa': 'fas fa-snowflake',
        'Két an toàn': 'fas fa-lock',
        Minibar: 'fas fa-glass-martini',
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
        const response = await axios.get(
          `/api/customer/room-types/${this.roomType.room_type_id}/availability`,
          {
            params: {
              check_in: this.checkInDate,
              check_out: this.checkOutDate
            }
          }
        );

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
        calendars.forEach((calendar) => {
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
      const currentQuantity = this.selectedServices[service.service_id] || 0;
      this.$set(this.selectedServices, service.service_id, currentQuantity + 1);
    },

    decreaseService(service) {
      const currentQuantity = this.selectedServices[service.service_id] || 0;
      if (currentQuantity > 0) {
        this.$set(this.selectedServices, service.service_id, currentQuantity - 1);
      }
    },

    async handleDirectBooking() {
      if (!this.isValidBooking || this.isLoading) return;

      try {
        this.isLoading = true;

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
          // Chỉ gửi use_profile_info khi người dùng chọn sử dụng thông tin từ tài khoản
          use_profile_info: this.isLoggedIn && this.useProfileInfo,
          // Luôn gửi guest_info khi không sử dụng thông tin từ tài khoản
          guest_info: !this.useProfileInfo
            ? {
                full_name: this.bookingForm.fullName,
                phone_number: this.bookingForm.phoneNumber,
                email: this.bookingForm.email || null
              }
            : null
        };

        const token = localStorage.getItem('token');
        const response = await axios.post('/api/customer/bookings', bookingData, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (response.data) {
          await Swal.fire({
            title: 'Đặt phòng thành công!',
            text: 'Cảm ơn bạn đã đặt phòng. Chúng tôi sẽ xử lý yêu cầu của bạn sớm nhất.',
            icon: 'success',
            confirmButtonText: 'Xem chi tiết đặt phòng',
            confirmButtonColor: '#2E7D32'
          });

          this.$router.push(`/bookings/${response.data.booking_id}`);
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
        const token = localStorage.getItem('token');
        const response = await axios.get('/api/customer/user/profile', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (response.data) {
          this.userProfile = response.data;
          if (this.useProfileInfo) {
            this.bookingForm = {
              fullName: this.userProfile.full_name,
              phoneNumber: this.userProfile.phone_number,
              email: this.userProfile.email || ''
            };
          }
        }
      } catch (error) {
        console.error('Lỗi khi lấy thông tin người dùng:', error);
        this.$toast?.error('Không thể lấy thông tin người dùng');
        this.useProfileInfo = false;
      }
    },

    getServiceName(serviceId) {
      const service = this.availableServices.find((s) => s.service_id === parseInt(serviceId));
      return service ? service.service_name : '';
    },

    getServiceTotal(serviceId) {
      const service = this.availableServices.find((s) => s.service_id === parseInt(serviceId));
      const quantity = this.selectedServices[serviceId] || 0;
      return service ? service.price * quantity : 0;
    },

    confirmServices() {
      this.showServicesModal = false;
      // Có thể thêm logic xử lý khác ở đây
    },

    toggleService(service) {
      const index = this.selectedServices.indexOf(service.service_id);
      if (index === -1) {
        // Nếu chưa chọn thì thêm vào
        this.selectedServices.push(service.service_id);
      } else {
        // Nếu đã chọn thì bỏ đi
        this.selectedServices.splice(index, 1);
      }
    },

    totalServicesPrice() {
      return this.selectedServices.reduce((total, serviceId) => {
        const service = this.availableServices.find((s) => s.service_id === serviceId);
        return total + (service ? parseFloat(service.price) : 0);
      }, 0);
    },

    async handleBookingClick(event) {
      event.preventDefault(); // Ngăn form submit mặc định

      // Kiểm tra nếu đang xử lý thì không cho submit nữa
      if (this.isLoading) return;

      // Kiểm tra đăng nhập
      const token = localStorage.getItem('token');
      if (!token) {
        localStorage.setItem('redirectAfterLogin', window.location.pathname);

        const result = await Swal.fire({
          title: 'Yêu cầu đăng nhập',
          text: 'Vui lòng đăng nhập để tiếp tục đặt phòng',
          icon: 'info',
          confirmButtonText: 'Đăng nhập ngay',
          confirmButtonColor: '#1e3799',
          showCancelButton: true,
          cancelButtonText: 'Để sau'
        });

        if (result.isConfirmed) {
          this.$router.push('/login');
        }
        return;
      }

      // Nếu đã đăng nhập thì tiếp tục xử lý đặt phòng
      await this.handleDirectBooking();
    }
  },

  computed: {
    hasAvailableRooms() {
      return this.roomType && this.roomType.availableRoomsCount > 0;
    },

    hasDiscount() {
      return (
        this.roomType &&
        this.roomType.original_price &&
        this.roomType.original_price > this.roomType.base_price
      );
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
      // Kiểm tra điều kiện hợp lệ dựa trên việc sử dụng thông tin profile hay không
      if (this.isLoggedIn && this.useProfileInfo) {
        return this.checkInDate && this.checkOutDate && this.guests > 0;
      } else {
        return (
          this.checkInDate &&
          this.checkOutDate &&
          this.guests > 0 &&
          this.bookingForm.fullName &&
          this.bookingForm.phoneNumber
        );
      }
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
    },

    selectedServicesCount() {
      return this.selectedServices.length;
    },

    // Tính tổng tiền phòng
    totalRoomPrice() {
      if (!this.roomType || !this.checkInDate || !this.checkOutDate) return 0;

      const numberOfNights = Math.ceil(
        (new Date(this.checkOutDate) - new Date(this.checkInDate)) / (1000 * 60 * 60 * 24)
      );
      return this.roomType.base_price * numberOfNights;
    },

    // Tính tổng tiền dịch vụ
    totalServicesPrice() {
      return this.selectedServices.reduce((total, serviceId) => {
        const service = this.availableServices.find((s) => s.service_id === serviceId);
        return total + (service ? parseFloat(service.price) : 0);
      }, 0);
    },

    // Tính tổng tiền cuối cùng
    finalTotalPrice() {
      return this.totalRoomPrice + this.totalServicesPrice;
    },

    numberOfNights() {
      if (!this.checkInDate || !this.checkOutDate) return 0;
      return Math.ceil(
        (new Date(this.checkOutDate) - new Date(this.checkInDate)) / (1000 * 60 * 60 * 24)
      );
    },

    isLoggedIn() {
      return !!localStorage.getItem('token');
    },

    // Thêm vào phần computed
    isValidForm() {
      if (this.isLoggedIn) return true;
      return (
        this.bookingForm.fullName &&
        this.bookingForm.phoneNumber &&
        this.bookingForm.phoneNumber.length >= 10
      );
    }
  },

  directives: {
    'scroll-reveal': {
      mounted(el, binding) {
        ScrollReveal().reveal(el, {
          delay: binding.value?.delay || 200,
          distance: '20px',
          duration: 600,
          easing: 'cubic-bezier(0.5, 0, 0, 1)',
          origin: 'bottom'
        });
      }
    }
  },

  watch: {
    useProfileInfo(newValue) {
      if (newValue && this.userProfile) {
        // Nếu chọn dùng thông tin profile, điền thông tin từ profile
        this.bookingForm = {
          fullName: this.userProfile.full_name,
          phoneNumber: this.userProfile.phone_number,
          email: this.userProfile.email || ''
        };
      } else {
        // Nếu chọn nhập mới, xóa form
        this.bookingForm = {
          fullName: '',
          phoneNumber: '',
          email: ''
        };
      }
    }
  }
};
</script>
