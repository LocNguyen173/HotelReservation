<template>
  <div class="services-page">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="overlay"></div>
      <div class="container">
        <div class="hero-content text-center">
          <h1 class="fade-in">Dịch Vụ Của Chúng Tôi</h1>
          <p class="fade-in-delay">Trải nghiệm dịch vụ đẳng cấp 5 sao tại Sheraton</p>
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section class="services-section">
      <div class="container">
        <!-- Service Categories -->
        <div class="service-categories mb-5">
          <button 
            v-for="category in categories" 
            :key="category.id"
            :class="['category-btn', { active: selectedCategory === category.id }]"
            @click="filterByCategory(category.id)"
          >
            <i :class="category.icon"></i>
            {{ category.name }}
          </button>
        </div>

        <!-- Services Grid -->
        <div class="services-grid">
          <div v-for="service in filteredServices" 
               :key="service.service_id" 
               class="service-card">
            <div class="service-image">
              <img :src="service.image_url" :alt="service.service_name">
              <div class="service-overlay">
                <span class="price">{{ formatPrice(service.price) }} VNĐ</span>
                <button 
                  class="book-btn"
                  @click="bookService(service)"
                  :disabled="!isLoggedIn"
                >
                  <i class="fas fa-calendar-plus"></i>
                  {{ isLoggedIn ? 'Đặt Ngay' : 'Đăng nhập để đặt' }}
                </button>
              </div>
            </div>
            <div class="service-info">
              <h3>{{ service.service_name }}</h3>
              <p>{{ service.description }}</p>
              <div class="service-meta">
                <span class="duration" v-if="service.duration">
                  <i class="far fa-clock"></i> {{ service.duration }}
                </span>
                <span class="category">
                  <i class="fas fa-tag"></i> {{ getCategoryName(service.category) }}
                </span>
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
      isLoggedIn: false, // Sẽ được cập nhật từ Vuex store hoặc localStorage
      selectedCategory: null,
      categories: [
        { id: 'all', name: 'Tất cả', icon: 'fas fa-tag' },
        { id: 'category1', name: 'Dịch vụ 1', icon: 'fas fa-tag' },
        { id: 'category2', name: 'Dịch vụ 2', icon: 'fas fa-tag' }
      ]
    };
  },

  async created() {
    this.checkAuthStatus();
    await this.fetchServices();
  },

  methods: {
    checkAuthStatus() {
      const token = localStorage.getItem('token');
      this.isLoggedIn = !!token;
    },

    async fetchServices() {
      this.loading = true;
      this.error = null;
      
      try {
        const response = await axios.get('/api/customer/services/allServices', {
          baseURL: 'http://localhost:3000'
        });
        
        console.log('API Response:', response.data); // Debug log

        if (response.data.success) {
          this.services = response.data.data;
        } else {
          this.error = response.data.message || 'Không thể tải danh sách dịch vụ';
        }
      } catch (error) {
        console.error('Error fetching services:', error);
        this.error = 'Không thể kết nối đến server';
      } finally {
        this.loading = false;
      }
    },

    formatPrice(price) {
      return new Intl.NumberFormat('vi-VN').format(price);
    },

    handleImageError(e) {
      e.target.src = '/images/service-default.jpg';
    },

    async bookService(service) {
      if (!this.isLoggedIn) {
        this.$router.push('/login');
        return;
      }
      // Implement booking logic here
    },

    filterByCategory(categoryId) {
      this.selectedCategory = categoryId;
    },

    getCategoryName(categoryId) {
      const category = this.categories.find(c => c.id === categoryId);
      return category ? category.name : 'Không có';
    }
  }
};
</script>

<style scoped>
.services-section {
  padding: 80px 0;
  background: #f8f9fa;
}

.service-categories {
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 3rem;
}

.category-btn {
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 30px;
  background: white;
  color: #1a237e;
  font-weight: 500;
  transition: all 0.3s ease;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.category-btn.active {
  background: #1a237e;
  color: white;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
}

.service-card {
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 3px 15px rgba(0,0,0,0.1);
  transition: transform 0.3s ease;
}

.service-card:hover {
  transform: translateY(-5px);
}

.service-image {
  position: relative;
  height: 200px;
}

.service-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.service-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.service-card:hover .service-overlay {
  opacity: 1;
}

.service-info {
  padding: 1.5rem;
}

.service-meta {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  color: #666;
}

.book-btn {
  background: #1a237e;
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 25px;
  margin-top: 1rem;
  transition: all 0.3s ease;
}

.book-btn:hover:not(:disabled) {
  background: #283593;
  transform: scale(1.05);
}

@media (max-width: 768px) {
  .services-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  }
}
</style>
