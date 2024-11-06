<template>
    <div class="room-listing">
      <!-- Search & Filter Section -->
      <div class="search-filter-section">
        <div class="container">
          <div class="search-filter-container">
            <!-- Search Bar -->
            <div class="search-bar">
              <i class="fas fa-search"></i>
              <input type="text" placeholder="Tìm kiếm phòng...">
            </div>

            <!-- Filters -->
            <div class="filters">
              <div class="filter-group">
                <label>Giá</label>
                <select class="filter-select">
                  <option>Tất cả giá</option>
                  <option>Dưới 2.000.000₫</option>
                  <option>2.000.000₫ - 4.000.000₫</option>
                  <option>Trên 4.000.000₫</option>
                </select>
              </div>

              <div class="filter-group">
                <label>Số người</label>
                <select class="filter-select">
                  <option>Tất cả</option>
                  <option>1-2 người</option>
                  <option>3-4 người</option>
                  <option>5+ người</option>
                </select>
              </div>

              <div class="filter-group">
                <label>View</label>
                <select class="filter-select">
                  <option>Tất cả view</option>
                  <option>View thành phố</option>
                  <option>View biển</option>
                  <option>View hồ bơi</option>
                </select>
              </div>

              <div class="filter-group">
                <label>Tiện nghi</label>
                <select class="filter-select">
                  <option>Tất cả tiện nghi</option>
                  <option>Bồn tắm</option>
                  <option>Ban công</option>
                  <option>Phòng tập</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Add this section after search-filter-section -->
      <section class="room-banner">
        <div class="banner-bg"></div>
        <div class="container">
          <div class="banner-wrapper">
            <div class="banner-content">
              <div class="title-wrapper">
                <span class="subtitle">KHÁM PHÁ</span>
                <h1>Phòng & Suite</h1>
                <div class="title-decoration">
                  <span></span>
                  <i class="fas fa-star"></i>
                  <span></span>
                </div>
              </div>
              <p>Khám phá không gian sang trọng và đẳng cấp tại Sheraton Hotel. Mỗi phòng được thiết kế tinh tế, kết hợp giữa phong cách hiện đại và sự thoải mái.</p>
            </div>
            <div class="banner-image-wrapper">
              <div class="banner-image">
                <img src="/images/room/469206177.jpg" alt="Luxury Room">
              </div>
              <div class="image-decoration top-right"></div>
              <div class="image-decoration bottom-left"></div>
            </div>
          </div>
        </div>
      </section>

      <!-- Room Categories -->
      <div class="container">
        <!-- Standard Room -->
        <section class="room-category">
          <h2 class="category-title">Phòng Standard City View</h2>
          <div class="room-card">
            <div class="room-image">
              <img src="\images\room\469206177.jpg" alt="Standard Room">
              <div class="image-overlay">
                <button class="btn-details">Xem chi tiết</button>
              </div>
              <div class="room-tag">Phổ biến nhất</div>
            </div>
            
            <div class="room-details">
              <div class="room-specs">
                <div class="spec-item">
                  <i class="fas fa-user-friends"></i>
                  <span>2 Người</span>
                </div>
                <div class="spec-item">
                  <i class="fas fa-expand"></i>
                  <span>25m²</span>
                </div>
                <div class="spec-item">
                  <i class="fas fa-city"></i>
                  <span>View thành phố</span>
                </div>
              </div>
  
              <div class="room-amenities">
                <div class="amenity"><i class="fas fa-wifi"></i></div>
                <div class="amenity"><i class="fas fa-snowflake"></i></div>
                <div class="amenity"><i class="fas fa-tv"></i></div>
                <div class="amenity"><i class="fas fa-bath"></i></div>
              </div>
  
              <div class="room-footer">
                <div class="price-block">
                  <span class="price">2.000.000₫</span>
                  <span class="per-night">/đêm</span>
                </div>
                <button class="btn-book">Đặt phòng</button>
              </div>
            </div>
          </div>
        </section>
  
        <!-- Tương tự cho các loại phòng khác -->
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
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
    transition: all 0.4s ease;
  }
  
  .room-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
  }
  
  .room-image {
    position: relative;
    height: 400px;
    overflow: hidden;
  }
  
  .room-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease;
  }
  
  .room-card:hover .room-image img {
    transform: scale(1.1);
  }
  
  .image-overlay {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: all 0.4s ease;
  }
  
  .room-card:hover .image-overlay {
    opacity: 1;
  }
  
  .btn-details {
    background: white;
    color: #1e3a8a;
    padding: 1rem 2rem;
    border: none;
    border-radius: 30px;
    font-weight: 600;
    transform: translateY(20px);
    transition: all 0.4s ease;
  }
  
  .room-card:hover .btn-details {
    transform: translateY(0);
  }
  
  .room-tag {
    position: absolute;
    top: 1.5rem;
    left: 1.5rem;
    background: rgba(255, 255, 255, 0.95);
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-size: 0.9rem;
    font-weight: 500;
    color: #1e3a8a;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  }
  
  .room-details {
    padding: 2rem;
  }
  
  .room-specs {
    display: flex;
    gap: 2rem;
    margin-bottom: 1.5rem;
  }
  
  .spec-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: #64748b;
  }
  
  .spec-item i {
    color: #1e3a8a;
    font-size: 1.2rem;
  }
  
  .room-amenities {
    display: flex;
    gap: 1rem;
    padding: 1.5rem 0;
    border-top: 1px solid #e2e8f0;
    border-bottom: 1px solid #e2e8f0;
  }
  
  .amenity {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f1f5f9;
    border-radius: 10px;
    color: #1e3a8a;
    transition: all 0.3s ease;
  }
  
  .amenity:hover {
    background: #1e3a8a;
    color: white;
    transform: translateY(-3px);
  }
  
  .room-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 1.5rem;
  }
  
  .price-block {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;
  }
  
  .price {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1e3a8a;
  }
  
  .per-night {
    color: #64748b;
    font-size: 0.9rem;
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
  
  .btn-book:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(30, 58, 138, 0.2);
  }
  
  @media (max-width: 768px) {
    .category-title {
      font-size: 2rem;
      text-align: center;
    }
    
    .category-title::after {
      left: 50%;
      transform: translateX(-50%);
    }
  
    .room-specs {
      flex-direction: column;
      gap: 1rem;
    }
  
    .room-footer {
      flex-direction: column;
      gap: 1rem;
      text-align: center;
    }
  }

  /* Add these new styles */
  .search-filter-section {
    background: white;
    padding: 2rem 0;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    margin-bottom: 3rem;
  }

  .search-filter-container {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  .search-bar {
    position: relative;
    max-width: 600px;
    margin: 0 auto;
    width: 100%;
  }

  .search-bar input {
    width: 100%;
    padding: 1.2rem 3rem;
    border: 2px solid #e2e8f0;
    border-radius: 50px;
    font-size: 1.1rem;
    transition: all 0.3s ease;
    background: #f8fafc;
  }

  .search-bar input:focus {
    border-color: #1e3a8a;
    box-shadow: 0 0 0 4px rgba(30, 58, 138, 0.1);
    outline: none;
  }

  .search-bar i {
    position: absolute;
    left: 1.2rem;
    top: 50%;
    transform: translateY(-50%);
    color: #64748b;
    font-size: 1.2rem;
  }

  .filters {
    display: flex;
    justify-content: center;
    gap: 1.5rem;
    flex-wrap: wrap;
  }

  .filter-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    min-width: 200px;
  }

  .filter-group label {
    font-size: 0.9rem;
    font-weight: 600;
    color: #1e3a8a;
    margin-left: 0.5rem;
  }

  .filter-select {
    padding: 0.8rem 1.5rem;
    border: 2px solid #e2e8f0;
    border-radius: 12px;
    background: white;
    color: #1e293b;
    font-size: 0.95rem;
    transition: all 0.3s ease;
    cursor: pointer;
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%231e3a8a'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 1rem center;
    background-size: 1.5rem;
  }

  .filter-select:focus {
    border-color: #1e3a8a;
    box-shadow: 0 0 0 4px rgba(30, 58, 138, 0.1);
    outline: none;
  }

  @media (max-width: 768px) {
    .search-filter-container {
      padding: 0 1rem;
    }

    .filters {
      flex-direction: column;
      align-items: stretch;
    }

    .filter-group {
      width: 100%;
    }
  }

  .room-banner {
    position: relative;
    padding: 6rem 0;
    background: #1e3a8a;
    margin-bottom: 4rem;
    overflow: hidden;
  }

  .banner-bg {
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(30, 58, 138, 0.95) 0%, rgba(30, 58, 138, 0.8) 100%);
    z-index: 1;
  }

  .banner-wrapper {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    gap: 6rem;
  }

  .banner-content {
    flex: 1;
    color: white;
  }

  .title-wrapper {
    margin-bottom: 2.5rem;
  }

  .subtitle {
    display: inline-block;
    font-size: 1rem;
    font-weight: 600;
    letter-spacing: 3px;
    color: #93c5fd;
    margin-bottom: 1rem;
    padding: 0.5rem 1rem;
    background: rgba(147, 197, 253, 0.1);
    border-radius: 4px;
  }

  .banner-content h1 {
    font-family: 'Playfair Display', serif;
    font-size: 4.5rem;
    font-weight: 700;
    color: white;
    margin-bottom: 1.5rem;
    line-height: 1.1;
  }

  .title-decoration {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-top: 1.5rem;
  }

  .title-decoration span {
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, 
      transparent,
      rgba(255, 255, 255, 0.3),
      transparent
    );
  }

  .title-decoration i {
    color: #93c5fd;
    font-size: 1.2rem;
  }

  .banner-content p {
    font-size: 1.2rem;
    line-height: 1.8;
    color: rgba(255, 255, 255, 0.9);
    max-width: 600px;
    margin-bottom: 2rem;
  }

  .banner-image-wrapper {
    flex: 1;
    position: relative;
    padding: 2rem;
  }

  .banner-image {
    position: relative;
    z-index: 2;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  }

  .banner-image img {
    width: 100%;
    height: 600px;
    object-fit: cover;
    transform: scale(1.05);
    transition: transform 0.6s ease;
  }

  .banner-image:hover img {
    transform: scale(1);
  }

  .image-decoration {
    position: absolute;
    width: 150px;
    height: 150px;
    border: 2px solid rgba(255, 255, 255, 0.1);
    z-index: 1;
  }

  .top-right {
    top: 0;
    right: 0;
    border-radius: 0 20px 0 20px;
  }

  .bottom-left {
    bottom: 0;
    left: 0;
    border-radius: 20px 0 20px 0;
  }

  @media (max-width: 1200px) {
    .banner-content h1 {
      font-size: 3.5rem;
    }

    .banner-image img {
      height: 500px;
    }
  }

  @media (max-width: 992px) {
    .room-banner {
      padding: 4rem 0;
    }

    .banner-wrapper {
      flex-direction: column;
      gap: 3rem;
    }

    .banner-content {
      text-align: center;
    }

    .title-wrapper {
      margin-bottom: 2rem;
    }

    .banner-content h1 {
      font-size: 3rem;
    }

    .banner-content p {
      margin: 0 auto;
    }

    .banner-image img {
      height: 400px;
    }

    .image-decoration {
      width: 100px;
      height: 100px;
    }
  }

  @media (max-width: 768px) {
    .room-banner {
      padding: 3rem 0;
    }

    .banner-content h1 {
      font-size: 2.5rem;
    }

    .subtitle {
      font-size: 0.9rem;
      letter-spacing: 2px;
    }

    .banner-content p {
      font-size: 1.1rem;
    }

    .banner-image img {
      height: 300px;
    }
  }
  </style>