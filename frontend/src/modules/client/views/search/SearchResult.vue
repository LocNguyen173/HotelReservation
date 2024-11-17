<template>
    <div class="search-results-page">
      <!-- Loading Overlay -->
      <div v-if="loading" class="loading-overlay">
        <div class="spinner"></div>
        <p>Đang tìm kiếm phòng...</p>
      </div>
  
      <!-- Header Summary -->
      <div class="search-header">
        <div class="container">
          <div class="search-summary">
            <h1>Kết quả tìm kiếm</h1>
            <div class="search-criteria">
              <div class="criteria-group">
                <div class="criteria-item">
                  <div class="criteria-icon">
                    <i class="fas fa-calendar-check"></i>
                  </div>
                  <div class="criteria-details">
                    <label>Nhận phòng</label>
                    <p>{{ formatDate(searchParams?.check_in) }}</p>
                  </div>
                </div>

                <div class="criteria-divider">
                  <i class="fas fa-arrow-right"></i>
                </div>

                <div class="criteria-item">
                  <div class="criteria-icon">
                    <i class="fas fa-calendar-times"></i>
                  </div>
                  <div class="criteria-details">
                    <label>Trả phòng</label>
                    <p>{{ formatDate(searchParams?.check_out) }}</p>
                  </div>
                </div>
              </div>

              <div class="criteria-item guests">
                <div class="criteria-icon">
                  <i class="fas fa-users"></i>
                </div>
                <div class="criteria-details">
                  <label>Số khách</label>
                  <p>{{ searchParams?.guests }} người</p>
                </div>
              </div>

              <button class="btn-modify">
                <i class="fas fa-sliders-h"></i>
                <span>Thay đổi tìm kiếm</span>
              </button>
            </div>
          </div>
        </div>
      </div>
  
      <!-- Filters Bar -->
      <div class="filters-bar">
        <div class="container">
          <div class="filters-wrapper">
            <div class="found-rooms">
              Tìm thấy <strong>{{ rooms.length }}</strong> kết quả phù hợp
            </div>
            <div class="filters">
              <div class="filter-group">
                <label>Sắp xếp:</label>
                <select v-model="sortBy" class="filter-select">
                  <option value="price-asc">Giá thấp đến cao</option>
                  <option value="price-desc">Giá cao đến thấp</option>
                  <option value="capacity">Sức chứa</option>
                </select>
              </div>
              <div class="filter-group">
                <label>Mức giá:</label>
                <select v-model="priceRange" class="filter-select">
                  <option value="all">Tất cả mức giá</option>
                  <option value="0-1000000">Dưới 1 triệu</option>
                  <option value="1000000-2000000">1 - 2 triệu</option>
                  <option value="2000000+">Trên 2 triệu</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
  
      <!-- Results Content -->
      <div class="search-content">
        <div class="container">
          <!-- No Results -->
          <div v-if="!filteredRooms.length" class="no-results">
            <div class="no-results-content">
              <i class="fas fa-search no-results-icon"></i>
              <h2>Không tìm thấy phòng phù hợp</h2>
              <p>Vui lòng thử lại với tiêu chí tìm kiếm khác</p>
              <button class="btn-primary" @click="modifySearch">
                Tìm kiếm lại
              </button>
            </div>
          </div>
  
          <!-- Results Grid -->
          <div v-else class="results-grid">
            <div 
              v-for="room in filteredRooms" 
              :key="room.room_type_id"
              class="room-card"
            >
              <div class="room-image">
                <img :src="room.images[0] || '/images/room-default.jpg'" :alt="room.type_name">
                <div v-if="room.promotion" class="room-tag promotion">
                  <i class="fas fa-tag"></i> Khuyến mãi
                </div>
                <div v-if="room.availableRoomsCount <= 3" class="room-tag warning">
                  Chỉ còn {{ room.availableRoomsCount }} phòng!
                </div>
              </div>
              
              <div class="room-content">
                <div class="room-info">
                  <h3>{{ room.type_name }}</h3>
                  <div class="room-features">
                    <span><i class="fas fa-user-friends"></i> {{ room.capacity }} người</span>
                    <span><i class="fas fa-expand"></i> {{ room.room_size }}m²</span>
                  </div>
                  <div class="room-amenities">
                    <span v-for="amenity in room.amenities" :key="amenity">
                      <i :class="getAmenityIcon(amenity)" :title="amenity"></i>
                    </span>
                  </div>
                </div>
                
                <div class="room-booking">
                  <div class="price-info">
                    <div class="price">{{ formatPrice(room.base_price) }}₫</div>
                    <div class="price-note">/đêm</div>
                  </div>
                  <div class="booking-actions">
                    <button class="btn-details" @click="viewRoomDetails(room)">
                      Xem chi tiết
                    </button>
                    <button class="btn-book" @click="bookRoom(room)">
                      Đặt ngay
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import axios from 'axios';
  
  export default {
    name: 'SearchResult',
    
    data() {
      return {
        rooms: [],
        searchParams: null,
        sortBy: 'price-asc',
        priceRange: 'all',
        loading: false,
        amenityIcons: {
          wifi: 'fas fa-wifi',
          tv: 'fas fa-tv',
          ac: 'fas fa-snowflake',
          minibar: 'fas fa-glass-martini',
          safe: 'fas fa-vault',
          bathroom: 'fas fa-bath',
          workspace: 'fas fa-desk'
        }
      };
    },
  
    computed: {
      filteredRooms() {
        let result = [...this.rooms];
        
        // Filter by price range
        if (this.priceRange !== 'all') {
          const [min, max] = this.priceRange.split('-').map(Number);
          result = result.filter(room => {
            if (max) {
              return room.base_price >= min && room.base_price < max;
            }
            return room.base_price >= min;
          });
        }
  
        // Sort rooms
        switch (this.sortBy) {
          case 'price-asc':
            result.sort((a, b) => a.base_price - b.base_price);
            break;
          case 'price-desc':
            result.sort((a, b) => b.base_price - a.base_price);
            break;
          case 'capacity':
            result.sort((a, b) => b.capacity - a.capacity);
            break;
        }
  
        return result;
      }
    },
  
    methods: {
      formatDate(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('vi-VN', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });
      },
  
      formatPrice(price) {
        return new Intl.NumberFormat('vi-VN', {
          style: 'currency',
          currency: 'VND'
        }).format(price);
      },
  
      async searchRooms() {
        this.loading = true;
        try {
          const response = await axios.get('/api/customer/search-rooms', {
            baseURL: 'http://localhost:3000',
            params: {
              check_in_date: this.searchParams.check_in,
              check_out_date: this.searchParams.check_out,
              guests: this.searchParams.guests
            }
          });
  
          console.log('Search response:', response.data); // Debug log
  
          if (response.data.success) {
            this.rooms = response.data.data;
            localStorage.setItem('searchResults', JSON.stringify(response.data.data));
          } else {
            this.$toast.error(response.data.message || 'Không tìm thấy phòng phù hợp');
          }
        } catch (error) {
          console.error('Lỗi khi tìm kiếm phòng:', error);
          this.$toast.error('Đã có lỗi xảy ra khi tìm kiếm phòng');
        } finally {
          this.loading = false;
        }
      },
  
      modifySearch() {
        this.$router.push('/');
      },
  
      viewRoomDetails(room) {
        this.$router.push(`/rooms/types/${room.room_type_id}`);
      },
  
      bookRoom(room) {
        if (!room.room_type_id) {
          this.$toast.error('Không thể đặt phòng này');
          return;
        }
        
        this.$router.push({
          name: 'RoomTypeDetail', // Sửa lại route name
          params: { type_id: room.room_type_id },
          query: this.searchParams
        });
      },
  
      getAmenityIcon(amenity) {
        return this.amenityIcons[amenity.toLowerCase()] || 'fas fa-check';
      }
    },
  
    async created() {
      try {
        const { check_in, check_out, guests } = this.$route.query;
        if (!check_in || !check_out || !guests) {
          this.$router.push('/');
          return;
        }
  
        this.searchParams = { check_in, check_out, guests };
        this.loading = true;
  
        const searchResults = localStorage.getItem('searchResults');
        if (searchResults) {
          this.rooms = JSON.parse(searchResults);
        } else {
          await this.searchRooms();
        }
      } catch (error) {
        console.error('Error in created:', error);
        this.$toast.error('Đã có lỗi xảy ra');
      } finally {
        this.loading = false;
      }
    }
  };
  </script>
  
  <style scoped>
  .search-results-page {
    background: #f5f5f5;
  }
  
  .search-header {
    background: linear-gradient(to right, #1a237e, #0d47a1);
    padding: 40px 0;
    color: white;
    margin-top: 80px;
  }
  
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
  }
  
  .search-summary {
    width: 100%;
  }
  
  .search-summary h1 {
    font-size: 2.2rem;
    font-weight: 800;
    margin-bottom: 25px;
    color: white;
  }
  
  .search-criteria {
    display: flex;
    align-items: center;
    gap: 20px;
    flex-wrap: wrap;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-radius: 16px;
    padding: 20px;
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
  
  .criteria-item {
    background: rgba(255, 255, 255, 0.1);
    padding: 15px 20px;
    border-radius: 12px;
    backdrop-filter: blur(5px);
    display: flex;
    align-items: center;
    gap: 10px;
  }
  
  .criteria-item i {
    font-size: 24px;
  }
  
  .criteria-details label {
    font-size: 0.9rem;
    opacity: 0.8;
  }
  
  .criteria-details p {
    margin: 0;
    font-weight: 500;
  }
  
  .btn-modify {
    background: #3b82f6;
    padding: 12px 24px;
    border-radius: 8px;
    font-weight: 600;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    border: none;
    color: white;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .btn-modify:hover {
    background: rgba(255, 255, 255, 0.3);
  }
  
  .filters-bar {
    background: white;
    padding: 15px 0;
    position: sticky;
    top: 80px;
    z-index: 90;
    box-shadow: 0 4px 12px rgba(0,0,0,0.05);
  }
  
  .filters-wrapper {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .filter-select {
    background: #f8fafc;
    padding: 10px 16px;
    border: 2px solid #e2e8f0;
    border-radius: 8px;
    font-weight: 500;
    transition: all 0.2s ease;
  }
  
  .search-content {
    padding: 30px 0;
    min-height: calc(100vh - 80px - 200px);
  }
  
  .results-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 30px;
  }
  
  .room-card {
    border-radius: 16px;
    background: white;
    box-shadow: 0 4px 20px rgba(0,0,0,0.08);
    overflow: hidden;
    transition: all 0.3s ease;
  }
  
  .room-card:hover {
    transform: translateY(-5px);
  }
  
  .room-image {
    position: relative;
    height: 250px;
    overflow: hidden;
  }
  
  .room-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }
  
  .room-card:hover .room-image img {
    transform: scale(1.05);
  }
  
  .room-tag {
    position: absolute;
    padding: 8px 16px;
    border-radius: 20px;
    font-size: 0.9rem;
    font-weight: 600;
    letter-spacing: 0.5px;
  }
  
  .room-tag.promotion {
    top: 10px;
    right: 10px;
    background: linear-gradient(135deg, #dc2626 0%, #ef4444 100%);
    color: white;
  }
  
  .room-tag.warning {
    bottom: 10px;
    left: 10px;
    background: linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%);
    color: white;
  }
  
  .room-content {
    padding: 25px;
  }
  
  .room-features {
    display: flex;
    gap: 15px;
    margin: 10px 0;
    color: #666;
  }
  
  .room-amenities {
    display: flex;
    gap: 15px;
    margin-top: 15px;
    color: #1e3a8a;
  }
  
  .price-info {
    margin: 15px 0;
  }
  
  .price {
    font-size: 1.5rem;
    font-weight: bold;
    color: #1e3a8a;
  }
  
  .price-note {
    font-size: 0.9rem;
    color: #666;
  }
  
  .booking-actions {
    display: flex;
    gap: 10px;
    margin-top: 20px;
  }
  
  .btn-details, .btn-book {
    padding: 12px 24px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .btn-details {
    background: #f1f5f9;
    font-weight: 600;
    color: #1e293b;
  }
  
  .btn-book {
    background: linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%);
    font-weight: 600;
    color: white;
    box-shadow: 0 4px 6px rgba(37, 99, 235, 0.2);
  }
  
  .btn-details:hover, .btn-book:hover {
    opacity: 0.9;
  }
  
  /* Responsive styles */
  @media (max-width: 768px) {
    .search-header {
      margin-top: 60px;
      padding: 30px 0;
    }
  
    .search-summary h1 {
      font-size: 1.8rem;
    }
  
    .search-criteria {
      flex-direction: column;
      gap: 15px;
    }
  
    .criteria-group {
      width: 100%;
    }
  }
  
  .loading-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255, 255, 255, 0.95);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 1000;
  }
  
  .spinner {
    width: 60px;
    height: 60px;
    border-width: 4px;
    border-top-color: #2563eb;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin-bottom: 1rem;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  
  .no-results {
    text-align: center;
    padding: 60px 20px;
  }
  
  .no-results-icon {
    font-size: 4rem;
    color: #94a3b8;
    margin-bottom: 20px;
  }
  
  .no-results h2 {
    font-size: 2rem;
    color: #1e293b;
    margin-bottom: 15px;
  }
  
  .no-results p {
    color: #64748b;
    margin-bottom: 30px;
  }
  </style>