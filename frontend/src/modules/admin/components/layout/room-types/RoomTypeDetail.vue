<template>
  <div class="modal fade" ref="modal" tabindex="-1">
    <div class="modal-dialog modal-lg">
      <div class="modal-content">
        <div class="modal-header">
          <h4 class="modal-title">Chi tiết loại phòng</h4>
          <button type="button" class="btn-close" @click="hide"></button>
        </div>
        
        <div class="modal-body" v-if="roomType">
          <div class="room-info">
            <div class="basic-info mb-4">
              <h5 class="text-muted mb-3">Thông tin cơ bản</h5>
              <div class="row">
                <div class="col-md-6">
                  <div class="info-item">
                    <label>Tên loại phòng:</label>
                    <span>{{ roomType.type_name }}</span>
                  </div>
                  <div class="info-item">
                    <label>Giá cơ bản:</label>
                    <span>{{ formatPrice(roomType.base_price) }}</span>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="info-item">
                    <label>Sức chứa:</label>
                    <span>{{ roomType.capacity }} người</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="description mb-4">
              <h6 class="text-muted mb-3">Mô tả</h6>
              <p>{{ roomType.description || 'Chưa có mô tả' }}</p>
            </div>

            <div class="amenities">
              <h6 class="text-muted mb-3">Tiện nghi</h6>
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
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" @click="hide">Đóng</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import roomApi from '../../../api/room.api'
import { Modal } from 'bootstrap'

export default {
  name: 'RoomTypeDetail',
  props: {
    roomTypeId: {
      type: [Number, String],
      required: true
    }
  },
  data() {
    return {
      modal: null,
      roomType: null
    }
  },
  mounted() {
    this.modal = new Modal(this.$refs.modal)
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
      this.modal.show()
      this.fetchRoomTypeDetail()
    },
    hide() {
      this.modal.hide()
    }
  }
}
</script>

<style scoped>
.modal {
  background-color: rgba(0, 0, 0, 0.5);
}

.info-item {
  margin-bottom: 1rem;
}

.info-item label {
  font-weight: 600;
  color: #6c757d;
  display: block;
  margin-bottom: 0.25rem;
}

.amenity-category {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 8px;
}

.category-title {
  color: #495057;
  margin-bottom: 1rem;
}

.amenity-item {
  margin-bottom: 0.5rem;
  color: #6c757d;
  display: flex;
  align-items: center;
}

.amenity-item i {
  width: 20px;
  text-align: center;
  margin-right: 8px;
}

.text-muted {
  color: #6c757d;
}
</style>
