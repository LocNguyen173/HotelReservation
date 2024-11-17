<template>
    <div class="amenity-selector">
      <div class="row">
        <div class="col-md-6">
          <div class="available-amenities">
            <h6 class="mb-3">Tiện nghi có sẵn</h6>
            <div class="amenity-list">
              <div v-for="category in groupedAvailableAmenities" :key="category.name" class="category-group">
                <h6 class="category-title">
                  <i :class="getCategoryIcon(category.name)" class="me-2"></i>
                  {{ category.name }}
                </h6>
                <draggable 
                  v-model="category.items"
                  :group="{ name: 'amenities', pull: 'clone', put: false }"
                  item-key="amenity_id"
                  class="amenity-items"
                  @start="drag=true"
                  @end="drag=false"
                >
                  <template #item="{ element }">
                    <div class="amenity-item" @click="addAmenity(element)">
                      <i :class="getAmenityIcon(element.amenity_name)" class="me-2"></i>
                      {{ element.amenity_name }}
                      <small class="text-muted ms-2">: {{ element.description }}</small>
                    </div>
                  </template>
                </draggable>
              </div>
            </div>
          </div>
        </div>
  
        <div class="col-md-6">
          <div class="selected-amenities">
            <h6 class="mb-3">Tiện nghi đã chọn</h6>
            <draggable 
              v-model="selectedAmenitiesInternal"
              group="amenities"
              item-key="amenity_id"
              class="amenity-list"
              @change="updateSelected"
            >
              <template #item="{ element }">
                <div class="amenity-item selected">
                  <i :class="getAmenityIcon(element.amenity_name)" class="me-2"></i>
                  {{ element.amenity_name }}
                  <button class="btn btn-sm btn-link text-danger" @click="removeAmenity(element)">
                    <i class="fas fa-times"></i>
                  </button>
                </div>
              </template>
            </draggable>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import draggable from 'vuedraggable'
  import { ref, computed, watch } from 'vue'
  
  export default {
    name: 'AmenitySelector',
    components: {
      draggable
    },
    props: {
      availableAmenities: {
        type: Array,
        required: true
      },
      modelValue: {
        type: Array,
        default: () => []
      }
    },
    emits: ['update:modelValue'],
    setup(props, { emit }) {
      const selectedAmenitiesInternal = ref([])
  
      // Theo dõi thay đổi từ prop
      watch(() => props.modelValue, (newVal) => {
        selectedAmenitiesInternal.value = [...newVal]
      }, { deep: true })
  
      // Nhóm tiện nghi theo danh mục
      const groupedAvailableAmenities = computed(() => {
        const grouped = props.availableAmenities.reduce((acc, amenity) => {
          if (!acc[amenity.category]) {
            acc[amenity.category] = {
              name: amenity.category,
              items: []
            }
          }
          // Chỉ thêm vào nếu chưa được chọn
          if (!selectedAmenitiesInternal.value.find(selected => selected.amenity_id === amenity.amenity_id)) {
            acc[amenity.category].items.push(amenity)
          }
          return acc
        }, {})
  
        return Object.values(grouped)
      })
  
      const getCategoryIcon = (category) => {
        const icons = {
          'Tiện nghi cơ bản': 'fas fa-concierge-bell',
          'Tiện nghi cao cấp': 'fas fa-star',
          'Tiện nghi gia đình': 'fas fa-home',
          'Tiện nghi đặc biệt': 'fas fa-gem'
        }
        return icons[category] || 'fas fa-check'
      }
  
      const getAmenityIcon = (amenityName) => {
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
      }
  
      const addAmenity = (amenity) => {
        if (!selectedAmenitiesInternal.value.find(item => item.amenity_id === amenity.amenity_id)) {
          selectedAmenitiesInternal.value.push(amenity)
          updateSelected()
        }
      }
  
      const removeAmenity = (amenity) => {
        selectedAmenitiesInternal.value = selectedAmenitiesInternal.value.filter(
          item => item.amenity_id !== amenity.amenity_id
        )
        updateSelected()
      }
  
      const updateSelected = () => {
        emit('update:modelValue', selectedAmenitiesInternal.value)
      }
  
      return {
        selectedAmenitiesInternal,
        groupedAvailableAmenities,
        getCategoryIcon,
        getAmenityIcon,
        addAmenity,
        removeAmenity,
        updateSelected
      }
    }
  }
  </script>
  
  <style scoped>
  .amenity-selector {
    margin: 1rem 0;
  }
  
  .amenity-list {
    max-height: 400px;
    overflow-y: auto;
    padding: 1rem;
    background: var(--amenity-list-bg, #2b2b2b);
    border-radius: 8px;
    border: 1px solid var(--amenity-border-color, #404040);
  }
  
  .category-group {
    margin-bottom: 1rem;
  }
  
  .category-title {
    font-size: 0.9rem;
    color: var(--text-primary, #e1e1e1);
    margin-bottom: 0.5rem;
    padding: 0.5rem;
    background: var(--category-bg, #333);
    border-radius: 4px;
  }
  
  .amenity-item {
    padding: 0.5rem;
    margin-bottom: 0.5rem;
    background: var(--item-bg, #333);
    border-radius: 4px;
    cursor: pointer;
    display: flex;
    align-items: center;
    transition: all 0.2s;
    border: 1px solid var(--amenity-border-color, #404040);
    color: var(--text-primary, #e1e1e1);
  }
  
  .amenity-item:hover {
    background: var(--item-hover-bg, #404040);
  }
  
  .amenity-item.selected {
    background: var(--selected-item-bg, #1a1a1a);
    border-color: var(--selected-border-color, #505050);
  }
  
  .amenity-item i {
    width: 20px;
    text-align: center;
    color: var(--icon-color, #6c757d);
  }
  
  .amenity-item:hover i {
    color: #e1e1e1;
  }
  
  .btn-link {
    padding: 0;
    margin-left: auto;
  }
  
  .text-muted {
    color: var(--text-muted, #888) !important;
  }
  
  .amenity-list::-webkit-scrollbar {
    width: 8px;
  }
  
  .amenity-list::-webkit-scrollbar-track {
    background: var(--scrollbar-track-bg, #2b2b2b);
    border-radius: 4px;
  }
  
  .amenity-list::-webkit-scrollbar-thumb {
    background: var(--scrollbar-thumb-bg, #505050);
    border-radius: 4px;
  }
  
  .amenity-list::-webkit-scrollbar-thumb:hover {
    background: var(--scrollbar-thumb-hover-bg, #606060);
  }
  
  h6 {
    color: var(--text-primary, #e1e1e1);
  }
  
  .btn-link.text-danger {
    color: #ff4444 !important;
  }
  
  .btn-link.text-danger:hover {
    color: #ff6666 !important;
  }
  </style>