<template>
  <div class="services-page">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="overlay"></div>
      <div class="container">
        <h1>Dịch Vụ Của Chúng Tôi</h1>
        <p>Trải nghiệm dịch vụ đẳng cấp 5 sao tại Sheraton</p>
      </div>
    </section>

    <!-- Services Grid -->
    <section class="services-section">
      <div class="container">
        <div class="services-grid">
          <div v-for="service in services" 
               :key="service.service_id" 
               class="service-card">
            <div class="service-image">
              <!-- Thêm ảnh tương ứng cho từng dịch vụ -->
              <img :src="getServiceImage(service.service_name)" 
                   :alt="service.service_name"
                   @error="handleImageError">
              <div class="service-overlay">
                <button 
                  class="book-btn"
                  @click="bookService(service)"
                  :disabled="!isLoggedIn"
                >
                  {{ isLoggedIn ? 'Đặt Ngay' : 'Đăng nhập để đặt' }}
                </button>
              </div>
            </div>
            <div class="service-content">
              <h3>{{ service.service_name }}</h3>
              <p>{{ service.description }}</p>
              <div class="price-tag">
                {{ formatPrice(service.price) }} VNĐ
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'ServicesList',
  data() {
    return {
      services: [],
      loading: true,
      error: null,
      isLoggedIn: false,
      selectedCategory: 'all',
      categories: [
        { id: 'all', name: 'Tất cả' },
        { id: 'service1', name: 'Dịch vụ 1' },
        { id: 'service2', name: 'Dịch vụ 2' }
      ]
    };
  },

  computed: {
    filteredServices() {
      return this.selectedCategory === 'all' 
        ? this.services 
        : this.services.filter(s => s.category === this.selectedCategory);
    }
  },

  async created() {
    await this.fetchServices();
    this.checkAuthStatus();
  },

  methods: {
    async fetchServices() {
      this.loading = true;
      this.error = null;
      
      try {
        const response = await axios.get('/api/customer/services/allServices', {
          baseURL: 'http://localhost:3000'
        });
        
        console.log('API Response:', response.data);

        if (response.data.success) {
          this.services = response.data.data;
        } else {
          this.error = response.data.message || 'Không thể tải danh sách dịch vụ';
        }
      } catch (error) {
        console.error('Error:', error);
        this.error = 'Không thể kết nối đến server';
      } finally {
        this.loading = false;
      }
    },

    checkAuthStatus() {
      const token = localStorage.getItem('token');
      this.isLoggedIn = !!token;
    },

    formatPrice(price) {
      return new Intl.NumberFormat('vi-VN').format(price);
    },

    handleImageError(e) {
      e.target.src = '/images/services/default.jpg';
    },

    bookService(service) {
      if (!this.isLoggedIn) {
        this.$router.push('/login');
        return;
      }
      // Implement booking logic
    },

    filterByCategory: debounce(function(categoryId) {
      this.selectedCategory = categoryId;
    }, 300),

    getServiceImage(serviceName) {
      // Map dịch vụ với ảnh tương ứng
      const imageMap = {
        'Airport Transfer': '/images/services/1.jpg',
        'Buffet Sáng': '/images/services/2.jpg',
        'Car Rental - Sedan': '/images/services/4.jfif',
        'Car Rental - SUV': '/images/services/4.jfif',
        'Dry Cleaning': '/images/services/5.jpg',
        'Gym Access': '/images/services/6.jpg',
        'Mini Bar': '/images/services/7.jpg',
        'Room Service': '/images/services/7.webp',
        'Spa': '/images/services/9.jpeg',
        'Laundry': '/images/services/10.jpg',
      };
      return imageMap[serviceName] || '/images/services/default.jpg';
    }
  }
};

function debounce(fn, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(this, args), delay);
  };
}
</script>

<style scoped>
.services-page {
  padding-top: 80px;
}

.hero-section {
  position: relative;
  height: 300px;
  background: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), 
              url('https://images.unsplash.com/photo-1566073771259-6a8506099945') center/cover;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: white;
  margin-top: -80px;
  padding-top: 80px;
}

.services-section {
  padding: 4rem 0;
  background: #f8f9fa;
}

.filter-tabs {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 3rem;
}

.tab-btn {
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 30px;
  background: white;
  color: #1a237e;
  font-weight: 500;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.tab-btn.active {
  background: #1a237e;
  color: white;
  transform: translateY(-2px);
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  padding: 2rem;
}

.service-card {
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  transition: transform 0.3s ease;
}

.service-card:hover {
  transform: translateY(-5px);
}

.service-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.service-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.service-card:hover .service-image img {
  transform: scale(1.1);
}

.service-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.service-card:hover .service-overlay {
  opacity: 1;
}

.service-content {
  padding: 1.5rem;
}

.service-content h3 {
  color: #1a237e;
  margin-bottom: 0.5rem;
  font-size: 1.25rem;
}

.service-content p {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.price-tag {
  color: #1e88e5;
  font-size: 1.25rem;
  font-weight: bold;
}

.book-btn {
  padding: 0.8rem 1.5rem;
  background: #1a237e;
  color: white;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.book-btn:hover:not(:disabled) {
  background: #283593;
  transform: scale(1.05);
}

@media (max-width: 768px) {
  .filter-tabs {
    flex-wrap: wrap;
  }
  
  .services-grid {
    grid-template-columns: 1fr;
  }

  .services-page {
    padding-top: 60px;
  }
  
  .hero-section {
    margin-top: -60px;
    padding-top: 60px;
  }
}
</style>
