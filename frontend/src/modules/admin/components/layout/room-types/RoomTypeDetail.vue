<template>
  <ModalLayout
    v-if="isVisible"
    title="Chi tiết loại phòng"
    @close="hide"
  >
    <div v-if="roomType" class="room-type-detail">
      <div class="basic-info mb-4">
        <h5 class="section-title mb-3">Thông tin cơ bản</h5>
        <div class="row">
          <div class="col-md-6">
            <div class="info-item">
              <label class="info-label">Tên loại phòng:</label>
              <span class="info-value">{{ roomType.type_name }}</span>
            </div>
            <div class="info-item">
              <label class="info-label">Giá cơ bản:</label>
              <span class="info-value">{{ formatPrice(roomType.base_price) }}</span>
            </div>
          </div>
          <div class="col-md-6">
            <div class="info-item">
              <label class="info-label">Sức chứa:</label>
              <span class="info-value">{{ roomType.capacity }} người</span>
            </div>
          </div>
        </div>
      </div>

      <div class="description mb-4">
        <h6 class="section-title mb-3">Mô tả</h6>
        <p class="description-text">{{ roomType.description || 'Chưa có mô tả' }}</p>
      </div>

      <div class="amenities">
        <h6 class="section-title mb-3">Tiện nghi</h6>
        <div class="amenities-grid">
          <div v-for="(amenities, category) in groupedAmenities" 
               :key="category" 
               class="amenity-category mb-3">
            <h6 class="category-title">
              <i :class="getCategoryIcon(category)" class="me-2"></i>
              {{ category }}
            </h6>
            <ul class="list-unstyled">
              <li v-for="amenity in amenities" 
                  :key="amenity.amenity_id"
                  class="amenity-item">
                <i :class="getAmenityIcon(amenity.amenity_name)" class="me-2"></i>
                {{ amenity.amenity_name }}
                <span class="text-muted ms-2">: {{ amenity.description }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="text-center py-5">
      <div class="spinner-border" role="status">
        <span class="visually-hidden">Đang tải...</span>
      </div>
    </div>

    <template #footer>
      <button type="button" class="btn btn-secondary" @click="hide">Đóng</button>
    </template>
  </ModalLayout>
</template>

<script>
import roomApi from '../../../api/room.api'
import ModalLayout from '../../shared/ModalLayout.vue'

export default {
  name: 'RoomTypeDetail',
  components: {
    ModalLayout
  },
  props: {
    roomTypeId: {
      type: [Number, String],
      required: true
    }
  },
  data() {
    return {
      roomType: null,
      isVisible: false
    }
  },
  computed: {
    groupedAmenities() {
      if (!this.roomType?.amenities) return {}
      
      // Sắp xếp các tiện nghi theo thứ tự category
      const categoryOrder = [
        'Tiện nghi cơ bản',
        'Tiện nghi cao cấp',
        'Tiện nghi gia đình',
        'Tiện nghi đặc biệt'
      ]
      
      // Nhóm tiện nghi theo category
      const grouped = this.roomType.amenities.reduce((acc, amenity) => {
        const category = amenity.category
        if (!acc[category]) {
          acc[category] = []
        }
        acc[category].push(amenity)
        return acc
      }, {})

      // Sắp xếp các category theo thứ tự đã định nghĩa
      return Object.keys(grouped)
        .sort((a, b) => categoryOrder.indexOf(a) - categoryOrder.indexOf(b))
        .reduce((acc, key) => {
          // Sắp xếp các tiện nghi trong mỗi category theo ID
          acc[key] = grouped[key].sort((a, b) => a.amenity_id - b.amenity_id)
          return acc
        }, {})
    }
  },
  methods: {
    formatPrice(price) {
      return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
      }).format(price)
    },
    getCategoryIcon(category) {
      const icons = {
        'Tiện nghi cơ bản': 'fas fa-concierge-bell',
        'Tiện nghi cao cấp': 'fas fa-star',
        'Tiện nghi gia đình': 'fas fa-home',
        'Tiện nghi đặc biệt': 'fas fa-gem'
      }
      return icons[category] || 'fas fa-check'
    },
    getAmenityIcon(amenityName) {
      const icons = {
        'Wifi': 'fas fa-wifi',
        'TV': 'fas fa-tv',
        'Smart TV': 'fas fa-tv',
        'Air Conditioning': 'fas fa-snowflake',
        'Premium AC': 'fas fa-snowflake',
        'Basic Toiletries': 'fas fa-toilet',
        'Premium Toiletries': 'fas fa-toilet',
        'Work Desk': 'fas fa-desktop',
        'Mini Fridge': 'fas fa-refrigerator',
        'Mini Bar': 'fas fa-glass-martini',
        'Bathtub': 'fas fa-bath',
        'Coffee Machine': 'fas fa-coffee',
        'Safe Box': 'fas fa-lock',
        'Balcony': 'fas fa-door-open',
        'Kitchen': 'fas fa-utensils',
        'Dining Area': 'fas fa-utensils',
        'Kids Corner': 'fas fa-child',
        'Washing Machine': 'fas fa-tshirt',
        'Multiple Bathrooms': 'fas fa-toilet',
        'Home Theater': 'fas fa-film',
        'Wine Cellar': 'fas fa-wine-glass',
        'Jacuzzi': 'fas fa-hot-tub',
        'Private Gym': 'fas fa-dumbbell',
        'Sauna Room': 'fas fa-hot-tub',
        'Panoramic View': 'fas fa-mountain',
        'Butler Service': 'fas fa-concierge-bell'
      }
      return icons[amenityName] || 'fas fa-check'
    },
    async fetchRoomTypeDetail() {
      try {
        const response = await roomApi.getRoomTypeById(this.roomTypeId)
        this.roomType = response.data
      } catch (error) {
        console.error('Lỗi khi lấy chi tiết loại phòng:', error)
      }
    },
    show() {
      this.isVisible = true
      this.fetchRoomTypeDetail()
    },
    hide() {
      this.isVisible = false
      this.roomType = null
    }
  }
}
</script>

<style scoped>
.room-type-detail {
  width: 700px;
  max-width: 90vw;
}

.info-item {
  margin-bottom: 1rem;
}

.info-label {
  font-weight: 600;
  color: var(--text-secondary);
  display: block;
  margin-bottom: 0.25rem;
}

.info-value {
  color: var(--text-primary);
}

.section-title {
  color: var(--text-secondary);
  font-weight: 600;
  font-size: 1.1rem;
  margin-bottom: 1rem;
}

.description-text {
  color: var(--text-primary);
  line-height: 1.5;
}

.amenities-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
}

.amenity-category {
  background: var(--bg-secondary);
  padding: 1.25rem;
  border-radius: 8px;
  border: 1px solid var(--border-color);
}

.category-title {
  color: var(--text-primary);
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
}

.category-title i {
  margin-right: 0.5rem;
  color: var(--text-secondary);
}

.amenity-item {
  padding: 0.75rem;
  margin-bottom: 0.5rem;
  border-radius: 6px;
  background: var(--bg-primary);
  display: flex;
  align-items: center;
  transition: background-color 0.2s ease;
}

.amenity-item:hover {
  background: var(--hover-bg);
}

.amenity-item i {
  width: 20px;
  text-align: center;
  margin-right: 0.75rem;
  color: var(--text-secondary);
}

.text-muted {
  color: var(--text-muted) !important;
}

:deep(.modal-body) {
  max-height: calc(90vh - 120px);
  overflow-y: auto;
}

:deep(.modal-body)::-webkit-scrollbar {
  width: 8px;
}

:deep(.modal-body)::-webkit-scrollbar-track {
  background: var(--scrollbar-track-bg);
  border-radius: 4px;
}

:deep(.modal-body)::-webkit-scrollbar-thumb {
  background: var(--scrollbar-thumb-bg);
  border-radius: 4px;
}

:deep(.modal-body)::-webkit-scrollbar-thumb:hover {
  background: var(--scrollbar-thumb-hover-bg);
}
</style>
