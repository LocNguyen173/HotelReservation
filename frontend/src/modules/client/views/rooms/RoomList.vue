<template>



    <div class="room-listing">
      <!-- Banner Section - Đặt ngay sau header và trước search-filter-section -->
      <section class="room-banner">
        <div class="banner-bg">
          <img src="/images/room/469206177.jpg" alt="Room Banner">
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

      <!-- Search & Filter Section -->
      <div class="filter-section" ref="filterSection">
        <div class="container">
          <div class="filters">
            <div class="filter-group">
              <label>Giá</label>
              <select class="filter-select">
                <option value="">Tất cả giá</option>
                <option value="low">Dưới 2.000.000₫</option>
                <option value="mid">2.000.000₫ - 4.000.000₫</option>
                <option value="high">Trên 4.000.000₫</option>
              </select>
            </div>

            <div class="filter-group">
              <label>Số người</label>
              <select class="filter-select">
                <option value="">Tất cả</option>
                <option value="1-2">1-2 người</option>
                <option value="3-4">3-4 người</option>
                <option value="5+">5+ người</option>
              </select>
            </div>

            <div class="filter-group">
              <label>View</label>
              <select class="filter-select">
                <option value="">Tất cả view</option>
                <option value="city">View thành phố</option>
                <option value="sea">View biển</option>
                <option value="pool">View hồ bơi</option>
              </select>
            </div>

            <div class="filter-group">
              <label>Tiện nghi</label>
              <select class="filter-select">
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
        <!-- Standard Room -->
        <section class="room-category" v-for="roomType in roomTypes" :key="roomType.room_type_id">
          <h4 class="category-title">
            {{ roomType.type_name }}
       
          </h4>
          
          <div class="room-grid">
            <!-- Card chính bên trái -->
            <div class="room-card main-card" :class="{ 'no-rooms': !roomType.hasAvailableRooms }">
              <div class="room-image">
                <img :src="roomType.images[0] || '/images/room/default.jpg'" :alt="roomType.type_name">
                <div class="image-overlay">
                  <div class="overlay-content">
                    <h3 class="room-name">{{ roomType.type_name }}</h3>
                    <div class="room-status-badge" :class="{ 'sold-out': !roomType.hasAvailableRooms }">
                      {{ roomType.hasAvailableRooms ? 'Còn phòng' : 'Hết phòng' }}
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="room-info">
                <div class="room-specs">
                  <div class="spec-item" title="Số người">
                    <i class="fas fa-user-friends"></i>
                    <span>{{ roomType.capacity }}</span>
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
                  <button class="btn-view" @click="viewRoomDetails(roomType)">
                    <i class="fas fa-info-circle"></i>
                    Chi tiết
                  </button>
                  <button 
                    class="btn-book" 
                    :class="{ 'disabled': !roomType.hasAvailableRooms }"
                    @click="bookRoom(roomType)"
                    :disabled="!roomType.hasAvailableRooms"
                  >
                    <i class="fas fa-calendar-check"></i>
                    {{ roomType.hasAvailableRooms ? 'Đặt ngay' : 'Hết phòng' }}
                  </button>
                </div>
              </div>
            </div>

            <!-- Thông tin và tiện nghi bên phải -->
            <div class="room-highlights">
              <!-- Phần tiện nghi -->
              <div class="amenities-box">
                <h5 class="highlight-title">
                  <i class="fas fa-concierge-bell"></i>
                  Tiện nghi phòng
                </h5>
                <div class="amenities-list">
                  <div v-for="(amenities, groupName) in roomType.amenities" 
                       :key="groupName" 
                       class="amenity-group">
                    <div class="group-header">
                      <i :class="getGroupIcon(groupName)"></i>
                      <h6>{{ groupName }}</h6>
                    </div>
                    <div class="amenity-items">
                      <div v-for="amenity in amenities" 
                           :key="amenity.amenity_id" 
                           class="amenity-item">
                        <i :class="getAmenityIcon(amenity.amenity_name)"></i>
                        <span>{{ amenity.amenity_name }}</span>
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
                <button class="btn-book-promo" @click="bookRoom(roomType)">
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
    width: 300px;
    background: white;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    transition: all 0.4s ease;
    margin: 1rem;
  }
  
  .room-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
  }
  
  .room-image {
    position: relative;
    height: 200px;
    overflow: hidden;
  }
  
  .room-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease;
  }
  
  .image-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0.2));
    opacity: 0;
    transition: all 0.4s ease;
  }
  
  .room-card:hover .image-overlay {
    opacity: 1;
  }
  
  .overlay-content {
    position: absolute;
    bottom: 20px;
    left: 20px;
    right: 20px;
    color: white;
  }
  
  .room-name {
    font-size: 1.2rem;
    font-weight: 600;
    margin-bottom: 8px;
    font-family: 'Playfair Display', serif;
  }
  
  .room-status-badge {
    display: inline-block;
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 0.75rem;
    font-weight: 500;
    background: rgba(22, 163, 74, 0.2);
    color: #15803d;
    border: 1px solid rgba(22, 163, 74, 0.3);
  }
  
  .room-status-badge.sold-out {
    background: rgba(220, 38, 38, 0.2);
    color: #fecaca;
    border-color: rgba(220, 38, 38, 0.3);
  }
  
  .room-info {
    padding: 1rem;
  }
  
  .room-specs {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1rem;
  }
  
  .spec-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: #64748b;
    font-size: 0.9rem;
  }
  
  .price-tag {
    font-weight: 700;
    color: #1e3a8a;
    font-size: 1.1rem;
  }
  
  .per-night {
    font-size: 0.75rem;
    color: #64748b;
    font-weight: normal;
    margin-left: 2px;
  }
  
  .action-buttons {
    display: flex;
    gap: 0.5rem;
  }
  
  .btn-view, .btn-book {
    flex: 1;
    padding: 0.5rem;
    border: none;
    border-radius: 8px;
    font-size: 0.85rem;
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    transition: all 0.3s ease;
  }
  
  .btn-view {
    background: #f1f5f9;
    color: #1e3a8a;
  }
  
  .btn-view:hover {
    background: #e2e8f0;
  }
  
  .btn-book {
    background: linear-gradient(135deg, #1e3a8a, #3b82f6);
    color: white;
  }
  
  .btn-book:hover:not(.disabled) {
    background: linear-gradient(135deg, #1e40af, #2563eb);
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
    .room-card {
      width: 280px;
    }
    
    .room-image {
      height: 180px;
    }
  }

  /* Add these new styles */
  .filter-section {
    background: white;
    padding: 1rem 0;
    border-bottom: 1px solid #e5e7eb;
    position: relative;
    z-index: 99;
    transition: all 0.3s ease;
  }

  /* Chỉ áp dụng sticky cho desktop */
  @media (min-width: 769px) {
    .sticky {
      position: fixed;
      top: 50px;
      left: 0;
      right: 0;
      background: white;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    /* Thêm padding cho content bên dưới để tránh nhảy layout - chỉ cho desktop */
    .room-category {
      padding-top: 90px;
      margin-top: -90px;
    }
  }

  /* Mobile sẽ scroll bình thường */
  @media (max-width: 768px) {
    .filter-section {
      padding: 1rem 0;
      position: relative; /* Đảm bảo không sticky trên mobile */
    }

    .sticky {
      position: relative; /* Ghi đè position fixed */
      box-shadow: none;
    }

    .room-category {
      padding-top: 0;
      margin-top: 0;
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
    background: linear-gradient(
      to bottom,
      rgba(0, 0, 0, 0.4),
      rgba(0, 0, 0, 0.5)
    );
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
    transition: all 0.3s ease;
  }

  .sticky {
    position: fixed;
    /* top: 80px; Chiều cao của header */
    left: 0;
    right: 0;
    background: white;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  /* Thêm padding cho content bên dưới để tránh nhảy layout */
  .room-category {
    padding-top: 90px; /* Chiều cao của filter section + padding */
    margin-top: -90px;
  }

  @media (max-width: 768px) {
    .sticky {
      top: 60px; /* Điều chỉnh cho mobile header */
    }
    
    .room-category {
      padding-top: 70px;
      margin-top: -70px;
    }
  }

  /* Thêm styles mới */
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
    box-shadow: 0 1px 2px rgba(0,0,0,0.1);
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

  .feature-tags, .amenities-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  .feature-tag, .amenity-tag {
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
    padding: 2rem;
    background: #fff;
    border-radius: 12px;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  }

  .section-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.5rem;
    color: #1e293b;
    margin-bottom: 1.5rem;
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .section-title i {
    color: #d4af37;
  }

  .amenities-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
  }

  .amenity-group {
    padding: 1.5rem;
    background: #f8fafc;
    border-radius: 10px;
    transition: all 0.3s ease;
  }

  .amenity-group:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  }

  .group-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1rem;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid #e2e8f0;
  }

  .group-header i {
    color: #d4af37;
    font-size: 1.25rem;
  }

  .group-header h6 {
    font-size: 1.1rem;
    color: #1e293b;
    margin: 0;
  }

  .amenity-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 1rem;
  }

  .amenity-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem;
    border-radius: 6px;
    transition: all 0.2s ease;
  }

  .amenity-item:hover {
    background: #fff;
    transform: translateX(4px);
  }

  .amenity-item i {
    color: #64748b;
    width: 20px;
  }

  .amenity-item span {
    font-size: 0.9rem;
    color: #475569;
  }

  @media (max-width: 768px) {
    .amenities-grid {
      grid-template-columns: 1fr;
    }
    
    .amenity-list {
      grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    }
  }

  .amenities-box {
    background: white;
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }

  .highlight-title {
    font-size: 1.2rem;
    color: #1e3a8a;
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .highlight-title i {
    color: #d4af37;
  }

  .amenities-list {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .amenity-group {
    background: #f8fafc;
    border-radius: 8px;
    padding: 1rem;
  }

  .group-header {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.75rem;
    padding-bottom: 0.5rem;
    border-bottom: 1px solid #e2e8f0;
  }

  .group-header i {
    color: #d4af37;
    font-size: 1rem;
  }

  .group-header h6 {
    font-size: 1rem;
    color: #1e293b;
    margin: 0;
  }

  .amenity-items {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 0.75rem;
  }

  .amenity-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem;
    border-radius: 6px;
    transition: all 0.2s ease;
  }

  .amenity-item:hover {
    background: white;
  }

  .amenity-item i {
    color: #64748b;
    width: 16px;
  }

  .amenity-item span {
    font-size: 0.9rem;
    color: #475569;
  }

  @media (max-width: 1024px) {
    .room-grid {
      grid-template-columns: 1fr;
    }
    
    .amenity-items {
      grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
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
        error: null
      }
    },
    
    async created() {
      await this.fetchRoomTypes();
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
            this.roomTypes = response.data.map(room => ({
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
          'Wifi': 'fas fa-wifi',
          'TV': 'fas fa-tv',
          'Air Conditioning': 'fas fa-snowflake',
          'Basic Toiletries': 'fas fa-pump-soap',
          'Work Desk': 'fas fa-desk',
          'Mini Fridge': 'fas fa-box',
          'Smart TV': 'fas fa-tv',
          'Premium AC': 'fas fa-wind',
          'Mini Bar': 'fas fa-glass-martini-alt',
          'Bathtub': 'fas fa-bath',
          'Premium Toiletries': 'fas fa-spa',
          'Coffee Machine': 'fas fa-coffee',
          'Safe Box': 'fas fa-vault',
          'Balcony': 'fas fa-door-open',
          'Kitchen': 'fas fa-utensils',
          'Dining Area': 'fas fa-chair',
          'Kids Corner': 'fas fa-baby',
          'Washing Machine': 'fas fa-washer',
          'Multiple Bathrooms': 'fas fa-toilet',
          'Home Theater': 'fas fa-film',
          'Wine Cellar': 'fas fa-wine-bottle',
          'Jacuzzi': 'fas fa-hot-tub',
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
          'Khác': 'fas fa-plus'
        };
        return groupIcons[groupName] || 'fas fa-plus';
      },

      viewRoomDetails(roomType) {
        console.log('View details for:', roomType);
      },

      bookRoom(roomType) {
        if (roomType.hasAvailableRooms) {
          console.log('Book room:', roomType);
        }
      }
    }
  }
  </script>