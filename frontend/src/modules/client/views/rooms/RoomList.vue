<template>
  <div class="room-listing">
    <!-- Banner Section - Đặt ngay sau header và trước search-filter-section -->
    <section class="room-banner">
      <div class="banner-bg">
        <img src="/images/rooms/Image-63.jpg" alt="Room Banner" />
        <div class="overlay"></div>
      </div>
      <div class="container">
        <div class="banner-content">
          <span class="sub-heading">KHÁM PHÁ</span>
          <h1>Phòng & Dịch Vụ</h1>
          <p>Trải nghiệm không gian sống đẳng cấp với tầm nhìn tuyệt đẹp</p>
        </div>
      </div>
    </section>

    <!-- Thêm phần Search Results Summary -->
    <div class="search-results-summary" v-if="searchParams">
      <div class="container">
        <div class="results-content">
          <div class="search-info">
            <h2>Kết quả tìm kiếm</h2>
            <div class="search-details">
              <span class="detail-item">
                <i class="far fa-calendar-alt"></i>
                Check-in: {{ formatDate(searchParams.check_in) }}
              </span>
              <span class="detail-item">
                <i class="far fa-calendar-alt"></i>
                Check-out: {{ formatDate(searchParams.check_out) }}
              </span>
              <span class="detail-item">
                <i class="fas fa-user-friends"></i>
                {{ searchParams.guests }} người
              </span>
            </div>
          </div>
          <div class="results-stats">
            <span class="available-count">{{ availableRoomsCount }} phòng phù hợp</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Search & Filter Section -->
    <div class="filter-section" ref="filterSection" :class="{ sticky: isFilterSticky }">
      <div class="container">
        <div class="filters">
          <div class="filter-group">
            <label>Giá</label>
            <select class="filter-select" v-model="filters.price">
              <option value="">Tất cả giá</option>
              <option value="low">Dưới 2.000.000₫</option>
              <option value="mid">2.000.000₫ - 4.000.000₫</option>
              <option value="high">Trên 4.000.000₫</option>
            </select>
          </div>

          <div class="filter-group">
            <label>Số người</label>
            <select class="filter-select" v-model="filters.capacity">
              <option value="">Tất cả</option>
              <option value="1-2">1-2 người</option>
              <option value="3-4">3-4 người</option>
              <option value="5+">5+ người</option>
            </select>
          </div>

          <div class="filter-group">
            <label>View</label>
            <select class="filter-select" v-model="filters.view">
              <option value="">Tất cả view</option>
              <option value="city">View thành phố</option>
              <option value="sea">View biển</option>
              <option value="pool">View hồ bơi</option>
            </select>
          </div>

          <div class="filter-group">
            <label>Tiện nghi</label>
            <select class="filter-select" v-model="filters.amenity">
              <option value="">Tất cả tiện nghi</option>
              <option value="bath">Bồn tắm</option>
              <option value="balcony">Ban công</option>
              <option value="gym">Phòng tập</option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <!-- Room Categories -->
    <div class="container">
      <!-- Thêm thông báo khi không có kết quả -->
      <div v-if="filteredRoomTypes.length === 0" class="no-results">
        <div class="no-results-content">
          <i class="fas fa-search"></i>
          <h3>Không tìm thấy kết quả phù hợp</h3>
          <p>Vui lòng thử lại với các tiêu chí tìm kiếm khác</p>
          <button class="btn-reset" @click="resetFilters">
            <i class="fas fa-redo"></i>
            Đặt lại bộ lọc
          </button>
        </div>
      </div>

      <!-- Standard Room -->
      <section v-else class="room-category" v-for="roomType in filteredRoomTypes" :key="roomType.room_type_id">
        <h4 class="category-title">
          {{ roomType.type_name }}
        </h4>

        <div class="room-grid">
          <!-- Card chính bên trái -->
          <div class="room-card main-card" :class="{ 'no-rooms': !roomType.hasAvailableRooms }">
            <!-- Phần hình ảnh -->
            <div class="room-image-wrapper">
              <img :src="roomType.images[0] || '/images/room/default.jpg'" :alt="roomType.type_name" />
              <div class="image-overlay">
                <div class="overlay-content">
                  <h3 class="room-name">{{ roomType.type_name }}</h3>
                  <div class="room-status-badge" :class="{ 'sold-out': !roomType.hasAvailableRooms }">
                    {{ roomType.hasAvailableRooms ? 'Còn phòng' : 'Hết phòng' }}
                  </div>
                </div>
              </div>
            </div>

            <!-- Thông tin phòng -->
            <div class="room-info-wrapper">
              <div class="room-specs">
                <div class="spec-item" title="Số người">
                  <i class="fas fa-user-friends"></i>
                  <span>{{ roomType.capacity }} khách</span>
                </div>
                <div class="spec-item" title="Diện tích">
                  <i class="fas fa-expand"></i>
                  <span>{{ roomType.room_size }}m²</span>
                </div>
                <div class="price-tag">
                  {{ formatPrice(roomType.base_price) }}₫<span class="per-night">/đêm</span>
                </div>
              </div>

              <div class="action-buttons">
                <button class="btn-view" @click="viewRoomTypeDetail(roomType)">
                  <i class="fas fa-info-circle"></i>
                  Chi tiết
                </button>
                <button class="btn-book" 
                  :class="{ disabled: !roomType.hasAvailableRooms }" 
                  @click="handleBooking(roomType)"
                  :disabled="!roomType.hasAvailableRooms">
                  <i class="fas fa-calendar-check"></i>
                  {{ roomType.hasAvailableRooms ? 'Đặt ngay' : 'Hết phòng' }}
                </button>
              </div>
            </div>
          </div>

          <!-- Thng tin và tiện nghi bên phải -->
          <div class="room-highlights">
            <!-- Phần tiện nghi -->
            <div class="amenities-wrapper">
              <div class="amenities-content">
                <!-- Các nhóm tiện nghi -->
                <div v-for="(amenities, category) in roomType.amenities" :key="category" class="amenity-group">
                  <div class="group-header">
                    <i :class="getGroupIcon(category)"></i>
                    <span>{{ getGroupTitle(category) }}</span>
                  </div>

                  <div class="amenities-container">
                    <div v-for="amenity in amenities" :key="amenity.amenity_id" class="amenity-item"
                      :title="getAmenityDescription(amenity.amenity_name)">
                      <i :class="getAmenityIcon(amenity.amenity_name)"></i>
                      <span>{{ getAmenityTitle(amenity.amenity_name) }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Phần giá và đặt phòng -->
            <div class="promo-box" v-if="roomType.hasAvailableRooms">
              <div class="promo-content">
                <div class="promo-badge">
                  <i class="fas fa-tag"></i>
                  Tiết kiệm 20%
                </div>
                <div class="price-section">
                  <div class="original-price">{{ formatPrice(roomType.base_price) }}₫</div>
                  <div class="final-price">
                    {{ formatPrice(roomType.base_price * 0.8) }}₫
                    <span class="per-night">/đêm</span>
                  </div>
                </div>
              </div>
              <button class="btn-book-promo" @click="handleBooking(roomType)">
                <i class="fas fa-calendar-check"></i>
                Đặt ngay với giá ưu đãi
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.room-listing {
  padding: 3rem 0;
  background: #f8fafc;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.room-category {
  margin-bottom: 4rem;
}

.category-title {
  font-family: 'Playfair Display', serif;
  font-size: 2.5rem;
  color: #1e3a8a;
  margin-bottom: 2rem;
  position: relative;
  padding-bottom: 1rem;
}

.category-title::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 60px;
  height: 3px;
  background: linear-gradient(to right, #1e3a8a, #3b82f6);
}

.room-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.room-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
}

.room-image-wrapper {
  position: relative;
  height: 300px;
  overflow: hidden;
}

.room-image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.room-card:hover .room-image-wrapper img {
  transform: scale(1.05);
}

.image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, transparent 40%, rgba(0, 0, 0, 0.8));
  display: flex;
  align-items: flex-end;
  padding: 2rem;
}

.room-name {
  color: white;
  font-size: 1.8rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  font-family: 'Playfair Display', serif;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.room-status-badge {
  display: inline-block;
  padding: 0.5rem 1rem;
  border-radius: 25px;
  font-size: 0.9rem;
  font-weight: 500;
  backdrop-filter: blur(8px);
}

.room-status-badge:not(.sold-out) {
  background: rgba(22, 163, 74, 0.2);
  color: #15803d;
  border: 1px solid rgba(22, 163, 74, 0.3);
}

.room-status-badge.sold-out {
  background: rgba(220, 38, 38, 0.2);
  color: #dc2626;
  border: 1px solid rgba(220, 38, 38, 0.3);
}

.room-info-wrapper {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.room-specs {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.spec-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #64748b;
  font-size: 1rem;
}

.spec-item i {
  color: #1e3a8a;
  font-size: 1.2rem;
}

.price-tag {
  margin-left: auto;
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e3a8a;
}

.action-buttons {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 1rem;
}

.btn-view,
.btn-book {
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
}

.btn-view {
  background: #f1f5f9;
  color: #1e3a8a;
  border: 1px solid #e2e8f0;
}

.btn-view:hover {
  background: #e2e8f0;
}

.btn-book {
  background: linear-gradient(135deg, #1e3a8a, #3b82f6);
  color: white;
  border: none;
}

.btn-book:hover:not(.disabled) {
  background: linear-gradient(135deg, #1e40af, #2563eb);
  transform: translateY(-2px);
}

.btn-book.disabled {
  background: #e2e8f0;
  color: #94a3b8;
  cursor: not-allowed;
}

.no-rooms .room-image img {
  filter: grayscale(30%);
}

@media (max-width: 768px) {
  .room-image-wrapper {
    height: 250px;
  }

  .room-name {
    font-size: 1.5rem;
  }

  .room-info-wrapper {
    padding: 1rem;
  }

  .price-tag {
    font-size: 1.3rem;
  }
}

/* Add these new styles */
.filter-section {
  background: white;
  padding: 1rem 0;
  border-bottom: 1px solid #e5e7eb;
  position: relative;
  z-index: 99;
  transition: transform 0.3s ease;
}

.filter-section.sticky {
  position: fixed;
  top: -100%;
  /* Bắt đầu từ ngoài màn hình */
  left: 0;
  right: 0;
  background: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transform: translateY(2px);
  /* Di chuyển xuống (80px header + 65px margin) */
}

/* Xóa animation slideDown cũ */
@keyframes slideDown {
  from {
    transform: translateY(-100%);
  }

  to {
    transform: translateY(145px);
  }
}

/* Thêm animation slideUp mới */
@keyframes slideUp {
  from {
    transform: translateY(145px);
  }

  to {
    transform: translateY(-100%);
  }
}

/* Thêm padding cho content bên dưới để tránh che mất nội dung */
.room-category {
  padding-top: 120px;
  /* Tăng padding-top lên */
  margin-top: -90px;
}

/* Điều chỉnh khoảng cách cho tiêu đề */
.category-title {
  margin-bottom: 2rem;
  position: relative;
  z-index: 1;
}

@media (max-width: 768px) {
  .filter-section.sticky {
    top: 60px;
  }

  .room-category {
    padding-top: 90px;
    /* Giảm padding cho mobile */
    margin-top: -70px;
  }
}

.filters {
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
}

.filter-group {
  min-width: 180px;
}

.filter-group label {
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: #1e3a8a;
  margin-bottom: 0.5rem;
}

.filter-select {
  width: 100%;
  padding: 0.625rem 2rem 0.625rem 1rem;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background-color: white;
  color: #1f2937;
  font-size: 0.875rem;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.75rem center;
  background-size: 1rem;
  transition: all 0.2s ease;
}

.filter-select:hover {
  border-color: #d1d5db;
}

.filter-select:focus {
  outline: none;
  border-color: #1e3a8a;
  box-shadow: 0 0 0 3px rgba(30, 58, 138, 0.1);
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .filter-section {
    padding: 1rem 0;
  }

  .filters {
    gap: 1rem;
  }

  .filter-group {
    width: calc(50% - 0.5rem);
    min-width: 150px;
  }

  .filter-select {
    padding: 0.5rem 1.5rem 0.5rem 0.75rem;
  }
}

@media (max-width: 480px) {
  .filter-group {
    width: 100%;
  }
}

.room-banner {
  position: relative;
  height: 45vh;
  min-height: 300px;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.banner-bg {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.banner-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.5));
}

.banner-content {
  position: relative;
  z-index: 2;
  color: white;
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
  padding: 0 20px;
}

.sub-heading {
  font-family: 'Montserrat', sans-serif;
  font-size: 0.9rem;
  letter-spacing: 3px;
  color: #d4af37;
  font-weight: 500;
  margin-bottom: 0.5rem;
  display: block;
}

.banner-content h1 {
  font-family: 'Playfair Display', serif;
  font-size: 3.5rem;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 0.5rem;
  color: white;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.banner-content p {
  font-family: 'Montserrat', sans-serif;
  font-size: 1.1rem;
  line-height: 1.5;
  margin-bottom: 0;
  font-weight: 300;
  color: rgba(255, 255, 255, 0.9);
}

@media (max-width: 768px) {
  .room-banner {
    height: 40vh;
    min-height: 250px;
  }

  .banner-content h1 {
    font-size: 2.5rem;
  }

  .banner-content p {
    font-size: 1rem;
  }

  .sub-heading {
    font-size: 0.8rem;
  }
}

/* Điều chỉnh style cho filter section */
.filter-section {
  background: white;
  padding: 1rem 0;
  border-bottom: 1px solid #e5e7eb;
  position: relative;
  z-index: 99;
  transition: transform 0.3s ease;
}

.filter-section.sticky {
  position: fixed;
  top: 65px;
  left: 0;
  right: 0;
  background: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

/* Thêm padding cho content bên dưới để tránh che mất nội dung */
.room-category {
  padding-top: 120px;
  /* Tăng padding-top lên */
  margin-top: -90px;
}

/* Điều chỉnh khoảng cách cho tiêu đề */
.category-title {
  margin-bottom: 2rem;
  position: relative;
  z-index: 1;
}

@media (max-width: 768px) {
  .filter-section.sticky {
    top: 60px;
  }

  .room-category {
    padding-top: 90px;
    /* Giảm padding cho mobile */
    margin-top: -70px;
  }
}

.room-count {
  font-size: 1rem;
  color: #64748b;
  margin-left: 1rem;
}

.available-rooms {
  margin: 1rem 0;
  padding: 1rem;
  background: #f8fafc;
  border-radius: 8px;
}

.available-rooms h5 {
  margin-bottom: 0.5rem;
  color: #1e3a8a;
}

.room-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 0.5rem;
}

.room-item {
  padding: 0.5rem;
  background: white;
  border-radius: 4px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.room-number {
  font-weight: 500;
}

.room-status {
  font-size: 0.9rem;
  font-weight: 500;
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  margin-left: 1rem;
}

.room-status.available {
  background-color: #dcfce7;
  color: #16a34a;
}

.room-status.full {
  background-color: #fee2e2;
  color: #dc2626;
}

.rooms-list {
  margin: 1.5rem 0;
  padding: 1.5rem;
  background: #f8fafc;
  border-radius: 8px;
}

.rooms-list h5 {
  margin-bottom: 1rem;
  color: #1e3a8a;
  font-size: 1.1rem;
}

.rooms-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 0.75rem;
}

.room-item {
  padding: 0.75rem;
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  transition: all 0.3s ease;
}

.room-item.available {
  background: #dcfce7;
  border: 1px solid #86efac;
}

.room-item.occupied {
  background: #fee2e2;
  border: 1px solid #fca5a5;
}

.room-number {
  font-weight: 600;
  font-size: 0.9rem;
}

.room-status {
  font-size: 0.8rem;
}

.available .room-status {
  color: #16a34a;
}

.occupied .room-status {
  color: #dc2626;
}

.room-count {
  font-size: 0.9rem;
  color: #64748b;
  font-weight: normal;
  margin-left: 0.5rem;
}

@media (max-width: 768px) {
  .rooms-grid {
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  }

  .room-item {
    padding: 0.5rem;
  }
}

/* Thêm các styles mới */
.room-status-tag {
  position: absolute;
  top: 20px;
  right: 20px;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
  letter-spacing: 0.5px;
  backdrop-filter: blur(8px);
  z-index: 2;
  transition: all 0.3s ease;
}

.room-status-tag:not(.sold-out) {
  background: rgba(22, 163, 74, 0.15);
  color: #15803d;
  border: 1px solid rgba(22, 163, 74, 0.3);
}

.room-status-tag.sold-out {
  background: rgba(220, 38, 38, 0.15);
  color: #dc2626;
  border: 1px solid rgba(220, 38, 38, 0.3);
}

.no-rooms .room-image::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.1);
  z-index: 1;
}

.btn-book {
  background: linear-gradient(to right, #1e3a8a, #3b82f6);
  color: white;
  padding: 1rem 2rem;
  border: none;
  border-radius: 30px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-book.disabled {
  background: linear-gradient(to right, #94a3b8, #cbd5e1);
  cursor: not-allowed;
  transform: none !important;
  box-shadow: none !important;
}

.btn-book:not(.disabled):hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(30, 58, 138, 0.2);
}

.no-rooms .room-image img {
  filter: grayscale(30%);
}

.no-rooms .price {
  color: #94a3b8;
}

@media (max-width: 768px) {
  .room-status-tag {
    top: 15px;
    right: 15px;
    padding: 6px 12px;
    font-size: 0.8rem;
  }
}

.room-grid {
  display: grid;
  grid-template-columns: minmax(300px, 1fr) minmax(300px, 1fr);
  gap: 2rem;
  margin-bottom: 3rem;
}

.main-card {
  height: fit-content;
}

.room-highlights {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 100%;
}

.highlight-box {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.features-amenities {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 1;
}

.features-section h5,
.amenities-section h5 {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #1e3a8a;
  font-size: 1.1rem;
  margin-bottom: 1rem;
}

.feature-tags,
.amenities-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.feature-tag,
.amenity-tag {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: #f8fafc;
  border-radius: 20px;
  font-size: 0.9rem;
}

.promo-box {
  background: linear-gradient(135deg, #1e3a8a05, #3b82f610);
  border-radius: 12px;
  padding: 1.5rem;
  border: 1px solid #e2e8f0;
}

.promo-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.promo-badge {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: #fef3c7;
  color: #92400e;
  border-radius: 20px;
  font-weight: 500;
}

.price-section {
  text-align: right;
}

.original-price {
  text-decoration: line-through;
  color: #94a3b8;
  font-size: 0.9rem;
}

.final-price {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e3a8a;
}

.per-night {
  font-size: 0.9rem;
  font-weight: normal;
  color: #64748b;
}

.btn-book-promo {
  width: 100%;
  padding: 0.75rem;
  background: linear-gradient(135deg, #1e3a8a, #3b82f6);
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
}

@media (max-width: 1024px) {
  .room-highlights {
    flex-direction: row;
    gap: 1rem;
  }

  .features-amenities,
  .promo-box {
    flex: 1;
  }
}

@media (max-width: 768px) {
  .room-highlights {
    flex-direction: column;
  }
}

.amenities-section {
  padding: 1rem;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.amenities-title {
  font-size: 1.1rem;
  color: #1e3a8a;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.amenities-title i {
  color: #d4af37;
}

.amenities-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
}

.amenity-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem;
  background: #f8fafc;
  border-radius: 6px;
  min-height: 40px;
}

.amenity-item i {
  width: 20px;
  text-align: center;
  color: #d4af37;
  font-size: 0.9rem;
  flex-shrink: 0;
}

.amenity-item span {
  font-size: 0.875rem;
  color: #334155;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: calc(100% - 28px);
}

@media (max-width: 768px) {
  .amenities-row {
    gap: 0.5rem;
  }

  .amenity-item {
    padding: 0.4rem 0.8rem;
    font-size: 0.85rem;
  }
}

.amenities-wrapper {
  padding: 1rem;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.amenities-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.amenities-header i {
  color: #98d437;
}

.amenities-header h5 {
  color: #1e3a8a;
  font-size: 1.1rem;
  margin: 0;
}

.amenities-container {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
}

.amenity-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.75rem;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  transition: all 0.2s ease;
  cursor: help;
  white-space: nowrap;
}

.amenity-item:hover {
  background: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  transform: translateY(-1px);
}

.amenity-item i {
  color: #d4af37;
  font-size: 0.9rem;
  width: 16px;
  text-align: center;
}

.amenity-item span {
  font-size: 0.9rem;
  color: #1e293b;
}

@media (max-width: 768px) {
  .amenity-item {
    padding: 0.4rem 0.6rem;
    font-size: 0.85rem;
  }

  .amenity-item i {
    font-size: 0.8rem;
  }
}

.amenity-group {
  margin-bottom: 1rem;
}

.group-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
  color: #1e3a8a;
  font-weight: 500;
}

.group-header i {
  color: #d4af37;
  font-size: 0.9rem;
}

.amenities-container {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding-left: 1.5rem;
}

.amenities-wrapper {
  padding: 1.5rem;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.amenities-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(212, 175, 55, 0.2);
}

.amenities-header i {
  color: #d4af37;
  font-size: 1.5rem;
  filter: drop-shadow(0 2px 4px rgba(212, 175, 55, 0.2));
}

.amenities-header h4 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
  font-family: 'Playfair Display', serif;
  color: #1e3a8a;
  letter-spacing: 0.5px;
}

.amenity-group {
  margin-bottom: 1.5rem;
}

.group-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
  padding: 0.5rem 0.75rem;
  background: linear-gradient(to right, rgba(30, 58, 138, 0.05), transparent);
  border-radius: 8px;
}

.group-header i {
  color: #1e3a8a;
  font-size: 1.1rem;
}

.group-header span {
  font-weight: 500;
  color: #1e3a8a;
  font-size: 1rem;
}

.amenities-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 0.75rem;
  padding: 0 0.5rem;
}

.amenity-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  background: #f8fafc;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.amenity-item:hover {
  background: #f1f5f9;
  transform: translateY(-2px);
}

.amenity-item i {
  color: #d4af37;
  font-size: 1rem;
  width: 20px;
  text-align: center;
}

.amenity-item span {
  font-size: 0.9rem;
  color: #334155;
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .amenities-wrapper {
    padding: 1rem;
    margin: 0 -1rem;
    border-radius: 0;
    background: #fcfcfc;
  }

  .amenities-header {
    margin-bottom: 1.5rem;
  }

  .amenities-header i {
    font-size: 1.25rem;
  }

  .amenities-header h4 {
    font-size: 1.25rem;
  }

  .group-header {
    background: linear-gradient(to right, #f8fafc, transparent);
    padding: 0.75rem;
    margin-bottom: 0.75rem;
  }

  .amenities-container {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.5rem;
  }

  .amenity-item {
    padding: 0.625rem;
    background: white;
    border: 1px solid #e2e8f0;
  }

  .amenity-item i {
    font-size: 0.9rem;
  }

  .amenity-item span {
    font-size: 0.85rem;
    line-height: 1.2;
  }
}

/* Small Mobile */
@media (max-width: 380px) {
  .amenities-container {
    grid-template-columns: 1fr;
  }

  .amenity-item {
    padding: 0.75rem;
  }
}

/* Thêm style cho mobile layout */
@media (max-width: 768px) {
  .room-grid {
    display: flex;
    flex-direction: column;
    padding: 0 1rem;
  }

  .main-card {
    order: 1;
    width: 100%;
    margin: 0;
    padding: 0;
  }

  .room-highlights {
    order: 2;
    margin-top: 1.5rem;
    margin-left: 0;
    margin-right: 0;
  }

  .amenities-wrapper {
    padding: 0;
    margin: 0;
    background: #fff;
    border: none;
    border-radius: 0;
  }

  .amenities-header {
    padding: 0;
    margin-bottom: 1rem;
  }

  .amenity-group {
    margin: 0 0 1rem 0;
  }

  .amenities-container {
    padding: 0;
    margin: 0;
  }
}

/* Điều chỉnh thêm cho màn hình nhỏ */
@media (max-width: 480px) {
  .room-grid {
    padding: 0 0.75rem;
  }
}

/* Style cho container chính */
.amenities-wrapper {
  padding: 1rem;
}

/* Style cho từng nhóm tiện nghi */
.amenity-group {
  margin-bottom: 1rem;
}

/* Style cho tiêu đề nhóm */
.group-title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
  color: #1e3a8a;
  font-weight: 500;
}

/* Grid container cho các tiện nghi */
.amenities-container {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;
}

/* Style cho từng item tiện nghi */
.amenity-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.625rem;
  background: #f8fafc;
  border-radius: 6px;
  min-height: 40px;
}

.amenity-item i {
  width: 20px;
  text-align: center;
  color: #d4af37;
  font-size: 0.9rem;
  flex-shrink: 0;
}

.amenity-item span {
  font-size: 0.875rem;
  color: #334155;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: calc(100% - 28px);
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .amenity-item {
    padding: 0.5rem;
    min-height: 36px;
  }

  .amenity-item span {
    font-size: 0.8rem;
    max-width: 90px;
    /* Giới hạn chiều rộng tối đa */
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Điều chỉnh cho các tên dịch vụ dài */
  .amenity-item[title*='Nhà bếp'] span,
  .amenity-item[title*='Khu vực ăn uống'] span,
  .amenity-item[title*='Góc vui chơi'] span,
  .amenity-item[title*='Nhiều phòng tắm'] span,
  .amenity-item[title*='Hệ thống rạp phim'] span,
  .amenity-item[title*='Tủ bảo quản'] span,
  .amenity-item[title*='Bồn sục'] span,
  .amenity-item[title*='Phòng tập'] span,
  .amenity-item[title*='Phòng xông hơi'] span,
  .amenity-item[title*='Tầm nhìn'] span,
  .amenity-item[title*='Dịch vụ'] span {
    max-width: 80px;
  }
}

/* Điều chỉnh thêm cho màn hình nhỏ hơn */
@media (max-width: 380px) {
  .amenity-item span {
    max-width: 70px;
  }
}

/* Style cho container tiện nghi */
.amenities-container {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;
  transition: max-height 0.3s ease;
  overflow: hidden;
}

.amenities-container.is-collapsed {
  max-height: 180px;
  /* Hiển thị khoảng 4 items */
}

/* Style cho nút xem thêm */
.expand-button {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.5rem;
  margin-top: 0.75rem;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  color: #1e3a8a;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.expand-button:hover {
  background: #f1f5f9;
}

.expand-button i {
  font-size: 0.75rem;
  transition: transform 0.2s ease;
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .amenities-content.is-collapsed {
    max-height: 300px;
  }

  .expand-button-fixed {
    padding: 0.5rem;
  }
}

.amenities-wrapper {
  position: relative;
  height: 100%;
  overflow: hidden;
}

.amenities-content {
  transition: max-height 0.3s ease;
}

.amenities-content.is-collapsed {
  max-height: 400px;
  /* Chiều cao tương đương với thẻ phòng bên trái */
  mask-image: linear-gradient(to bottom, black 90%, transparent 100%);
  -webkit-mask-image: linear-gradient(to bottom, black 90%, transparent 100%);
}

/* Style cho nút xem thêm cố định */
.expand-button-fixed {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem;
  background: linear-gradient(to top, white 80%, rgba(255, 255, 255, 0.9));
  border: none;
  color: #1e3a8a;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  z-index: 10;
}

.expand-button-fixed:hover {
  color: #2563eb;
}

.expand-button-fixed i {
  transition: transform 0.2s ease;
}

@media (max-width: 768px) {
  .amenities-content.is-collapsed {
    max-height: 300px;
  }

  .expand-button-fixed {
    padding: 0.5rem;
  }
}

.filter-section.sticky {
  position: fixed;
  /* top: v-bind(headerHeight + 'px'); Động theo chiều cao header */
  left: 0;
  right: 0;
  background: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  animation: slideDown 0.3s ease;
}

@keyframes slideDown {
  from {
    transform: translateY(-100%);
    opacity: 0;
  }

  to {
    transform: translateY(0);
    opacity: 1;
  }
}

/* Thêm padding cho content bên dưới để tránh nhảy layout */
.filter-section.sticky+.container {
  padding-top: 90px;
}

/* Mobile styles */
@media (max-width: 768px) {
  .filter-section.sticky {
    top: 60px;
    /* Header thường thấp hơn trên mobile */
  }
}

/* Xóa các style sticky cũ cho mobile */
@media (max-width: 768px) {
  .filter-section {
    position: relative !important;
    /* Đảm bảo luôn relative trên mobile */
    top: auto !important;
    padding: 1rem 0;
    box-shadow: none;
    background: white;
  }

  .sticky {
    position: relative !important;
    box-shadow: none !important;
    animation: none !important;
  }

  /* Xóa padding bù trừ không cần thiết trên mobile */
  .filter-section.sticky+.container {
    padding-top: 0 !important;
  }

  .room-category {
    padding-top: 0 !important;
    margin-top: 0 !important;
  }
}

/* Giữ nguyên các style cho desktop
  @media (min-width: 769px) {
    .filter-section.sticky {
      position: fixed;
      /* top: v-bind(headerHeight + 'px'); */
/* left: 0;
      right: 0;
      background: white;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      animation: slideDown 0.3s ease;
    }
  } */

.no-results {
  padding: 4rem 2rem;
  text-align: center;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  margin: 2rem 0;
}

.no-results-content {
  max-width: 400px;
  margin: 0 auto;
}

.no-results i {
  font-size: 3rem;
  color: #94a3b8;
  margin-bottom: 1rem;
}

.no-results h3 {
  font-size: 1.5rem;
  color: #1e3a8a;
  margin-bottom: 0.5rem;
}

.no-results p {
  color: #64748b;
  margin-bottom: 1.5rem;
}

.btn-reset {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  color: #1e3a8a;
  font-weight: 500;
  transition: all 0.2s ease;
}

.btn-reset:hover {
  background: #e2e8f0;
}

.btn-reset i {
  font-size: 1rem;
  color: #1e3a8a;
  margin: 0;
}

/* Điều chỉnh grid layout cho room-grid */
.room-grid {
  display: grid;
  grid-template-columns: minmax(300px, 1fr) minmax(300px, 1fr);
  gap: 2rem;
  margin-bottom: 3rem;
}

/* Mobile responsive styles */
@media (max-width: 768px) {
  .room-grid {
    grid-template-columns: 1fr;  /* Chuyển sang 1 cột */
    gap: 1rem;
  }

  /* Điều chỉnh card chính */
  .main-card {
    margin-bottom: 1rem;
  }

  /* Điều chỉnh phần highlights và booking */
  .room-highlights {
    background: white;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    padding: 1rem;
  }

  /* Giữ promo box luôn hiển thị */
  .promo-box {
    position: relative;
    margin-top: 1rem;
    background: #f8fafc;
  }

  /* Điều chỉnh giá và nút đặt phòng */
  .price-section {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 0.5rem;
  }

  .original-price {
    font-size: 0.85rem;
  }

  .final-price {
    font-size: 1.3rem;
  }

  .btn-book-promo {
    width: 100%;
    padding: 0.75rem;
    font-size: 0.95rem;
  }

  /* Điều chỉnh phần tiện nghi */
  .amenities-container {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.5rem;
  }

  .amenity-item {
    font-size: 0.9rem;
  }
}

/* Styles cho màn hình siêu nhỏ */
@media (max-width: 375px) {
  .room-grid {
    gap: 0.75rem;
  }

  .price-section {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
  }

  .final-price {
    font-size: 1.2rem;
  }

  .btn-book-promo {
    padding: 0.6rem;
    font-size: 0.9rem;
  }
}
</style>

<script>
import axiosInstance from '@/shared/utils/axios';

export default {
  data() {
    return {
      roomTypes: [],
      loading: false,
      error: null,
      expandedGroups: {},
      isExpanded: false,
      hasMoreContent: false,
      isFilterSticky: false,
      headerHeight: 80, // Chiều cao của header
      lastScrollY: 0, // Thêm biến theo dõi vị trí cuộn trước đó
      filters: {
        price: '',
        capacity: '',
        view: '',
        amenity: ''
      },
      filteredRoomTypes: [] // Thêm mảng để lưu kết quả lọc
    };
  },

  async created() {
    await this.fetchRoomTypes();
  },

  mounted() {
    this.$nextTick(() => {
      this.checkContentHeight();
      window.addEventListener('resize', this.checkContentHeight);
    });
    window.addEventListener('scroll', this.handleScroll);
    // Lấy chiều cao thực tế của header
    const header = document.querySelector('header');
    if (header) {
      this.headerHeight = header.offsetHeight;
    }
  },

  beforeDestroy() {
    window.removeEventListener('resize', this.checkContentHeight);
    window.removeEventListener('scroll', this.handleScroll);
  },

  methods: {
    formatPrice(price) {
      return new Intl.NumberFormat('vi-VN').format(price);
    },

    async fetchRoomTypes() {
      try {
        this.loading = true;
        const response = await axiosInstance.get('/api/customer/rooms-by-types');
        if (response?.data) {
          this.roomTypes = response.data.map((room) => ({
            ...room,
            amenities: room.amenities || {}
          }));
        }
      } catch (error) {
        console.error('Error:', error);
        this.error = error.message;
      } finally {
        this.loading = false;
      }
    },

    getAmenityIcon(amenityName) {
      const iconMap = {
        Wifi: 'fas fa-wifi',
        TV: 'fas fa-tv',
        'Air Conditioning': 'fas fa-snowflake',
        'Basic Toiletries': 'fas fa-pump-soap',
        'Work Desk': 'fas fa-desk',
        'Mini Fridge': 'fas fa-box',
        'Smart TV': 'fas fa-tv',
        'Premium AC': 'fas fa-wind',
        'Mini Bar': 'fas fa-glass-martini-alt',
        Bathtub: 'fas fa-bath',
        'Premium Toiletries': 'fas fa-spa',
        'Coffee Machine': 'fas fa-coffee',
        'Safe Box': 'fas fa-vault',
        Balcony: 'fas fa-door-open',
        Kitchen: 'fas fa-utensils',
        'Dining Area': 'fas fa-chair',
        'Kids Corner': 'fas fa-baby',
        'Washing Machine': 'fas fa-washer',
        'Multiple Bathrooms': 'fas fa-toilet',
        'Home Theater': 'fas fa-film',
        'Wine Cellar': 'fas fa-wine-bottle',
        Jacuzzi: 'fas fa-hot-tub',
        'Private Gym': 'fas fa-dumbbell',
        'Sauna Room': 'fas fa-hot-tub',
        'Panoramic View': 'fas fa-mountain',
        'Butler Service': 'fas fa-concierge-bell'
      };
      return iconMap[amenityName] || 'fas fa-check';
    },

    getGroupIcon(groupName) {
      const groupIcons = {
        'Tiện nghi cơ bản': 'fas fa-box',
        'Tiện nghi cao cấp': 'fas fa-star',
        'Tiện nghi gia đình': 'fas fa-home',
        'Tiện nghi đặc biệt': 'fas fa-gem',
        Khác: 'fas fa-plus'
      };
      return groupIcons[groupName] || 'fas fa-plus';
    },

    viewRoomDetails(roomType) {
      this.$router.push({
        name: 'RoomTypeDetail',
        params: {
          type_id: roomType.room_type_id
        }
      });
    },

    handleBooking(roomType) {
      if (!roomType.hasAvailableRooms) {
        return;
      }
      // Chuyển hướng đến trang chi tiết phòng
      this.$router.push({
        name: 'RoomTypeDetail',
        params: { type_id: roomType.room_type_id }
      });
    },

    getGroupTitle(groupName) {
      const titles = {
        'Tiện nghi cơ bản': 'Tiện nghi thiết yếu',
        'Tiện nghi cao cấp': 'Dịch vụ cao cấp',
        'Tiện nghi gia đình': 'Tiện ích gia đình',
        'Tiện nghi đặc biệt': 'Dịch vụ đặc quyền',
        Khác: 'Tiện ích khác'
      };
      return titles[groupName] || groupName;
    },

    getAmenityTitle(name) {
      const titles = {
        Wifi: 'Internet không dây',
        TV: 'TV thường',
        'Air Conditioning': 'Điều hòa',
        'Basic Toiletries': 'Đồ dùng phòng tắm cơ bản',
        'Work Desk': 'Bàn làm việc',
        'Mini Fridge': 'Tủ lạnh mini',
        'Smart TV': 'TV thông minh 4K',
        'Premium AC': 'Điều hòa cao cấp',
        'Mini Bar': 'Quầy bar mini',
        Bathtub: 'Bồn tắm',
        'Premium Toiletries': 'Bộ mỹ phẩm cao cấp',
        'Coffee Machine': 'Máy pha cà phê',
        'Safe Box': 'Két an toàn',
        Balcony: 'Ban công',
        Kitchen: 'Bếp đầy đủ tiện nghi',
        'Dining Area': 'Khu vực ăn uống',
        'Kids Corner': 'Góc vui chơi trẻ em',
        'Washing Machine': 'Máy giặt riêng',
        'Multiple Bathrooms': 'Nhiều phòng tắm',
        'Home Theater': 'Rạp chiếu phim mini',
        'Wine Cellar': 'Tủ bảo quản rượu vang chuyên nghiệp',
        Jacuzzi: 'Bồn sục massage cao cấp với chế độ thủy lực',
        'Private Gym': 'Phòng tập với thiết b thể dục hiện đại',
        'Sauna Room': 'Phòng xông hơi khô và ướt cao cấp',
        'Panoramic View': 'Tầm nhìn toàn cảnh thành phố từ cửa sổ panorama',
        'Butler Service': 'Dịch vụ quản gia 24/7 theo yêu cầu'
      };
      return titles[name] || name;
    },

    getAmenityDescription(name) {
      const descriptions = {
        Wifi: 'Wifi miễn phí tốc độ cơ bản',
        TV: 'TV LED 43" với các kênh giải trí',
        'Air Conditioning': 'Điều hòa tiêu chuẩn',
        'Basic Toiletries': 'Bộ đồ dùng phòng tắm cơ bản',
        'Work Desk': 'Bàn làm việc tiện nghi',
        'Mini Fridge': 'Tủ lạnh mini đựng đồ uống',
        'Smart TV': 'Smart TV 55" 4K với Netflix',
        'Premium AC': 'Điều hòa 2 chiều inverter',
        'Mini Bar': 'Quầy bar mini với đồ uống cao cấp',
        Bathtub: 'Bồn tắm sang trọng',
        'Premium Toiletries': 'Bộ mỹ phẩm cao cấp',
        'Coffee Machine': 'Máy pha cà phê tự động',
        'Safe Box': 'Két sắt điện tử',
        Balcony: 'Ban công riêng view đẹp',
        Kitchen: 'Nhà bếp đầy đủ thiết bị với lò vi sóng và bếp từ',
        'Dining Area': 'Khu vực ăn uống sang trọng cho 6 người',
        'Kids Corner': 'Góc vui chơi an toàn cho trẻ em với đồ chơi giáo dục',
        'Washing Machine': 'Máy giặt sấy tự động cao cấp',
        'Multiple Bathrooms': 'Nhiều phòng tắm riêng biệt với sen vòi cao cấp',
        'Home Theater': 'Hệ thống rạp phim tại gia với âm thanh vòm',
        'Wine Cellar': 'Tủ bảo quản rượu vang chuyên nghiệp',
        Jacuzzi: 'Bồn sục massage cao cấp với chế độ thủy lực',
        'Private Gym': 'Phòng tập với thiết b thể dục hiện đại',
        'Sauna Room': 'Phòng xông hơi khô và ướt cao cấp',
        'Panoramic View': 'Tầm nhìn toàn cảnh thành phố từ cửa sổ panorama',
        'Butler Service': 'Dịch vụ quản gia 24/7 theo yêu cầu'
      };
      return descriptions[name] || '';
    },

    toggleGroup(category) {
      this.$set(this.expandedGroups, category, !this.expandedGroups[category]);
    },

    checkContentHeight() {
      const content = this.$refs.amenitiesContent;
      const wrapper = this.$refs.amenitiesWrapper;

      if (content && wrapper) {
        // So sánh chiều cao thực tế với chiều cao giới hạn (400px)
        this.hasMoreContent = content.scrollHeight > 400;
      }
    },

    toggleExpand() {
      this.isExpanded = !this.isExpanded;
    },

    handleScroll() {
      if (window.innerWidth <= 768) {
        this.isFilterSticky = false;
        return;
      }

      const filterSection = this.$refs.filterSection;
      if (filterSection) {
        const currentScrollY = window.scrollY;
        const header = document.querySelector('header');
        const headerHeight = header ? header.offsetHeight : this.headerHeight;
        const filterOriginalTop = filterSection.offsetTop;

        // Xác định hướng cuộn
        const isScrollingUp = currentScrollY < this.lastScrollY;

        if (currentScrollY > filterOriginalTop - headerHeight) {
          if (isScrollingUp) {
            // Khi cuộn lên, thêm animation trả về
            filterSection.style.animation = 'slideUp 0.3s ease forwards';
            setTimeout(() => {
              this.isFilterSticky = false;
            }, 300);
          } else {
            // Khi cuộn xuống
            this.isFilterSticky = true;
            filterSection.style.animation = 'slideDown 0.3s ease forwards';
          }
        } else {
          this.isFilterSticky = false;
        }

        this.lastScrollY = currentScrollY;
      }
    },

    viewRoomTypeDetail(roomType) {
      if (!roomType || !roomType.room_type_id) {
        console.error('Invalid room type data');
        return;
      }

      try {
        this.$router.push(`/rooms/types/${roomType.room_type_id}`);
      } catch (error) {
        console.error('Navigation error:', error);
        this.$toast.error('Có lỗi xảy ra khi chuyển trang');
      }
    },

    // Thêm method xử lý thay đổi filter
    handleFilterChange() {
      let filtered = [...this.roomTypes];

      // Lọc theo giá
      if (this.filters.price) {
        filtered = filtered.filter(room => {
          const price = room.base_price;
          switch (this.filters.price) {
            case 'low':
              return price < 2000000;
            case 'mid':
              return price >= 2000000 && price <= 4000000;
            case 'high':
              return price > 4000000;
            default:
              return true;
          }
        });
      }

      // Lọc theo số người
      if (this.filters.capacity) {
        filtered = filtered.filter(room => {
          const capacity = room.capacity;
          switch (this.filters.capacity) {
            case '1-2':
              return capacity >= 1 && capacity <= 2;
            case '3-4':
              return capacity >= 3 && capacity <= 4;
            case '5+':
              return capacity >= 5;
            default:
              return true;
          }
        });
      }

      // Lọc theo view
      if (this.filters.view) {
        filtered = filtered.filter(room => {
          // Giả sử thông tin view được lưu trong room.view_type
          return room.view_type === this.filters.view;
        });
      }

      // Lọc theo tiện nghi
      if (this.filters.amenity) {
        filtered = filtered.filter(room => {
          // Kiểm tra xem tiện nghi có tồn tại trong bất kỳ nhóm nào
          return Object.values(room.amenities).some(amenityGroup => {
            return amenityGroup.some(amenity => {
              switch (this.filters.amenity) {
                case 'bath':
                  return amenity.amenity_name === 'Bathtub';
                case 'balcony':
                  return amenity.amenity_name === 'Balcony';
                case 'gym':
                  return amenity.amenity_name === 'Private Gym';
                default:
                  return false;
              }
            });
          });
        });
      }

      this.filteredRoomTypes = filtered;
    },

    resetFilters() {
      this.filters = {
        price: '',
        capacity: '',
        view: '',
        amenity: ''
      };
      // Tự động gọi lại handleFilterChange thông qua watch
    }
  },

  watch: {
    // Theo dõi thay đổi của filters
    filters: {
      deep: true,
      handler() {
        this.handleFilterChange();
      }
    },
    
    // Cập nhật filteredRoomTypes khi roomTypes thay đổi
    roomTypes: {
      immediate: true,
      handler(newRooms) {
        this.filteredRoomTypes = newRooms;
      }
    }
  },
};
</script>
