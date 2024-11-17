<template>
  <div class="home-container">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="overlay"></div>
      <div class="container h-100">
        <div class="row h-100 align-items-center">
          <div class="col-lg-8 offset-lg-3 text-center text-white hero-content">
            <div class="welcome-text">
              <h1 class="main-title">Sheraton Hotel</h1>
              <p class="hero-subtitle">Trải nghiệm sự thoải mái và sang trọng</p>
              <router-link
                to="/rooms"
                class="btn btn-book"
              >
                Đặt phòng ngay <i class="fas fa-arrow-right ms-2"></i>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Search Box -->
    <div
      id="search-container"
      class="search-container"
    >
      <div class="container">
        <div class="search-box">
          <div class="row g-4">
            <div class="col-md-3">
              <div class="search-item">
                <label><i class="far fa-calendar-alt"></i> Check In</label>
                <input 
                  type="date" 
                  class="form-control"
                  v-model="searchParams.checkInDate"
                  :min="today"
                >
              </div>
            </div>
            <div class="col-md-3">
              <div class="search-item">
                <label><i class="far fa-calendar-alt"></i> Check Out</label>
                <input 
                  type="date" 
                  class="form-control"
                  v-model="searchParams.checkOutDate"
                  :min="searchParams.checkInDate"
                >
              </div>
            </div>
            <div class="col-md-3">
              <div class="search-item">
                <label><i class="fas fa-user"></i> Số người</label>
                <select 
                  class="form-select"
                  v-model="searchParams.guests"
                >
                  <option value="1">1 Người</option>
                  <option value="2">2 Người</option>
                  <option value="3">3 Người</option>
                  <option value="4">4+ Người</option>
                </select>
              </div>
            </div>
            <div class="col-md-3">
              <div class="search-item">
                <button 
                  class="btn btn-search w-100"
                  @click="searchRooms"
                  :disabled="!isValidSearch"
                >
                  <i class="fas fa-search me-2"></i>Tìm phòng
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Features Section -->
    <section class="features-section">
      <div class="container">
        <div class="row g-4">
          <div class="col-md-4">
            <div class="feature-card">
              <i class="fas fa-spa"></i>
              <h3>Spa & Wellness</h3>
              <p>Thư giãn với dịch vụ spa cao cấp</p>
            </div>
          </div>
          <div class="col-md-4">
            <div class="feature-card">
              <i class="fas fa-utensils"></i>
              <h3>Fine Dining</h3>
              <p>Trải nghiệm ẩm thực đẳng cấp</p>
            </div>
          </div>
          <div class="col-md-4">
            <div class="feature-card">
              <i class="fas fa-swimming-pool"></i>
              <h3>Infinity Pool</h3>
              <p>Bể bơi vô cực view toàn thành phố</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section class="about-section">
      <div class="container">
        <div class="row align-items-center">
          <!-- Ảnh bên trái -->
          <div class="col-lg-6">
            <div class="about-image">
              <img src="@/shared/assets/images/hotel.jpg" alt="Sheraton Hotel" class="img-fluid rounded shadow">
            </div>
          </div>
          
          <!-- Nội dung bên phải -->
          <div class="col-lg-6">
            <div class="about-content">
              <h2 class="section-title">Về Sheraton Hotel</h2>
              <p class="section-subtitle">Biểu tượng của sự sang trọng từ năm 1937</p>
              <p class="about-text">
                Sheraton Hotel là thương hiệu khách sạn 5 sao quốc tế thuộc tập đoàn Marriott International, với hơn 85 năm kinh nghiệm trong ngành khách sạn cao cấp. Tọa lạc tại vị trí đắc địa trong trung tâm thành phố, chúng tôi tự hào mang đến trải nghiệm lưu trú đẳng cấp cùng dịch vụ chu đáo, chuyên nghiệp.
              </p>

              <!-- Danh sách tính năng -->
              <div class="about-features">
                <div class="feature-item">
                  <i class="fas fa-check-circle"></i>
                  <span>Hơn 435 khách sạn trên 70 quốc gia</span>
                </div>
                <div class="feature-item">
                  <i class="fas fa-check-circle"></i>
                  <span>Phòng nghỉ sang trọng với thiết kế hiện đại</span>
                </div>
                <div class="feature-item">
                  <i class="fas fa-check-circle"></i>
                  <span>Nhà hàng fine-dining đẳng cấp quốc tế</span>
                </div>
                <div class="feature-item">
                  <i class="fas fa-check-circle"></i>
                  <span>Trung tâm hội nghị & sự kiện quy mô lớn</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Grid tiện nghi - Đã di chuyển xuống và nằm trên 1 hàng -->
        <div class="facilities-grid">
          <div class="facility-item">
            <i class="fas fa-bed"></i>
            <h4>Phòng Nghỉ</h4>
            <p>250+ phòng & suite</p>
          </div>
          <div class="facility-item">
            <i class="fas fa-wifi"></i>
            <h4>Kết Nối</h4>
            <p>Wi-Fi tốc độ cao</p>
          </div>
          <div class="facility-item">
            <i class="fas fa-concierge-bell"></i>
            <h4>Dịch Vụ</h4>
            <p>24/7 concierge</p>
          </div>
          <div class="facility-item">
            <i class="fas fa-car"></i>
            <h4>Đưa Đón</h4>
            <p>Dịch vụ xe sang</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Choose Us Section -->
    <section class="why-choose-section">
      <div class="container">
        <h2 class="section-title text-center">Trải Nghiệm Sheraton</h2>
        <p class="section-subtitle text-center">Khám phá những điều tuyệt vời tại Sheraton Hotel</p>
        <div class="row g-4 mt-5">
          <div class="col-md-3">
            <div class="choose-card">
              <div class="icon-wrapper">
                <i class="fas fa-star"></i>
              </div>
              <h3>Dịch Vụ 5 Sao</h3>
              <p>Đội ngũ nhân viên chuyên nghiệp, tận tâm phục vụ 24/7</p>
            </div>
          </div>
          <div class="col-md-3">
            <div class="choose-card">
              <div class="icon-wrapper">
                <i class="fas fa-map-marker-alt"></i>
              </div>
              <h3>Vị Trí Đắc Địa</h3>
              <p>Dễ dàng tiếp cận các điểm tham quan và trung tâm thương mại</p>
            </div>
          </div>
          <div class="col-md-3">
            <div class="choose-card">
              <div class="icon-wrapper">
                <i class="fas fa-utensils"></i>
              </div>
              <h3>Ẩm Thực Đa Dạng</h3>
              <p>Trải nghiệm ẩm thực độc đáo từ các đầu bếp 5 sao</p>
            </div>
          </div>
          <div class="col-md-3">
            <div class="choose-card">
              <div class="icon-wrapper">
                <i class="fas fa-spa"></i>
              </div>
              <h3>Spa & Wellness</h3>
              <p>Thư giãn tuyệt đối với các dịch vụ spa cao cấp</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Phần Vị Trí -->
    <section class="location-section">
      <div class="container">
        <h2 class="section-title text-center">Vị Trí Của Chúng Tôi</h2>
        <p class="section-subtitle text-center">Sheraton Cần Thơ</p>
        <div class="map-container">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1964.4523491234024!2d105.77223066753444!3d10.024722889885341!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31a08833f000f11f%3A0x7eabead940802b56!2sSheraton%20Can%20Tho!5e0!3m2!1sen!2s!4v1731838463729!5m2!1sen!2s" 
            width="100%" 
            height="450" 
            style="border:0;" 
            allowfullscreen="" 
            loading="lazy" 
            referrerpolicy="no-referrer-when-downgrade">
          </iframe>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero-section {
  height: 100vh;
  background: url('/images/sheraton.png') center/cover no-repeat;
  position: relative;
  overflow: hidden;
}
.overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    to right,
    rgba(0, 0, 0, 0.1) 0%,
    rgba(0, 0, 0, 0.2) 30%,
    rgba(0, 0, 0, 0.5) 60%,
    rgba(0, 0, 0, 0.7) 100%
  );
  backdrop-filter: blur(0px);
}

.hero-section::before {
  display: none;
}

.hero-content {
  position: relative;
  z-index: 2;
  padding: 0;
  margin-right: 0;
  transform: translateY(-120px);
}

.welcome-text {
  animation: fadeInRight 1.2s ease-out;
  max-width: 700px;
  margin: 0 auto;
  padding: 0 20px;
  /* transform: translateX(30px); */
}

.main-title {
  font-family: 'Playfair Display', serif;
  font-size: 5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  text-shadow: 2px 4px 8px rgba(0, 0, 0, 0.5);
  color: #ffffff;
  letter-spacing: 2px;
  line-height: 1.2;
  position: relative;
}

.main-title::after {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 100px;
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.8), transparent);
}

.hero-subtitle {
  font-family: 'Montserrat', sans-serif;
  font-size: 1.8rem;
  font-weight: 500;
  margin-bottom: 2.5rem;
  text-shadow: 1px 2px 4px rgba(0, 0, 0, 0.5);
  letter-spacing: 1.5px;
  color: rgba(255, 255, 255, 0.9);
  animation: fadeIn 1.5s ease-out;
}

.btn-book {
  display: inline-block;
  text-decoration: none;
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
  color: white;
}

.btn-book:hover:before {
  left: 100%;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.search-container {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  transform: translateY(-20%);
  z-index: 10;
}

.search-box {
  background: rgba(255, 255, 255, 0.95);
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
}

.search-item label {
  display: block;
  margin-bottom: 8px;
  color: #333;
  font-weight: 500;
}

.search-item label i {
  margin-right: 8px;
  color: #1e3799;
}

.form-control,
.form-select {
  height: 50px;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
  transition: all 0.3s ease;
}

.form-control:focus,
.form-select:focus {
  border-color: #1e3799;
  box-shadow: 0 0 0 3px rgba(30, 55, 153, 0.1);
}

.btn-search {
  height: 50px;
  background: linear-gradient(45deg, #1e3799, #0c2461);
  color: white;
  border-radius: 8px;
  font-weight: 600;
  margin-top: 24px;
  transition: all 0.3s ease;
}

.btn-search:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(30, 55, 153, 0.3);
}

.features-section {
  padding: 120px 0 80px;
  background: #f8f9fa;
}

.feature-card {
  background: white;
  padding: 40px 30px;
  border-radius: 15px;
  text-align: center;
  transition: all 0.3s ease;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
}

.feature-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.feature-card i {
  font-size: 2.5rem;
  color: #1e3799;
  margin-bottom: 20px;
}

.feature-card h3 {
  font-size: 1.5rem;
  margin-bottom: 15px;
  color: #333;
}

.feature-card p {
  color: #666;
  line-height: 1.6;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-30px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInRight {
  from {
    opacity: 0;
    transform: translateX(30px);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@media (max-width: 768px) {
  .main-title {
    font-size: 3.2rem;
  }

  .hero-subtitle {
    font-size: 1.4rem;
    letter-spacing: 1px;
  }

  .search-container {
    position: relative;
    transform: none;
    margin-top: -50px;
  }

  .search-box {
    padding: 20px;
  }

  .features-section {
    padding: 60px 0;
  }

  .hero-content {
    transform: translateY(-60px);
  }

  .welcome-text {
    transform: none;
  }
}

@media (min-width: 769px) and (max-width: 1200px) {
  .main-title {
    font-size: 4rem;
  }

  .hero-subtitle {
    font-size: 1.6rem;
  }
}

@media (min-width: 992px) {
  .offset-lg-3 {
    margin-left: 25%;
  }
}

.btn-book-wrapper {
  text-decoration: none;
  display: inline-block;
}

.about-section {
  padding: 100px 0;
  background: #fff;
}

.section-title {
  font-size: 2.5rem;
  color: #1e3799;
  margin-bottom: 1rem;
  font-family: 'Playfair Display', serif;
}

.section-subtitle {
  color: #666;
  font-size: 1.2rem;
  margin-bottom: 2rem;
}

.about-text {
  line-height: 1.8;
  color: #444;
  margin-bottom: 2rem;
}

.about-features .feature-item {
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
}

.about-features i {
  color: #1e3799;
  margin-right: 1rem;
}

.facilities-grid {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  margin-top: 40px;
  padding: 20px 0;
}

.facility-item {
  flex: 1;
  background: #fff;
  padding: 25px 20px;
  border-radius: 12px;
  text-align: center;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
}

.facility-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.1);
}

.facility-item i {
  font-size: 2.2rem;
  color: #1e3799;
  margin-bottom: 1rem;
}

.facility-item h4 {
  font-size: 1.2rem;
  color: #333;
  margin-bottom: 0.5rem;
}

.facility-item p {
  color: #666;
  font-size: 0.9rem;
  margin: 0;
}

@media (max-width: 768px) {
  .facilities-grid {
    flex-direction: column;
    gap: 15px;
  }
  
  .facility-item {
    width: 100%;
  }
}

.why-choose-section {
  padding: 100px 0;
  background: #f8f9fa;
}

.choose-card {
  background: #fff;
  padding: 30px;
  border-radius: 10px;
  text-align: center;
  height: 100%;
  transition: all 0.3s ease;
}

.choose-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.icon-wrapper {
  width: 70px;
  height: 70px;
  background: #1e3799;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
}

.icon-wrapper i {
  font-size: 1.5rem;
  color: #fff;
}

@media (max-width: 768px) {
  .facilities-grid {
    grid-template-columns: 1fr;
  }
  
  .about-section {
    padding: 60px 0;
  }
  
  .why-choose-section {
    padding: 60px 0;
  }
}

.about-image {
  position: relative;
  overflow: hidden;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.about-image img {
  width: 100%;
  height: 400px;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.about-image:hover img {
  transform: scale(1.05);
}

.location-section {
  padding: 100px 0;
  background: #fff;
}

.map-container {
  margin-top: 3rem;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
}

@media (max-width: 768px) {
  .location-section {
    padding: 60px 0;
  }
  
  .map-container {
    margin-top: 2rem;
  }
}
</style>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      searchParams: {
        checkInDate: '',
        checkOutDate: '',
        guests: '1'
      },
      today: new Date().toISOString().split('T')[0],
      baseURL: 'http://localhost:5173'
    };
  },

  computed: {
    isValidSearch() {
      return this.searchParams.checkInDate && 
             this.searchParams.checkOutDate && 
             this.searchParams.guests;
    }
  },

  methods: {
    async searchRooms() {
      try {
        if (!this.isValidSearch) {
          this.$toast.error('Vui lòng nhập đầy đủ thông tin tìm kiếm');
          return;
        }

        const response = await axios.get('/api/customer/search-rooms', {
          baseURL: 'http://localhost:3000',
          params: {
            check_in_date: this.searchParams.checkInDate,
            check_out_date: this.searchParams.checkOutDate,
            guests: this.searchParams.guests
          }
        });

        if (response.data.success) {
          localStorage.setItem('searchResults', JSON.stringify(response.data.data));
          
          await this.$router.push({
            name: 'SearchResult',
            query: {
              check_in: this.searchParams.checkInDate,
              check_out: this.searchParams.checkOutDate,
              guests: this.searchParams.guests
            }
          });
        } else {
          this.$toast.error(response.data.message || 'Không tìm thấy phòng phù hợp');
        }
      } catch (error) {
        console.error('Lỗi khi tìm kiếm phòng:', error);
        this.$toast.error(
          error.response?.data?.message || 
          'Đã có lỗi xảy ra khi tìm kiếm phòng'
        );
      }
    }
  }
};
</script>

