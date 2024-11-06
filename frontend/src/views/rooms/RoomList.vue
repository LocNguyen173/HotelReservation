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
        <section class="room-category">
          <h4 class="category-title">Phòng Tiêu Chuẩn</h4>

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
          <h4 class="category-title">Phòng Cao Cấp</h4>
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
          <h4 class="category-title">Phòng Penthouse</h4>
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
          <h4 class="category-title">Phòng Gia Đình</h4>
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
  </style>

  <script>
  export default {
    data() {
      return {
        filterOffsetTop: 0,
        headerHeight: 80,
        isMobile: false
      }
    },
    mounted() {
      this.checkMobile();
      window.addEventListener('resize', this.checkMobile);
      // Chỉ thêm scroll listener nếu không phải mobile
      if (!this.isMobile) {
        window.addEventListener('scroll', this.handleScroll);
        this.$nextTick(() => {
          this.filterOffsetTop = this.$refs.filterSection.getBoundingClientRect().top + window.scrollY;
        });
      }
    },
    beforeDestroy() {
      window.removeEventListener('scroll', this.handleScroll);
      window.removeEventListener('resize', this.checkMobile);
    },
    methods: {
      checkMobile() {
        this.isMobile = window.innerWidth <= 768;
        // Nếu chuyển sang mobile, remove sticky class
        if (this.isMobile) {
          const filterSection = this.$refs.filterSection;
          filterSection?.classList.remove('sticky');
        }
      },
      handleScroll() {
        if (this.isMobile) return; // Không xử lý scroll trên mobile
        
        const filterSection = this.$refs.filterSection;
        if (window.scrollY >= (this.filterOffsetTop - this.headerHeight)) {
          filterSection.classList.add('sticky');
        } else {
          filterSection.classList.remove('sticky');
        }
      }
    }
  }
  </script>